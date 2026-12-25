import Image from "next/image";
import Link from "next/link";
import { RewriteHeadline } from "@/components/home/RewriteHeadline";
import { caseStudies } from "@/data/case-studies";
import { siteConfig } from "@/data/site";
import { HomeSectionRail } from "@/components/site/HomeSectionRail";

export default function HomePage() {
  const featured = caseStudies.slice(0, 3);

  return (
    <main id="main-content" className="home-page">
      <section id="home-hero" className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__masthead">
          <span>Independent public relations</span>
          <span>Colombo, Sri Lanka · Islandwide + remote</span>
        </div>
        <div className="home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow">Strategy / Reputation / Influence</p>
            <RewriteHeadline
              level="h1"
              headingId="home-title"
              label="The Rewrite / an editorial principle"
              original="A message is published."
              rewritten="A story gives people a reason to care."
              className="rewrite-headline--hero"
            />
            <p className="home-hero__standfirst">
              I help organisations decide what needs to be said, who needs to hear it,
              and how to earn attention that lasts beyond the announcement.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/work">Read selected stories</Link>
            </div>
          </div>
          <aside className="home-hero__editorial" aria-label="Editorial principle">
            <span className="folio">A WORKING PRINCIPLE / 001</span>
            <p className="home-hero__note">
              The work begins before the first word goes out. Context, timing,
              evidence and relationships shape what a story can credibly become.
            </p>
            <span className="folio">STRATEGY / MEDIA RELATIONS / REPUTATION</span>
          </aside>
        </div>
        <div className="home-hero__foot">
          <span>Public relations · Strategic communications</span>
          <span>Scroll to explore ↓</span>
        </div>
      </section>

      <section id="point-of-view" className="intro-section section-wrap" aria-labelledby="intro-title">
        <div className="section-kicker"><span>01</span><span>The premise</span></div>
        <div className="intro-section__body">
          <h2 id="intro-title">Attention is easy to ask for. <em>Harder to deserve.</em></h2>
          <p>
            Public attention is shaped by access, repetition, credibility and timing.
            The right communication does more than make an organisation visible.
            It gives people a clear reason to understand, remember and trust what it
            stands for. That takes judgement before it takes content.
          </p>
        </div>
      </section>

      <section id="work" className="work-preview section-wrap" aria-labelledby="work-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / Selected work</p>
            <h2 id="work-title">Ideas, given <em>a public life.</em></h2>
          </div>
          <Link className="text-link" href="/work">View the work archive ↗</Link>
        </div>
        <div className="work-preview__grid">
          {featured.map((study, index) => (
            <article className="work-preview-card" key={study.slug}>
              <Link href={`/work/${study.slug}`} className="work-preview-card__link">
                <div className="work-preview-card__visual">
                  {study.coverImage && study.mediaClearance === "approved" ? (
                    <Image
                      src={study.coverImage}
                      alt={study.coverAlt}
                      fill
                      sizes="(max-width: 760px) 90vw, 30vw"
                    />
                  ) : (
                    <div className="editorial-placeholder" aria-label="Editorial image awaiting approval">
                      <span>FIG. 0{index + 1}</span>
                      <span>Image awaiting clearance</span>
                    </div>
                  )}
                </div>
                <div className="work-preview-card__meta"><span>{study.sector}</span><span>ILLUSTRATIVE STUDY</span></div>
                <h3>{study.title}</h3>
                <p>{study.deck}</p>
                <span className="text-link">Read the study ↗</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="section-footnote">These are self-initiated strategic exercises, not commissioned client engagements.</p>
      </section>

      <section id="practice" className="practice-section section-wrap" aria-labelledby="practice-title">
        <div className="section-kicker"><span>03</span><span>Areas of practice</span></div>
        <div className="section-heading">
          <h2 id="practice-title">Different briefs. <em>One standard.</em></h2>
          <p>Clear thinking, credible evidence and careful execution across the communications lifecycle.</p>
        </div>
        <div className="service-index">
          {siteConfig.services.map((service, index) => (
            <Link className="service-index__row" href={`/services/${service.slug}`} key={service.slug}>
              <span className="folio">0{index + 1}</span>
              <span className="service-index__title">{service.title}</span>
              <span className="service-index__description">{service.description}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="approach" className="point-of-view section-wrap" aria-labelledby="point-title">
        <div className="point-of-view__heading">
          <p className="eyebrow">04 / Point of view</p>
          <h2 id="point-title">Good PR is not louder. <em>It is more considered.</em></h2>
        </div>
        <div className="point-of-view__copy">
          <p>Start with the reality. Understand the people involved, the evidence available and the questions an audience is already asking. Then decide what deserves to be said, what needs to change and which relationships make the story useful.</p>
          <p>Communication should never promise what an organisation is unwilling or unable to do. The story has to remain answerable to the facts.</p>
          <Link className="text-link" href="/about">More about the approach ↗</Link>
        </div>
      </section>

      <section id="contact" className="home-contact">
        <div className="home-contact__inner">
          <p className="eyebrow">05 / The conversation</p>
          <h2>Bring me the question. <em>We can find the story.</em></h2>
          <p>Tell me what is happening, what is at stake and what you need people to understand.</p>
          <Link className="button button--light" href="/contact">Start a conversation ↗</Link>
          <span className="home-contact__location">{siteConfig.location.city}, {siteConfig.location.country}</span>
        </div>
      </section>
      <HomeSectionRail />
    </main>
  );
}
