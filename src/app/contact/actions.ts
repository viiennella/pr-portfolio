"use server";

import { createHash, randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validation/contact";

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export const initialContactActionState: ContactActionState = {
  status: "idle",
  message: "",
};

function getRateLimiter() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    analytics: true,
    prefix: "rewrite-contact",
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown") body.set("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean; hostname?: string; action?: string };
  const expectedHostname = process.env.TURNSTILE_EXPECTED_HOSTNAME;
  return Boolean(
    result.success &&
    result.action === "contact" &&
    (!expectedHostname || result.hostname === expectedHostname)
  );
}

export async function submitContact(
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const website = String(formData.get("website") ?? "").trim();

  // A filled honeypot returns a no-op success; the message is never sent.
  if (website) return { status: "success", message: "Thank you. Your enquiry has been received." };

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") ?? "",
    interest: formData.get("interest"),
    timeline: formData.get("timeline") ?? "",
    budget: formData.get("budget") ?? "",
    message: formData.get("message"),
    website,
    turnstileToken: formData.get("turnstileToken"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Some details need attention. Review the form and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const requestId = randomUUID();
  const [apiKey, to, from, turnstileSecret] = [
    process.env.RESEND_API_KEY,
    process.env.CONTACT_TO_EMAIL,
    process.env.CONTACT_FROM_EMAIL,
    process.env.TURNSTILE_SECRET_KEY,
  ];
  if (!apiKey || !to || !from || !turnstileSecret) {
    console.error(`[contact:${requestId}] Contact delivery or spam protection is not configured.`);
    return { status: "error", message: "The contact service is being configured. Please email me directly." };
  }

  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-vercel-forwarded-for") ?? requestHeaders.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
  const limiter = getRateLimiter();
  if (!limiter) {
    console.error(`[contact:${requestId}] Upstash is not configured.`);
    return { status: "error", message: "The contact service is temporarily unavailable. Please email me directly." };
  }

  try {
    const key = createHash("sha256").update(ip).digest("hex");
    const rate = await limiter.limit(key);
    if (!rate.success) {
      return { status: "error", message: "A few enquiries have already arrived from this connection. Please try again later." };
    }

    const verified = await verifyTurnstile(parsed.data.turnstileToken, ip);
    if (!verified) {
      return { status: "error", message: "The spam-protection check expired. Complete it again and resend your enquiry." };
    }

    const data = parsed.data;
    const subjectName = data.name.replace(/[\r\n]+/g, " ").slice(0, 80);
    const interest = data.interest.replaceAll("-", " ");
    const timeline = data.timeline?.replaceAll("-", " ") || "Not supplied";
    const budget = data.budget?.replaceAll("-", " ") || "Not supplied";
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `Portfolio enquiry / ${subjectName}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Organisation: ${data.company || "Not supplied"}`,
        `Interest: ${interest}`,
        `Timing: ${timeline}`,
        `Budget: ${budget}`,
        "",
        data.message,
        "",
        `Reference: ${requestId}`,
      ].join("\n"),
      html: `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#1F1F1F;max-width:640px"><p style="color:#C8372D;font-size:12px;letter-spacing:.12em;text-transform:uppercase">New portfolio enquiry</p><h1>A new enquiry has arrived.</h1><p><strong>Name:</strong> ${escapeHtml(data.name)}<br/><strong>Email:</strong> ${escapeHtml(data.email)}<br/><strong>Organisation:</strong> ${escapeHtml(data.company || "Not supplied")}<br/><strong>Area:</strong> ${escapeHtml(interest)}<br/><strong>Timing:</strong> ${escapeHtml(timeline)}<br/><strong>Budget:</strong> ${escapeHtml(budget)}</p><hr/><p>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p><small>Reference: ${requestId}</small></div>`,
    });

    if (error) {
      console.error(`[contact:${requestId}] Resend delivery error.`, error);
      return { status: "error", message: "Your enquiry could not be delivered just now. Please try again or email me directly." };
    }

    return { status: "success", message: "Thank you. Your enquiry has been delivered. I will be in touch after reviewing the brief." };
  } catch (error) {
    console.error(`[contact:${requestId}] Contact action failed.`, error);
    return { status: "error", message: "Your enquiry could not be delivered just now. Please try again or email me directly." };
  }
}
