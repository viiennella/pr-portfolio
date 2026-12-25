import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/data/services";
import { siteConfig } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: `${service.title} Sri Lanka`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { locale: "en_LK", siteName: "Tevin Windsor", title: `${service.title} | Tevin Windsor`, description: service.description },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: { "@type": "Person", name: siteConfig.identity.fullName, url: siteConfig.domain },
    areaServed: { "@type": "Country", name: "Sri Lanka" },
  };

  return (
    <main id="main-content" className="service-detail-page">
      <JsonLd data={schema} />
      <header className="service-detail-hero section-wrap">
        <p className="eyebrow">Practice note / {service.searchIntent}</p>
        <h1>{service.title}</h1>
        <p className="service-detail-hero__deck">{service.description}</p>
        <p className="folio">COLOMBO / KANDY / GALLE / ISLANDWIDE + REMOTE</p>
      </header>
      <section className="service-detail-body section-wrap">
        <p className="eyebrow">The work</p>
        <h2>Start with the problem, not the deliverable.</h2>
        <p>Every engagement begins by understanding the situation, the people affected, the evidence available and the decision the communication needs to support. The scope and deliverables are agreed to fit the brief rather than forced into a standard package.</p>
        <div className="service-detail-principles">
          <article><span>01</span><h3>Understand</h3><p>Clarify context, audiences, constraints and the questions that matter.</p></article>
          <article><span>02</span><h3>Position</h3><p>Develop a credible narrative, supporting evidence and a practical route to reach people.</p></article>
          <article><span>03</span><h3>Learn</h3><p>Review what was understood, what changed and what needs to happen next.</p></article>
        </div>
        <Link className="button button--primary" href="/contact">Discuss this service ↗</Link>
      </section>
    </main>
  );
}
