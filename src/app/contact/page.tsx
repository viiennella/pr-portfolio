import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Public Relations Enquiries",
  description:
    "Contact Tevin Windsor in Colombo, Sri Lanka for public relations internships, junior roles, editorial collaborations, and communications enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: `${site.url}/contact`,
    siteName: site.name,
    title: `Contact — Public Relations Enquiries | ${site.name}`,
    description:
      "Contact Tevin Windsor in Colombo, Sri Lanka for public relations internships, junior roles, editorial collaborations, and communications enquiries.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `Contact ${site.name} — ${site.location}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact — Public Relations Enquiries | ${site.name}`,
    description:
      "Contact Tevin Windsor in Colombo, Sri Lanka for public relations internships, junior roles, editorial collaborations, and communications enquiries.",
    images: ["/twitter-image"],
  },
};

export default function ContactPage() {
  return (
    <EditorialReveal immediate className="editorial-page editorial-page--banded">
      <section className="band band--paper band--opening">
        <div className="site-container">
          <header className="page-opening page-opening--flush">
            <div className="folio-line" data-reveal-fade data-reveal-hero>
              <span>{site.name}</span>
              <span>Contact · 05</span>
              <span>{site.city} + Remote</span>
            </div>
            <p className="eyebrow" data-reveal-fade data-reveal-hero>
              05. Correspondence
            </p>
            <h1 className="page-opening__title">
              <span className="line-mask">
                <span data-reveal-line data-reveal-hero>
                  Bring the <em>question.</em>
                </span>
              </span>
            </h1>
            <p className="page-opening__deck" data-reveal-fade data-reveal-hero>
              Whether you are hiring for an internship or junior role, exploring
              a research collaboration, or simply want to trade notes on
              communications — I would be glad to hear from you.
            </p>
          </header>
        </div>
      </section>

      <section
        className="band band--white"
        aria-label="Contact details and enquiry form"
      >
        <div className="site-container">
          <div className="contact-main contact-main--contrast">
            <aside
              className="contact-aside contact-aside--dark"
              data-reveal-fade
              data-reveal-hero
            >
              <p className="eyebrow eyebrow--on-dark">Direct line</p>
              <h2>Good work starts with an honest conversation.</h2>
              <a
                className="contact-email contact-email--on-dark"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
              <p className="contact-response contact-response--on-dark">
                I read and reply to every note personally. If there is a role
                deadline or timing context, mention it directly.
              </p>
              <p className="contact-availability">{site.availability}</p>
              <div className="contact-aside__links">
                {site.linkedinUrl.startsWith("https://") ? (
                  <a
                    className="text-link text-link--on-dark"
                    href={site.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>LinkedIn</span>
                    <span className="cta-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ) : null}
                <a
                  className="text-link text-link--on-dark"
                  href="/files/TevinWijeratne_CV-1.pdf"
                  download
                >
                  <span>Download CV</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </aside>

            <div className="contact-form-panel" data-reveal-fade>
              <ContactForm
                turnstileSiteKey={
                  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""
                }
              />
            </div>
          </div>
        </div>
      </section>
    </EditorialReveal>
  );
}
