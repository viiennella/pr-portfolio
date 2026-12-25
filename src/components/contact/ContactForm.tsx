"use client";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { TurnstileWidget } from "@/components/contact/TurnstileWidget";

type Props = { turnstileSiteKey: string };
type FormStatus = "idle" | "success" | "error";

const interestOptions = [
  ["internship-role", "Internship or entry-level role"],
  ["editorial-collaboration", "Editorial or research collaboration"],
  ["research-conversation", "Introductory conversation"],
  ["project-enquiry", "Select project enquiry"],
  ["other", "Something else"],
] as const;

const timelineOptions = [
  ["asap", "As soon as possible"],
  ["within-one-month", "Within one month"],
  ["one-to-three-months", "One to three months"],
  ["exploring", "Just exploring"],
] as const;

export function ContactForm({ turnstileSiteKey }: Props) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [token, setToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof contactSchema>, unknown, ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      interest: "internship-role",
      timeline: "",
      message: "",
      website: "",
      turnstileToken: "",
    },
  });

  const acceptToken = useCallback(
    (value: string) => {
      setToken(value);
      setValue("turnstileToken", value, { shouldValidate: true });
    },
    [setValue],
  );

  const clearToken = useCallback(() => {
    setToken("");
    setValue("turnstileToken", "", { shouldValidate: true });
  }, [setValue]);

  useEffect(() => {
    if (status === "success") successHeadingRef.current?.focus();
  }, [status]);

  async function submit(values: ContactInput) {
    setStatus("idle");
    setServerMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken: token }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };
      if (!response.ok || !result.ok) {
        throw new Error(
          result.message || "The note could not be sent. Please try again.",
        );
      }
      setStatus("success");
      reset();
      setToken("");
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof Error
          ? error.message
          : "The note could not be sent. Please try again or email me directly.",
      );
      setToken("");
      setValue("turnstileToken", "", { shouldValidate: true });
      setTurnstileResetKey((value) => value + 1);
    }
  }

  if (status === "success") {
    return (
      <section
        className="brief-received"
        aria-labelledby="brief-received-title"
        role="status"
        aria-live="polite"
      >
        <p className="eyebrow">Correspondence / Received</p>
        <h2 ref={successHeadingRef} id="brief-received-title" tabIndex={-1}>
          Your note is in.
        </h2>
        <p>
          Thank you for writing. I read every message personally and will reply
          as soon as I can.
        </p>
        <button
          type="button"
          className="text-link"
          onClick={() => setStatus("idle")}
        >
          <span>Send another note</span>
          <span className="cta-arrow" aria-hidden="true">↗</span>
        </button>
      </section>
    );
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit(submit)}>
      <div className="contact-form__topline">
        <span className="eyebrow">Correspondence desk</span>
        <span className="folio">Form 01 / Direct note</span>
      </div>

      {status === "error" ? (
        <div className="form-alert" role="alert" tabIndex={-1}>
          <strong>The note has not been sent.</strong>
          <span>{serverMessage}</span>
        </div>
      ) : null}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-name">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p className="field-error" id="contact-name-error">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="contact-email">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p className="field-error" id="contact-email-error">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="contact-interest">
            Topic <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-interest"
            aria-invalid={!!errors.interest}
            aria-describedby={
              errors.interest ? "contact-interest-error" : undefined
            }
            {...register("interest")}
          >
            {interestOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors.interest ? (
            <p className="field-error" id="contact-interest-error">
              {errors.interest.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="contact-timeline">
            Timing <span className="optional">Optional</span>
          </label>
          <select id="contact-timeline" {...register("timeline")}>
            <option value="">Select a timeframe</option>
            {timelineOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="field field--wide">
          <label htmlFor="contact-company">
            Organisation <span className="optional">Optional</span>
          </label>
          <input
            id="contact-company"
            autoComplete="organization"
            {...register("company")}
          />
        </div>

        <div className="field field--wide">
          <label htmlFor="contact-message">
            A little context <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={6}
            maxLength={4000}
            placeholder="Share a quick note about the role, conversation, or question you have in mind."
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message
                ? "contact-message-hint contact-message-error"
                : "contact-message-hint"
            }
            {...register("message")}
          />
          <p className="field-hint" id="contact-message-hint">
            Please avoid sending confidential or sensitive personal details via
            this public form.
          </p>
          {errors.message ? (
            <p className="field-error" id="contact-message-error">
              {errors.message.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* Honeypot */}
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="form-submit-row">
        <div>
          <TurnstileWidget
            siteKey={turnstileSiteKey}
            onToken={acceptToken}
            onExpire={clearToken}
            resetKey={turnstileResetKey}
          />
          {errors.turnstileToken ? (
            <p className="field-error">{errors.turnstileToken.message}</p>
          ) : null}
        </div>

        <button
          className="cta-primary"
          type="submit"
          disabled={isSubmitting || !token}
        >
          <span>{isSubmitting ? "Sending…" : "Send note"}</span>
          <span className="cta-arrow" aria-hidden="true">↗</span>
        </button>
      </div>

      <p className="form-privacy">
        Your details are used only to respond to your message.
      </p>
    </form>
  );
}
