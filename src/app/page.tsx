import type { Metadata } from "next";
import Image from "next/image";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { TransitionLink } from "@/components/site/TransitionLink";
import { getVisibleConcepts, getVisiblePosts } from "@/lib/content";
import { focusPillars, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} — Public Relations Portfolio, ${site.country}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Public Relations Portfolio, ${site.country}`,
    description: site.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — Public Relations Portfolio, ${site.location}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Public Relations Portfolio, ${site.country}`,
    description: site.description,
    images: ["/twitter-image"],
  },
};

export default function HomePage() {
  const concepts = getVisibleConcepts();
  const posts = getVisiblePosts();

  // Feature studies aligned to the user's priority order: C (Reputation) > B (Positioning) > A (Culture)
  const leadStudy =
    concepts.find((c) => c.slug === "the-answer-before-the-question") ??
    concepts[0];
  const sideStudyA =
    concepts.find((c) => c.slug === "the-founder-is-not-the-story") ??
    concepts[1];
  const sideStudyB =
    concepts.find((c) => c.slug === "culture-is-not-a-campaign-prop") ??
    concepts[2];

  const featuredPost = posts.find((post) => post.featured) ?? posts[0];
  const outlinePosts = posts
    .filter((post) => post.slug !== featuredPost?.slug)
    .slice(0, 3);

  return (
    <EditorialReveal immediate className="home-page">
      {/* 01 / COVER */}
      <section
        id="section-cover"
        className="home-cover"
        aria-labelledby="home-title"
      >
        <div className="site-container home-cover__folio folio" data-reveal-fade data-reveal-hero>
          <span>{site.descriptor}</span>
          <span>{site.location}</span>
          <span>Issue 01 / {site.year}</span>
          <span className="hairline" data-reveal-rule data-reveal-hero aria-hidden="true" />
        </div>

        <div className="site-container home-cover__headline-wrap">
          <h1 id="home-title" className="home-cover__title">
            <span className="line-mask">
              <span data-reveal-line data-reveal-hero>Public relations,</span>
            </span>
            <span className="line-mask">
              <span data-reveal-line data-reveal-hero>
                <em>read closely.</em>
              </span>
            </span>
          </h1>
        </div>

        <div className="site-container home-cover__lower">
          <div className="home-cover__copy" data-reveal-fade data-reveal-hero>
            <p className="home-cover__standfirst">
              Tevin Windsor — a public relations portfolio built in Colombo, Sri
              Lanka. I study reputation, positioning, and cultural narratives —
              assembling rigorous thinking before asking for a seat in the room.
            </p>
            <div className="home-cover__actions">
              <TransitionLink href="/concepts" className="cta-primary">
                <span>Explore the studies</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </TransitionLink>
              <TransitionLink href="/record" className="text-link">
                <span>Curriculum &amp; CV</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </TransitionLink>
            </div>
          </div>

          <figure className="home-cover__plate-col">
            <div
              className="editorial-plate home-cover__plate"
              data-reveal-plate
              data-reveal-hero
            >
              <Image
                src="/images/hero/cover-editorial.jpg"
                alt="Sculptural folded ivory editorial paper beside a glass prism casting cool sky-blue light across travertine stone."
                fill
                priority
                sizes="(max-width: 767px) 240px, 280px"
              />
            </div>
            <figcaption className="home-cover__plate-caption" data-reveal-fade data-reveal-hero>
              <span>FIG. 01</span>
              <span>Issue Study / Light &amp; Paper</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 02 / POINT OF VIEW */}
      <section
        id="section-pov"
        className="home-pov"
        aria-labelledby="pov-title"
      >
        <div className="site-container home-pov__grid">
          <div className="home-pov__rail">
            <p className="eyebrow" data-reveal-fade>
              02 / Point of View
            </p>
            <figure className="home-pov__portrait">
              <div className="editorial-plate home-pov__portrait-frame" data-reveal-plate>
                <Image
                  src="/images/hero/portrait.avif"
                  alt="Editorial portrait of Tevin Windsor, public relations practitioner based in Colombo, Sri Lanka."
                  fill
                  sizes="(max-width: 767px) 250px, 250px"
                />
              </div>
              <figcaption className="caption" data-reveal-fade>
                {site.name} / {site.city}
              </figcaption>
            </figure>
          </div>

          <div className="home-pov__body">
            <h2 id="pov-title" className="home-pov__title">
              <span className="line-mask">
                <span data-reveal-line>Attention is easy to ask for.</span>
              </span>
              <span className="line-mask">
                <span data-reveal-line>
                  <em>Harder to deserve.</em>
                </span>
              </span>
            </h2>

            <p className="home-pov__lead" data-reveal-fade>
              I am deliberately moving into public relations and strategic
              communications without pretending to have a decade of agency
              credits behind me. Instead, this portfolio shows the judgement I
              bring to a brief: reading closely, questioning easy claims, and
              building arguments that can hold up after the headline fades.
            </p>

            <div className="focus-index" aria-label="Core areas of focus">
              {focusPillars.map((pillar) => (
                <div className="focus-index__row" key={pillar.number} data-reveal-fade>
                  <span className="focus-index__num">{pillar.number}</span>
                  <span
                    className={`focus-index__tick focus-index__tick--${pillar.accent}`}
                    aria-hidden="true"
                  />
                  <h3 className="focus-index__title">{pillar.title}</h3>
                  <p className="focus-index__summary">{pillar.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 / SELECTED STUDIES */}
      <section
        id="section-studies"
        className="home-studies"
        aria-labelledby="home-studies-title"
      >
        <div className="site-container">
          <div className="section-heading">
            <div className="section-heading__left">
              <p className="eyebrow" data-reveal-fade>
                03 / Selected Studies
              </p>
              <h2 id="home-studies-title" className="section-heading__title">
                <span className="line-mask">
                  <span data-reveal-line>A point of view,</span>
                </span>
                <span className="line-mask">
                  <span data-reveal-line>
                    <em>put to work.</em>
                  </span>
                </span>
              </h2>
            </div>
            <div className="section-heading__right" data-reveal-fade>
              <p className="section-heading__deck">
                Self-initiated strategic exercises ordered across reputation,
                positioning, and cultural partnerships. Illustrative work — not
                commissioned client campaigns.
              </p>
            </div>
          </div>

          <div className="studies-showcase">
            {leadStudy ? (
              <article className="study-card study-card--lead">
                <TransitionLink
                  href={`/concepts/${leadStudy.slug}`}
                  className="study-card__link"
                >
                  <div className="editorial-plate study-card__plate" data-reveal-plate>
                    <Image
                      src={leadStudy.coverImage}
                      alt={leadStudy.coverAlt}
                      fill
                      sizes="(max-width: 1023px) 92vw, 56vw"
                    />
                  </div>
                  <div className="study-card__meta">
                    <span>
                      {leadStudy.number} / {leadStudy.sector}
                    </span>
                    <span>Illustrative study</span>
                  </div>
                  <div className="study-card__title-row">
                    <h3 className="study-card__title">{leadStudy.title}</h3>
                    <span className="cta-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p className="study-card__deck">{leadStudy.deck}</p>
                </TransitionLink>
              </article>
            ) : null}

            {sideStudyA ? (
              <article className="study-card study-card--side-a">
                <TransitionLink
                  href={`/concepts/${sideStudyA.slug}`}
                  className="study-card__link"
                >
                  <div className="editorial-plate study-card__plate" data-reveal-plate>
                    <Image
                      src={sideStudyA.coverImage}
                      alt={sideStudyA.coverAlt}
                      fill
                      sizes="(max-width: 767px) 92vw, 30vw"
                    />
                  </div>
                  <div className="study-card__meta">
                    <span>
                      {sideStudyA.number} / {sideStudyA.sector}
                    </span>
                    <span>Illustrative</span>
                  </div>
                  <div className="study-card__title-row">
                    <h3 className="study-card__title">{sideStudyA.title}</h3>
                    <span className="cta-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p className="study-card__deck">{sideStudyA.deck}</p>
                </TransitionLink>
              </article>
            ) : null}

            {sideStudyB ? (
              <article className="study-card study-card--side-b">
                <TransitionLink
                  href={`/concepts/${sideStudyB.slug}`}
                  className="study-card__link"
                >
                  <div className="editorial-plate study-card__plate" data-reveal-plate>
                    <Image
                      src={sideStudyB.coverImage}
                      alt={sideStudyB.coverAlt}
                      fill
                      sizes="(max-width: 767px) 92vw, 44vw"
                    />
                  </div>
                  <div className="study-card__meta">
                    <span>
                      {sideStudyB.number} / {sideStudyB.sector}
                    </span>
                    <span>Illustrative study</span>
                  </div>
                  <div className="study-card__title-row">
                    <h3 className="study-card__title">{sideStudyB.title}</h3>
                    <span className="cta-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p className="study-card__deck">{sideStudyB.deck}</p>
                </TransitionLink>
              </article>
            ) : null}
          </div>

          <div className="home-studies__footer" data-reveal-fade>
            <p className="home-studies__note">
              Every dossier clearly separates strategic intent from measured
              outcomes. No fabricated metrics or client endorsements.
            </p>
            <TransitionLink href="/concepts" className="cta-primary">
              <span>Explore all six studies</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* 04 / FROM THE JOURNAL */}
      {featuredPost ? (
        <section
          id="section-journal"
          className="home-journal"
          aria-labelledby="home-journal-title"
        >
          <div className="site-container">
            <div className="section-heading">
              <div className="section-heading__left">
                <p className="eyebrow" data-reveal-fade>
                  04 / From the Journal
                </p>
                <h2 id="home-journal-title" className="section-heading__title">
                  <span className="line-mask">
                    <span data-reveal-line>Ideas worth</span>
                  </span>
                  <span className="line-mask">
                    <span data-reveal-line>
                      <em>staying with.</em>
                    </span>
                  </span>
                </h2>
              </div>
              <div className="section-heading__right" data-reveal-fade>
                <p className="section-heading__deck">
                  Essays and working outlines on reputation, journalism,
                  leadership, and cultural context.
                </p>
              </div>
            </div>

            <div className="home-journal__grid">
              <article className="home-journal__feature">
                <TransitionLink
                  href={`/writing/${featuredPost.slug}`}
                  className="home-journal__feature-link"
                >
                  {featuredPost.coverImage ? (
                    <div className="editorial-plate home-journal__plate" data-reveal-plate>
                      <Image
                        src={featuredPost.coverImage}
                        alt={featuredPost.coverAlt}
                        fill
                        sizes="(max-width: 767px) 92vw, 520px"
                      />
                    </div>
                  ) : null}
                  <p className="folio">
                    {featuredPost.category} / {featuredPost.readingMinutes} min read
                  </p>
                  <h3 className="home-journal__feature-title">
                    {featuredPost.title}
                  </h3>
                  <p className="section-heading__deck">
                    {featuredPost.standfirst}
                  </p>
                  <span className="text-link">
                    <span>Read the essay</span>
                    <span className="cta-arrow" aria-hidden="true">↗</span>
                  </span>
                </TransitionLink>
              </article>

              <div className="home-journal__notebook">
                <div className="home-journal__notebook-head folio">
                  <span>Working outlines</span>
                  <span>Notebook</span>
                </div>
                {outlinePosts.map((post, idx) => (
                  <TransitionLink
                    key={post.slug}
                    href={`/writing/${post.slug}`}
                    className="home-journal__row"
                  >
                    <span className="home-journal__row-num">
                      {String(idx + 2).padStart(2, "0")}
                    </span>
                    <div>
                      <span className="folio">{post.category} / Outline</span>
                      <span className="home-journal__row-title">
                        {post.title}
                      </span>
                    </div>
                    <span className="cta-arrow" aria-hidden="true">↗</span>
                  </TransitionLink>
                ))}
                <TransitionLink
                  href="/writing"
                  className="text-link home-journal__cta"
                >
                  <span>Open the journal</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </TransitionLink>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* 05 / THE INVITATION */}
      <section
        id="section-contact"
        className="home-invitation"
        aria-labelledby="home-invitation-title"
      >
        <div className="site-container home-invitation__inner">
          <div className="home-invitation__main">
            <p className="eyebrow" data-reveal-fade>
              05 / The Invitation
            </p>
            <h2 id="home-invitation-title" className="home-invitation__title">
              <span className="line-mask">
                <span data-reveal-line>Have a conversation</span>
              </span>
              <span className="line-mask">
                <span data-reveal-line>
                  <em>worth starting?</em>
                </span>
              </span>
            </h2>
            <p className="home-invitation__deck" data-reveal-fade>
              I am open to internships, entry-level roles, and thoughtful
              editorial collaborations in Colombo or remotely. Write directly
              or send a short note through the desk.
            </p>
          </div>

          <div className="home-invitation__actions" data-reveal-fade>
            <TransitionLink
              href="/contact"
              className="cta-primary cta-primary--on-dark"
            >
              <span>Get in touch</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
            <a
              className="text-link text-link--on-dark"
              href={`mailto:${site.email}`}
            >
              <span>{site.email}</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              className="text-link text-link--on-dark"
              href="/files/TevinWijeratne_CV-1.pdf"
              download
            >
              <span>Download CV</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
    </EditorialReveal>
  );
}
