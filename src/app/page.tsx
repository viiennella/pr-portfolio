import Image from "next/image";
import { HeroReveal } from "@/components/motion/HeroReveal";
import { AttentionEdit } from "@/components/home/AttentionEdit";
import { TransitionLink } from "@/components/site/TransitionLink";
import { getVisibleConcepts, getVisiblePosts } from "@/lib/content";
import { site } from "@/lib/site";


export default function HomePage() {
  const concepts = getVisibleConcepts();
  const posts = getVisiblePosts();
  const featuredConcepts = concepts.slice(0, 3);
  const featuredPost = posts.find((post) => post.featured) ?? posts[0];
  return (
    <HeroReveal>
      <div className="home-page">
        <section
          id="section-cover"
          className="home-hero site-container"
          aria-labelledby="home-title"
        >
          <div className="home-hero__copy">
            <p className="eyebrow">
              Independent PR consultant / {site.location}
            </p>
            <h1
              id="home-title"
              className="home-hero__title display-blackletter"
            >
              <span className="home-hero__line-mask">
                <span data-hero-line>Make the</span>
              </span>
              <span className="home-hero__line-mask">
                <span data-hero-line>story matter.</span>
              </span>
            </h1>
            <p className="home-hero__standfirst editorial-serif">
              I build the framing, relationships and timing that help good ideas
              earn attention, and give that attention somewhere credible to
              land.
            </p>
            <p className="home-hero__folio folio">
              Strategy / Media / Reputation / 001
            </p>
          </div>
          <figure className="home-hero__portrait">
            <div className="home-hero__image-frame" data-hero-image-frame>
              <Image
                src="/images/hero/portrait.avif"
                alt="[YOUR NAME], independent public relations consultant, in an editorial portrait."
                fill
                priority
                sizes="(max-width: 760px) 88vw, 42vw"
                className="home-hero__image"
                data-hero-image
              />
            </div>
            <figcaption className="caption">
              01 / [YOUR NAME], [CITY] / Photograph: [PHOTOGRAPHER]
            </figcaption>
          </figure>
          <div className="home-hero__index folio" aria-hidden="true">
            THE SIGNAL EDITION / ISSUE 001{" "}
            <span>SCROLL TO OPEN THE ISSUE ↓</span>
          </div>
        </section>
        <section
          id="section-pov"
          className="section-band pov-band"
          aria-labelledby="pov-title"
        >
          <div className="site-container pov-grid">
            <p className="eyebrow" data-scroll-reveal>
              02 / Point of View
            </p>

            <div data-scroll-reveal>
              <h2 id="pov-title" className="pov-title">
                Attention is easy to ask for. <em>Harder to deserve.</em>
              </h2>
              <p className="pov-copy">
                Good publicity rarely starts with shouting louder. It starts
                with reading closely, understanding what matters to an editor
                or audience, and shaping an honest narrative around the work.
                As I look for my first role or internship in Colombo, I am
                building a body of writing and self-initiated studies that
                show how I think before I pitch.
              </p>
              <div className="pov-note">
                <span>Fashion &amp; Couture</span>
                <span>·</span>
                <span>Architecture &amp; Design</span>
                <span>·</span>
                <span>Culture &amp; Editorial Press</span>
              </div>
            </div>
          </div>
        </section>
        <section id="section-method">

          <AttentionEdit />
        </section>

        <section
          id="section-studies"
          className="home-concepts section-pad"
          aria-labelledby="home-concepts-title"
        >
          <div className="site-container">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">04 / Selected dossiers</p>
                <h2 id="home-concepts-title" className="display-editorial">
                  A point of view, <em>put to work.</em>
                </h2>
              </div>
              <p className="section-heading__deck editorial-serif">
                These studies show how I approach a brief, find the editorial
                opening and build a route from idea to public understanding.
              </p>
            </div>
            <div className="home-concepts__grid">
              {featuredConcepts.map((concept) => (
                <article className="home-concept-card" key={concept.slug}>
                  <TransitionLink
                    href={`/concepts/${concept.slug}`}
                    className="home-concept-card__link"
                  >
                    <div className="home-concept-card__image">
                      <Image
                        src={concept.coverImage}
                        alt={concept.coverAlt}
                        fill
                        sizes="(max-width: 760px) 90vw, 30vw"
                      />
                    </div>
                    <div className="home-concept-card__meta folio">
                      <span>
                        {concept.number} / {concept.sector}
                      </span>
                      <span>
                        {concept.status === "verified"
                          ? "VERIFIED WORK"
                          : concept.status === "self-initiated"
                            ? "SELF-INITIATED"
                            : "ILLUSTRATIVE STUDY"}
                      </span>
                    </div>
                    <h3 className="display-editorial">{concept.title}</h3>
                    <p>{concept.deck}</p>
                  </TransitionLink>
                </article>
              ))}
            </div>
            <TransitionLink href="/concepts" className="text-link">
              Open all dossiers <span aria-hidden="true"> ↗ </span>
            </TransitionLink>

          </div>
        </section>

        {featuredPost ? (
          <section
            id="section-writing"
            className="home-writing section-pad"
            aria-labelledby="home-writing-title"
          >
            <div className="site-container home-writing__grid">
              <div>
                <p className="eyebrow">06 / From the journal</p>
                <h2 id="home-writing-title" className="display-editorial">
                  Ideas worth <em>staying with.</em>
                </h2>
                <p className="editorial-serif">
                  Notes on influence, reputation, media, culture and the small
                  decisions that change how a story travels.
                </p>
                <TransitionLink
                  href={`/writing/${featuredPost.slug}`}
                  className="text-link"
                >
                  Read the featured essay <span aria-hidden="true"> </span>
                </TransitionLink>
                ↗
              </div>
              <article className="home-writing__feature">
                <div className="home-writing__image">
                  <Image
                    src={featuredPost.coverImage}
                    alt={featuredPost.coverAlt}
                    fill
                    sizes="(max-width: 760px) 90vw, 48vw"
                  />
                </div>
                <p className="folio">
                  {featuredPost.category} / {featuredPost.readingMinutes} MIN
                  READ
                </p>
                <h3 className="display-editorial">{featuredPost.title}</h3>
                <p>{featuredPost.standfirst}</p>
              </article>
            </div>
          </section>
        ) : null}
        <section
          id="section-contact"
          className="home-invitation section-pad"
          aria-labelledby="home-invitation-title"
        >
          <div className="site-container home-invitation__inner">
            <p className="eyebrow">07 / The invitation</p>
            <h2 id="home-invitation-title" className="display-blackletter">
              Have a story that deserves a better question?
            </h2>
            <p className="editorial-serif">
              Tell me what is happening, what needs to change and what makes the
              situation difficult. We can begin with the problem before deciding
              whether it needs a campaign.
            </p>
            <div className="home-invitation__actions">
              <TransitionLink href="/contact" className="signal-link">
                Start a conversation <span aria-hidden="true"> </span>
              </TransitionLink>
              ↗<a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
        </section>
      </div>
    </HeroReveal>
  );
}
