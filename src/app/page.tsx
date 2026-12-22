import Image from "next/image";
import { HeroReveal } from "@/components/motion/HeroReveal";
import { AttentionEdit } from "@/components/home/AttentionEdit";
import { TransitionLink } from "@/components/site/TransitionLink";
import { getVisibleConcepts, getVisiblePosts } from "@/lib/content";
import { site } from "@/lib/site";
const services = [
  {
    number: "01",
    title: "Media relations",
    line: "Make the story useful to the room.",
    copy: "I develop the editorial angle, prepare the evidence and build thoughtful relationships with journalists and editors.",
  },
  {
    number: "02",
    title: "Thought leadership",
    line: "Put a sharper idea into circulation.",
    copy: "I help leaders turn experience into a clear argument and give it a public life through writing, interviews and speaking.",
  },
  {
    number: "03",
    title: "Reputation and issues",
    line: "Prepare before the room gets difficult.",
    copy: "I help teams anticipate hard questions and prepare communication that is timely, factual and accountable.",
  },
  {
    number: "04",
    title: "Launch strategy",
    line: "Give the announcement a reason to travel.",
    copy: "I shape the narrative, evidence, media context and next chapter around a launch.",
  },
  {
    number: "05",
    title: "Executive visibility",
    line: "Make expertise easier to recognise.",
    copy: "I develop executive positioning around a genuine point of view and a consistent contribution to public conversation.",
  },
  {
    number: "06",
    title: "Cultural partnerships",
    line: "Find the meeting point, not the logo swap.",
    copy: "I look for partnerships where every participant has a meaningful role in the cultural conversation.",
  },
];

export default function HomePage() {
  const concepts = getVisibleConcepts();
  const posts = getVisiblePosts();
  const featuredConcepts = concepts.slice(0, 3);
  const featuredPost = posts.find((post) => post.featured) ?? posts[0];
  return (
    <HeroReveal>
      <div className="home-page">
        <section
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
          className="home-manifesto section-pad"
          aria-labelledby="manifesto-title"
        >
          <div className="site-container home-manifesto__grid">
            <p className="eyebrow">01 / Point of view</p>
            <div>
              <h2
                id="manifesto-title"
                className="home-manifesto__title display-editorial"
              >
                Attention is easy to ask for. <em>Harder to deserve.</em>
              </h2>
              <p className="home-manifesto__copy editorial-serif">
                Public attention is shaped by access, repetition, credibility
                and timing. A strong idea can disappear behind the wrong
                framing. A loud announcement can travel without leaving much
                behind. I work on the choices that make a story relevant to the
                people who need to understand it: the argument, the evidence,
                the people who can give it context and the moment it should
                enter the conversation.
              </p>
            </div>
          </div>
        </section>
        <p className="folio">THE EDITORIAL POSITION / 01—03</p>
        <AttentionEdit />
        <section
          className="services-section section-pad"
          aria-labelledby="services-title"
        >
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">03 / Areas of practice</p>
              <h2 id="services-title" className="display-editorial">
                Different briefs. <em>One standard.</em>
              </h2>
              <p className="section-heading__deck editorial-serif">
                Different briefs need different instruments. The common thread
                is judgement: what to say, who needs to hear it, what makes it
                credible and what should happen next.
              </p>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <span className="service-row__number folio">
                    {service.number}
                  </span>
                  <h3>{service.title}</h3>
                  <div>
                    <p className="service-row__line editorial-serif">
                      {service.line}
                    </p>
                    <p className="service-row__copy">{service.copy}</p>
                  </div>
                  <span className="service-row__mark" aria-hidden="true">
                    {" "}
                  </span>
                  ↗
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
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
              Open all dossiers <span aria-hidden="true"> </span>
            </TransitionLink>
            ↗
          </div>
        </section>
        <section
          className="proof-section section-pad"
          aria-labelledby="proof-title"
        >
          <div className="site-container proof-section__grid">
            <div>
              <p className="eyebrow">05 / Evidence standard</p>
              <h2 id="proof-title" className="display-editorial">
                A busy campaign is not <em>the same as a result.</em>
              </h2>
            </div>
            <div className="proof-section__copy editorial-serif">
              <p>
                I do not confuse activity with impact. A release sent is an
                output. A message understood is an outtake. A decision,
                relationship or behaviour changed may be an outcome. The
                distinction matters.
              </p>
              <p>
                When I show results, I want the source, timeframe and
                attribution method beside them. When the work is a proposal or
                self-initiated study, I label it that way. Good communication
                should not need borrowed proof.
              </p>
              <div className="proof-principles">
                <span>01 / Outputs</span>
                <span>02 / Outtakes</span>
                <span>03 / Outcomes</span>
              </div>
            </div>
          </div>
        </section>
        {featuredPost ? (
          <section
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
