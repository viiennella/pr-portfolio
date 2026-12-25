import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation about internships, entry-level PR roles, editorial collaborations, or strategic communications.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact — ${site.name}`,
    description: "Bring the question. We can work out the story from there.",
  },
};

export default function ContactPage() {
  return (
    <EditorialReveal immediate className="editorial-page">
      <div className="site-container">
        <header className="page-opening">
          <div className="folio-line" data-reveal-fade data-reveal-hero>
            <span>{site.name}</span>
            <span>Contact / 05</span>
            <span>{site.city} + Remote</span>
          </div>
          <p className="eyebrow" data-reveal-fade data-reveal-hero>
            05 / Correspondence
          </p>
          <h1 className="page-opening__title">
            <span className="line-mask">
              <span data-reveal-line data-reveal-hero>
                Bring the <em>question.</em>
              </span>
            </span>
          </h1>
          <p className="page-opening__deck" data-reveal-fade data-reveal-hero>
            Whether you are hiring for an internship or junior role, exploring a
            research collaboration, or simply want to trade notes on
            communications — I would be glad to hear from you.
          </p>
        </header>

        <section
          className="contact-main"
          aria-label="Contact details and enquiry form"
        >
          <aside className="contact-aside" data-reveal-fade data-reveal-hero>
            <p className="eyebrow">Direct line</p>
            <h2>Good work starts with an honest conversation.</h2>
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className="contact-response">
              I read and reply to every note personally. If there is a role
              deadline or timing context, mention it directly.
            </p>
            <div className="contact-status">
              <span className="status-dot" aria-hidden="true" />
              <span>{site.availability}</span>
            </div>
            {site.linkedinUrl.startsWith("https://") ? (
              <a
                className="text-link"
                href={site.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>LinkedIn</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
            ) : null}
            <a
              className="text-link"
              href="/files/TevinWijeratne_CV-1.pdf"
              download
            >
              <span>Download CV</span>
              <span aria-hidden="true">↓</span>
            </a>
          </aside>

          <div className="contact-form-panel" data-reveal-fade>
            <ContactForm
              turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
            />
          </div>
        </section>
      </div>
    </EditorialReveal>
  );
}
