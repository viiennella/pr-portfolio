import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { RewriteHeadline } from "@/components/home/RewriteHeadline";
import { OffTheRecordToggle } from "@/components/work/OffTheRecordToggle";
import { JsonLd } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return {
    title: study.title,
    description: study.deck,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: "article",
      locale: "en_LK",
      siteName: "Tevin Windsor",
      locale: "en_LK",
      siteName: "Tevin Windsor",
      title: `${study.title} | Tevin Windsor`,
      images: [{ url: `/work/${study.slug}/opengraph-image`, width: 1200, height: 630, alt: study.title }],
      description: study.deck,
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const isVerified = study.status === "verified";
  const canonicalUrl = new URL(`/work/${study.slug}`, process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: study.title,
      description: study.deck,
      author: { "@type": "Person", name: "Tevin Windsor" },
      genre: "Public relations strategy case study",
      url: canonicalUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString() },
        { "@type": "ListItem", position: 2, name: "Work", item: new URL("/work", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").toString() },
        { "@type": "ListItem", position: 3, name: study.title, item: canonicalUrl },
      ],
    },
  ];

  return (
    <main id="main-content" className="case-study-page">
      <JsonLd data={jsonLd} />
      <header className="case-study-cover section-wrap">
        <div className="case-study-cover__meta">
          <span>CASE FILE / {study.number}</span>
          <span>{study.sector}</span>
          <span>{study.year}</span>
        </div>
        <p className="eyebrow">{isVerified ? "Verified work" : "Illustrative strategy exercise · not client work"}</p>
        <h1>{study.title}</h1>
        <p className="case-study-cover__deck">{study.deck}</p>
        <div className="case-study-cover__visual">
          {study.coverImage && study.mediaClearance === "approved" ? (
            <Image src={study.coverImage} alt={study.coverAlt} fill priority sizes="100vw" />
          ) : (
            <div className="case-study-cover__placeholder">
              <span>FIG. {study.number}</span>
              <span>Editorial image reserved for cleared project media</span>
            </div>
          )}
        </div>
        <p className="case-study-cover__caption">Client identity, project imagery and outcomes are published only when verified and cleared.</p>
      </header>

      <div className="case-study-ledger section-wrap">
        <div><span>Client / sector</span><strong>{study.clientName ?? study.clientLabel}</strong></div>
        <div><span>Role</span><strong>{study.role ?? "To be confirmed"}</strong></div>
        <div><span>Year</span><strong>{study.year}</strong></div>
        <div><span>Channels</span><strong>{study.channels.length ? study.channels.join(", ") : "Not supplied"}</strong></div>
        <div><span>Outcome</span><strong>{study.verifiedOutcome ?? "No verified outcome supplied"}</strong></div>
      </div>

      <section className="case-study-reading section-wrap">
        <div className="case-study-reading__main">
          <RewriteHeadline
            original={study.originalHeadline ?? "Original headline not supplied"}
            rewritten={study.rewrittenHeadline ?? study.title}
            label={isVerified ? "The editorial rewrite" : "Illustrative study · headline example pending"}
          />
          <div className="case-study-chapter">
            <p className="eyebrow">01 / The brief</p>
            <h2>The context behind the question.</h2>
            <p>{study.context ?? study.challenge}</p>
          </div>
          <div className="case-study-chapter">
            <p className="eyebrow">02 / The first angle</p>
            <h2>What needed reframing.</h2>
            <p>{study.challenge}</p>
            <p className="case-study-lead">{study.insight}</p>
          </div>
          <div className="case-study-chapter">
            <p className="eyebrow">03 / The rewrite</p>
            <h2>A more useful way into the story.</h2>
            <p>{study.strategy}</p>
          </div>
          <div className="case-study-chapter">
            <p className="eyebrow">04 / Execution</p>
            <h2>Turning the strategy into decisions.</h2>
            <ol className="case-study-steps">
              {study.execution.map((step, index) => <li key={step}><span>0{index + 1}</span><p>{step}</p></li>)}
            </ol>
          </div>
          <div className="case-study-chapter">
            <p className="eyebrow">05 / Results</p>
            <h2>Evidence before assertion.</h2>
            {study.verifiedOutcome ? <p>{study.verifiedOutcome}</p> : <p>No client outcome or campaign result is being claimed for this illustrative exercise.</p>}
            <div className="case-study-results">
              {study.verifiedMetrics.map((metric) => (
                <article key={metric.label}>
                  <span>{metric.label}</span><strong>{metric.value}</strong>
                  <small>{metric.source} · {metric.period}</small>
                </article>
              ))}
            </div>
            <p className="case-study-evidence">{study.evidenceNote}</p>
          </div>
          <div className="case-study-chapter">
            <p className="eyebrow">06 / Reflection</p>
            <h2>What the work leaves behind.</h2>
            <p>{study.reflection}</p>
          </div>
          <div className="case-study-chapter">
            <p className="eyebrow">07 / Press clippings</p>
            <h2>Public record.</h2>
            {study.pressClippings.length ? (
              <ul>{study.pressClippings.map((clip) => <li key={clip.url}><a href={clip.url} target="_blank" rel="noreferrer">{clip.publication}: {clip.title} ↗</a></li>)}</ul>
            ) : <p>No press clippings are supplied for this study.</p>}
          </div>
          <p className="case-study-contribution"><strong>Contribution:</strong> {study.contribution ?? "To be confirmed."}</p>
        </div>
        <aside className="case-study-reading__margin">
          <OffTheRecordToggle notes={study.marginNotes} />
        </aside>
      </section>
      <footer className="case-study-next section-wrap">
        <Link href="/work">← Return to all work</Link>
        <Link href="/contact">Discuss a brief ↗</Link>
      </footer>
    </main>
  );
}
