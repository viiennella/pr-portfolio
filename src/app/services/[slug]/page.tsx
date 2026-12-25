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
    openGraph: {
      locale: "en_LK",
      siteName: "Tevin Windsor",
      title: `${service.title} | Tevin Windsor`,
      description: service.description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${service.title} / Tevin Windsor` }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      serviceType: service.title,
      provider: {
        "@type": "Person",
        name: siteConfig.identity.fullName,
        url: siteConfig.domain,
      },
      areaServed: { "@type": "Country", name: "Sri Lanka" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", siteConfig.domain).toString() },
        { "@type": "ListItem", position: 2, name: "Services", item: new URL("/services", siteConfig.domain).toString() },
        { "@type": "ListItem", position: 3, name: service.title, item: new URL(`/services/${service.slug}`, siteConfig.domain).toString() },
      ],
    },
    ...(service.questions.length
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.questions.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }]
      : []),
  ];

  return (
    <main id="main-content" className="service-detail-page">
      <JsonLd data={schema} />
      <header className="service-detail-hero section-wrap">
        <p className="eyebrow">Practice note / {service.searchIntent}</p>
        <h1>{service.title}</h1>
        <p className="service-detail-hero__deck">{service.description}</p>
        <p className="folio">COLOMBO / KANDY / GALLE / ISLANDWIDE + REMOTE</p>
      </header>
      <section className="service-detail-introduction section-wrap">
        <p className="eyebrow">The perspective</p>
        <p className="service-detail-introduction__copy">{service.introduction}</p>
      </section>
      <section className="service-detail-body section-wrap">
        <p className="eyebrow">Areas of focus</p>
        <h2>What the work can address.</h2>
        <ul className="service-focus-list">
          {service.focusAreas.map((area, index) => (
            <li key={area}><span>0{index + 1}</span><p>{area}</p></li>
          ))}
        </ul>
      </section>
      <section className="service-detail-process section-wrap">
        <p className="eyebrow">A considered process</p>
        <h2>Direction before deliverables.</h2>
        <div className="service-detail-principles">
          {service.approach.map((step, index) => (
            <article key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>
      {service.questions.length > 0 && (
        <section className="service-faq section-wrap" aria-labelledby="service-faq-title">
          <p className="eyebrow">Questions worth asking</p>
          <h2 id="service-faq-title">A few useful answers.</h2>
          <div className="service-faq__list">
            {service.questions.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      <section className="service-detail-cta section-wrap">
        <p className="eyebrow">The next conversation</p>
        <h2>Start with the question you are trying to answer.</h2>
        <Link className="button button--primary" href="/contact">Discuss this service ↗</Link>
      </section>
    </main>
  );
}
