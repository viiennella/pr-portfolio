import type { Metadata } from "next";
import { ContactServerForm } from "@/components/contact/ContactServerForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact | Start a PR Conversation",
  description: "Discuss public relations consultancy, media relations, reputation, launches and strategic communications in Sri Lanka.",
  alternates: { canonical: "/contact" },
  openGraph: { locale: "en_LK", siteName: "Tevin Windsor", title: "Contact Tevin Windsor", description: "Discuss public relations consultancy, media relations, reputation, launches and strategic communications in Sri Lanka.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tevin Windsor / Contact" }] },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="contact-page">
      <header className="archive-heading section-wrap">
        <p className="eyebrow">The correspondence desk / Colombo + remote</p>
        <h1>Bring me <em>the question.</em></h1>
        <p>Tell me what is happening, what is at stake and what you need people to understand. We can begin with the problem before deciding what it needs.</p>
      </header>
      <section className="contact-layout section-wrap" aria-label="Contact details and enquiry form">
        <aside className="contact-aside">
          <p className="eyebrow">A direct line</p>
          <h2>Good work begins with a useful conversation.</h2>
          <a className="contact-aside__email" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
          <p className="contact-aside__note">For a real deadline, include the date and why it matters in your enquiry.</p>
          <p className="folio">{siteConfig.location.city}, {siteConfig.location.country} / UTC+5:30</p>
        </aside>
        <ContactServerForm turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""} />
      </section>
    </main>
  );
}
