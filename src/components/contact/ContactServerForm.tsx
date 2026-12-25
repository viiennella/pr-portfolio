"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { submitContact } from "@/app/contact/actions";
import { TurnstileWidget } from "@/components/contact/TurnstileWidget";

type Props = { turnstileSiteKey: string };

const initialContactActionState = { status: "idle" as const, message: "" };

const interests = [
  ["media-relations", "Media relations & launches"],
  ["thought-leadership", "Brand narrative & thought leadership"],
  ["reputation", "Crisis communications & reputation"],
  ["launches", "Launch strategy"],
  ["executive-visibility", "Executive visibility"],
  ["cultural-partnerships", "Cultural partnerships"],
  ["other", "Something else"],
] as const;

export function ContactServerForm({ turnstileSiteKey }: Props) {
  const [state, formAction, pending] = useActionState(submitContact, initialContactActionState);
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (state.status === "error") {
      setToken("");
      setResetKey((current) => current + 1);
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <section className="contact-success" role="status" aria-live="polite">
        <p className="eyebrow">Correspondence / Received</p>
        <h2>The first page is in.</h2>
        <p>{state.message}</p>
        <Link className="text-link" href="/contact">Send another enquiry ↗</Link>
      </section>
    );
  }

  const fieldError = (name: string) => state.fieldErrors?.[name]?.[0];

  return (
    <form className="contact-form" action={formAction}>
      <div className="contact-form__heading">
        <p className="eyebrow">The correspondence desk</p>
        <span className="folio">PRIVATE ENQUIRY / 01</span>
      </div>

      {state.status === "error" && <p className="contact-form__error" role="alert">{state.message}</p>}

      <div className="contact-fields">
        <div className="contact-field">
          <label htmlFor="contact-name">Your name *</label>
          <input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100} />
          {fieldError("name") && <span className="field-error">{fieldError("name")}</span>}
        </div>
        <div className="contact-field">
          <label htmlFor="contact-email">Email address *</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
          {fieldError("email") && <span className="field-error">{fieldError("email")}</span>}
        </div>
        <div className="contact-field contact-field--wide">
          <label htmlFor="contact-company">Organisation <span>OPTIONAL</span></label>
          <input id="contact-company" name="company" autoComplete="organization" maxLength={120} />
          {fieldError("company") && <span className="field-error">{fieldError("company")}</span>}
        </div>
        <div className="contact-field contact-field--wide">
          <label htmlFor="contact-interest">What would you like to discuss? *</label>
          <select id="contact-interest" name="interest" required defaultValue="media-relations">
            {interests.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
          </select>
          {fieldError("interest") && <span className="field-error">{fieldError("interest")}</span>}
        </div>
        <div className="contact-field contact-field--wide">
          <label htmlFor="contact-timeline">Timing <span>OPTIONAL</span></label>
          <select id="contact-timeline" name="timeline" defaultValue="">
            <option value="">Select a timeframe</option>
            <option value="asap">As soon as possible</option>
            <option value="within-one-month">Within one month</option>
            <option value="one-to-three-months">One to three months</option>
            <option value="exploring">Still exploring</option>
          </select>
        </div>
        <div className="contact-field contact-field--wide">
          <label htmlFor="contact-message">Tell me about the brief *</label>
          <textarea id="contact-message" name="message" required minLength={30} maxLength={4000} rows={6} placeholder="What is happening, what is at stake, and what needs to change?" />
          {fieldError("message") && <span className="field-error">{fieldError("message")}</span>}
        </div>
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="turnstileToken" value={token} />
      {!turnstileSiteKey ? <p className="contact-form__config-note" role="status">The secure enquiry form is being configured. Please use the email address shown alongside this form for now.</p> : null}
      <div className="contact-form__verification">
        <TurnstileWidget
          resetKey={resetKey}
          siteKey={turnstileSiteKey}
          onToken={setToken}
          onExpire={() => setToken("")}
        />
      </div>
      <p className="contact-form__privacy">Your details are used only to review and respond to this enquiry.</p>
      <button className="button button--primary" type="submit" disabled={pending || !token || !turnstileSiteKey}>
        {pending ? "Sending enquiry…" : "Send the enquiry"} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
