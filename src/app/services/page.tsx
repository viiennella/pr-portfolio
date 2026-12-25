import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "PR & Communications Services",
  description: "Public relations consultancy, media relations, crisis communications, social media management and strategic brand narrative in Sri Lanka.",
  alternates: { canonical: "/services" },
  openGraph: { locale: "en_LK", siteName: "Tevin Windsor", title: "PR & Communications Services | Tevin Windsor", description: "Public relations consultancy, media relations, crisis communications, social media management and strategic brand narrative in Sri Lanka.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tevin Windsor / PR consultancy services" }] },
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="services-page">
      <header className="archive-heading section-wrap">
        <p className="eyebrow">The practice / Sri Lanka</p>
        <h1>Strategy before <em>activity.</em></h1>
        <p>Different briefs need different instruments. The common thread is judgement: what to say, who needs to hear it, what makes it credible and what should happen next.</p>
      </header>
      <section className="service-pages-list section-wrap">
        {services.map((service, index) => (
          <article className="service-page-row" key={service.slug}>
            <span className="folio">0{index + 1}</span>
            <div><h2>{service.title}</h2><p>{service.description}</p></div>
            <Link href={`/services/${service.slug}`} aria-label={`Read about ${service.title}`}>Explore ↗</Link>
          </article>
        ))}
      </section>
    </main>
  );
}
