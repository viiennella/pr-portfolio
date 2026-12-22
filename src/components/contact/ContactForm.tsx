"use client";
import type { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { track } from "@vercel/analytics";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { TurnstileWidget } from "@/components/contact/TurnstileWidget";
type Props = { turnstileSiteKey: string };
type FormStatus = "idle" | "success" | "error";
const interestOptions = [
  ["media-relations", "Media relations"],
  ["thought-leadership", "Thought leadership"],
  ["reputation", "Reputation and issues"],
  ["launches", "Launch strategy"],
  ["executive-visibility", "Executive visibility"],
  ["cultural-partnerships", "Cultural partnerships"],
  ["other", "Something else"],
] as const;
const timelineOptions = [
  ["asap", "As soon as possible"],
  ["within-one-month", "Within one month"],
  ["one-to-three-months", "One to three months"],
  ["exploring", "Still exploring"],
] as const;
const budgetOptions = [
  ["under-2500", "Under [CURRENCY] 2,500"],
  ["2500-to-5000", "[CURRENCY] 2,500–5,000"],
  ["5000-to-10000", "[CURRENCY] 5,000–10,000"],
  ["over-10000", "Above [CURRENCY] 10,000"],
  ["not-sure", "Not sure yet"],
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
      interest: "media-relations",
      timeline: undefined,
      budget: undefined,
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
        requestId?: string;
      };
      if (!response.ok || !result.ok) {
        throw new Error(
          result.message || "The brief could not be sent. Please try again.",
        );
      }
      setStatus("success");
      reset();
      setToken("");
      track("contact_submit_success", { interest: values.interest });
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof Error
          ? error.message
          : "The brief could not be sent. Please try again or email me directly.",
      );
      setToken("");
      setValue("turnstileToken", "", { shouldValidate: true });
      setTurnstileResetKey((value) => value + 1);
      track("contact_submit_error");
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
          The first page is in.
        </h2>
        <p>
          Thank you for the context. Your brief has been delivered to my inbox.
          I usually reply within [TWO BUSINESS DAYS]. If the matter is
          time-sensitive, say so in your message or contact me directly.
        </p>
        <p className="brief-received__folio">
          REFERENCE SAVED / THE NEXT MOVE IS MINE
        </p>
        <button
          type="button"
          className="text-link"
          onClick={() => setStatus("idle")}
        >
          Send another brief <span aria-hidden="true"> </span>↗
        </button>
      </section>
    );
  }
  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit(submit)}>
      <div className="contact-form__topline">
        <span className="eyebrow">The correspondence desk</span>
        <span className="folio">FORM 01 / PRIVATE ENQUIRY</span>
      </div>
      {status === "error" && (
        <div className="form-alert" role="alert" tabIndex={-1}>
          <strong>The brief has not been sent.</strong>
          <span>{serverMessage}</span>
        </div>
      )}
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
          {errors.name && (
            <p className="field-error" id="contact-name-error">
              {errors.name.message}
            </p>
          )}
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
          {errors.email && (
            <p className="field-error" id="contact-email-error">
              {errors.email.message}
            </p>
          )}
        </div>
        <div className="field field--wide">
          <label htmlFor="contact-company">
            Organisation <span className="optional">OPTIONAL</span>
          </label>
          <input
            id="contact-company"
            autoComplete="organization"
            {...register("company")}
          />
        </div>
        <div className="field field--wide">
          <label htmlFor="contact-interest">
            What would you like to discuss? <span aria-hidden="true">*</span>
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
          {errors.interest && (
            <p className="field-error" id="contact-interest-error">
              {errors.interest.message}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="contact-timeline">
            Timing <span className="optional">OPTIONAL</span>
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
        <div className="field">
          <label htmlFor="contact-budget">
            Indicative budget <span className="optional">OPTIONAL</span>
          </label>
          <select id="contact-budget" {...register("budget")}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="field field--wide">
          <label htmlFor="contact-message">
            A little context <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={7}
            maxLength={4000}
            placeholder="What is happening, what needs to change, and what would a useful outcome look like?"
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message
                ? "contact-message-hint contact-message-error"
                : "contact-message-hint"
            }
            {...register("message")}
          />
          <p className="field-hint" id="contact-message-hint">
            Please do not include confidential personal information or sensitive
            crisis details in this public form.
          </p>
          {errors.message && (
            <p className="field-error" id="contact-message-error">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>
      {/* Honeypot: positioned outside the visible layout and removed from keyboard navigation. */}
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
          {errors.turnstileToken && (
            <p className="field-error">{errors.turnstileToken.message}</p>
          )}
        </div>
        <button
          className="submit-brief"
          type="submit"
          disabled={isSubmitting || !token}
        >
          <span>{isSubmitting ? "Sending the brief…" : "Send the brief"}</span>
          <span aria-hidden="true"> </span>↗
        </button>
      </div>
      <p className="form-privacy">
        Your details are used only to respond to this enquiry. They are not
        added to a mailing list.
      </p>
    </form>
  );
}
