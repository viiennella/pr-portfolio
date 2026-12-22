import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validation/contact";

const UNAVAILABLE =
  "The contact service is temporarily unavailable. Please email me directly.";
const DELIVERY_FAILED =
  "Your brief could not be delivered just now. Your details remain in this form; please try again or email me directly.";

function jsonError(message: string, status: number, requestId: string) {
  return NextResponse.json({ ok: false, message, requestId }, { status });
}

function escapeHtml(value: string) {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return value.replace(
    /[&<>"']/g,
    (character) => entities[character] ?? character,
  );
}

function getClientIp(request: Request) {
  // Prefer Vercel's platform-specific header. If you deploy elsewhere, replace
  // this with the documented client-IP header from your trusted edge/proxy.
  return (
    request.headers.get("x-vercel-forwarded-for")?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

function getRateLimitKey(ip: string) {
  // Avoid storing a plain IP address in the rate-limit key namespace.
  return createHash("sha256").update(ip).digest("hex");
}

function getRateLimiter() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  return new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    analytics: true,
    prefix: "signal-contact",
  });
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown") body.set("remoteip", ip);

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!response.ok) return false;

  const result = (await response.json()) as {
    success?: boolean;
    hostname?: string;
    action?: string;
  };
  const expectedHostname = process.env.TURNSTILE_EXPECTED_HOSTNAME;
  if (!result.success || result.action !== "contact") return false;
  if (expectedHostname && result.hostname !== expectedHostname) return false;
  return true;
}

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  // Non-browser clients may omit Origin. Browser requests should send it.
  if (!origin) return true;

  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(request.url);
    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL
      ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
      : null;
    return (
      originUrl.host === requestUrl.host ||
      originUrl.host === configuredUrl?.host
    );
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const requestId = randomUUID();

  if (!isAllowedOrigin(request)) {
    return jsonError("This request could not be accepted.", 403, requestId);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return jsonError("Send the brief using the contact form.", 415, requestId);
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > 12_000) {
      return jsonError("The submitted brief is too large.", 413, requestId);
    }
    raw = JSON.parse(text);
  } catch {
    return jsonError("The submitted brief could not be read.", 400, requestId);
  }

  // A filled honeypot is treated as a successful no-op. No message is sent.
  if (
    raw &&
    typeof raw === "object" &&
    "website" in raw &&
    typeof raw.website === "string" &&
    raw.website.trim()
  ) {
    return NextResponse.json({ ok: true, requestId });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Some details need your attention. Check the form and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
        requestId,
      },
      { status: 422 },
    );
  }

  if (!process.env.TURNSTILE_SECRET_KEY) {
    console.error(`[contact:${requestId}] Turnstile is not configured.`);
    return jsonError(UNAVAILABLE, 503, requestId);
  }

  const limiter = getRateLimiter();
  if (!limiter) {
    console.error(`[contact:${requestId}] Upstash is not configured.`);
    return jsonError(UNAVAILABLE, 503, requestId);
  }

  const ip = getClientIp(request);
  let rate: Awaited<ReturnType<typeof limiter.limit>>;
  try {
    rate = await limiter.limit(getRateLimitKey(ip));
  } catch (error) {
    console.error(`[contact:${requestId}] Rate-limit service failed.`, error);
    return jsonError(UNAVAILABLE, 503, requestId);
  }

  if (!rate.success) {
    const retryAfter = Math.max(1, Math.ceil((rate.reset - Date.now()) / 1000));
    return NextResponse.json(
      {
        ok: false,
        message:
          "A few requests have already arrived from this connection. Please try again later or email me directly.",
        requestId,
      },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  let verified = false;
  try {
    verified = await verifyTurnstile(parsed.data.turnstileToken, ip);
  } catch (error) {
    console.error(
      `[contact:${requestId}] Turnstile verification failed.`,
      error,
    );
  }
  if (!verified) {
    return jsonError(
      "The spam-protection check expired. Complete it again and resend your brief.",
      403,
      requestId,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error(`[contact:${requestId}] Resend configuration is incomplete.`);
    return jsonError(UNAVAILABLE, 503, requestId);
  }

  const data = parsed.data;
  const resend = new Resend(apiKey);
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeCompany = escapeHtml(data.company || "Not supplied");
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br>");
  const safeSubjectName = data.name.replace(/[\r\n]+/g, " ").slice(0, 80);
  const interest = data.interest.replaceAll("-", " ");
  const timeline = data.timeline?.replaceAll("-", " ") || "Not supplied";
  const budget = data.budget?.replaceAll("-", " ") || "Not supplied";

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `Portfolio enquiry / ${safeSubjectName}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company || "Not supplied"}`,
        `Interest: ${interest}`,
        `Timeline: ${timeline}`,
        `Budget: ${budget}`,
        "",
        data.message,
        "",
        `Request reference: ${requestId}`,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#171311;max-width:640px">
          <p style="color:#B8321B;font-size:12px;letter-spacing:.12em;text-transform:uppercase">The Signal Edition / New enquiry</p>
          <h1 style="font-size:28px;line-height:1.15">A new brief has arrived.</h1>
          <p><strong>Name:</strong> ${safeName}<br>
          <strong>Email:</strong> ${safeEmail}<br>
          <strong>Company:</strong> ${safeCompany}<br>
          <strong>Area:</strong> ${escapeHtml(interest)}<br>
          <strong>Timeline:</strong> ${escapeHtml(timeline)}<br>
          <strong>Budget:</strong> ${escapeHtml(budget)}</p>
          <hr style="border:0;border-top:1px solid #D2C7B9;margin:24px 0">
          <p>${safeMessage}</p>
          <p style="color:#6C6258;font-size:12px">Reference: ${requestId}</p>
        </div>
      `,
    });

    if (error) {
      console.error(`[contact:${requestId}] Resend returned an error.`, error);
      return jsonError(DELIVERY_FAILED, 502, requestId);
    }
  } catch (error) {
    console.error(
      `[contact:${requestId}] Email delivery threw an error.`,
      error,
    );
    return jsonError(DELIVERY_FAILED, 502, requestId);
  }

  return NextResponse.json({ ok: true, requestId });
}
