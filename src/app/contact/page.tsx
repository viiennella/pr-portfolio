import type { Metadata } from "next";
import { ContactServerForm } from "@/components/contact/ContactServerForm";
import { ColomboClock } from "@/components/site/ColomboClock";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact | Start a PR Conversation",
  description: "Discuss public relations consultancy, media relations, reputation, launches and strategic communications in Sri Lanka.",
  alternates: { canonical: "/contact" },
  openGraph: {
    locale: "en_LK",
    siteName: "Tevin Windsor",
    title: "Contact Tevin Windsor",
    description: "Discuss public relations consultancy, media relations, reputation, launches and strategic communications in Sri Lanka.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tevin Windsor / Contact" }],
  },
};

const socialProfiles = [
  { label: "LinkedIn", url: siteConfig.socialProfiles.linkedin },
  { label: "Instagram", url: siteConfig.socialProfiles.instagram },
  { label: "X", url: siteConfig.socialProfiles.x },
  { label: "Threads", url: siteConfig.socialProfiles.threads },
  { label: "Google Business Profile", url: siteConfig.socialProfiles.googleBusinessProfile },
].filter((item): item is { label: string; url: string } => Boolean(item.url));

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
          {siteConfig.contact.phone ? <p><a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a></p> : null}
          {siteConfig.contact.whatsapp ? <p><a href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`}>WhatsApp ↗</a></p> : null}
          {socialProfiles.length ? (
            <nav className="contact-social-links" aria-label="Professional profiles">
              {socialProfiles.map((profile) => <a href={profile.url} key={profile.label} target="_blank" rel="noreferrer">{profile.label} ↗</a>)}
            </nav>
          ) : null}
          <p className="contact-aside__note">For a real deadline, include the date and why it matters in your enquiry.</p>
          <p className="contact-availability">{siteConfig.contact.availabilityNote ?? "Availability / details to be confirmed."}</p>
          <p className="folio">{siteConfig.location.city}, {siteConfig.location.country} / UTC+5:30 / <ColomboClock /></p>
        </aside>
        <ContactServerForm turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""} />
      </section>
    </main>
  );
}
