import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "The Invitation",
  description:
    "Start a considered conversation about public relations, reputation, launches and strategic communications.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `The Invitation / ${site.name}`,
    description: "Bring the question. We can work out the story from there.",
    images: [{ url: "/images/og/contact.jpg", width: 1200, height: 630 }],
  },
};
export default function ContactPage() {
  return (
    <article className="contact-page">
      <header className="contact-opening">
        <div className="site-container contact-opening__inner">
          <p className="eyebrow">The Signal Edition / Correspondence</p>
          <h1 className="display-blackletter">Bring me the question.</h1>
          <p className="contact-opening__deck">
            The announcement is rarely the whole story. Tell me what is
            happening, what is at stake and what you need people to understand.
          </p>
          <p className="contact-opening__folio">
            OPEN FOR SELECT CONVERSATIONS / [CITY] + REMOTE
          </p>
        </div>
      </header>
      <section
        className="site-container contact-main"
        aria-label="Contact details and enquiry form"
      >
        <aside className="contact-aside">
          <p className="eyebrow">A direct line</p>
          <h2>Good work begins with a useful conversation.</h2>
          <a className="contact-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="contact-response">
            I usually reply within [TWO BUSINESS DAYS]. If there is a real
            deadline, tell me what it is and why it matters.
          </p>
          <div className="contact-status">
            <span className="status-dot" aria-hidden="true" />
            <span>Availability / [UPDATE THIS STATUS BEFORE LAUNCH]</span>
          </div>
          <nav className="contact-socials" aria-label="Professional profiles">
            <a href="[LINKEDIN_URL]" target="_blank" rel="noreferrer">
              LinkedIn{" "}
            </a>
            ↗
            <a href="[OTHER_PROFILE_URL]" target="_blank" rel="noreferrer">
              [OTHER PROFILE]{" "}
            </a>
            ↗
          </nav>
        </aside>
        <div className="contact-form-panel">
          <ContactForm
            turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
          />
        </div>
      </section>
      <div className="site-container contact-bottomline">
        <span className="folio">THE SIGNAL EDITION / CONTACT</span>
        <span className="folio">[CITY], SRI LANKA / WORKING WORLDWIDE</span>
      </div>
    </article>
  );
}
