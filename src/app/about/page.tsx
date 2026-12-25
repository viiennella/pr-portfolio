import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Tevin Windsor",
  description: "About Tevin Windsor, independent PR consultant and strategic communications practitioner based in Sri Lanka.",
  alternates: { canonical: "/about" },
  openGraph: {
    locale: "en_LK",
    siteName: "Tevin Windsor",
    title: "About Tevin Windsor",
    description: "About Tevin Windsor, independent PR consultant and strategic communications practitioner based in Sri Lanka.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tevin Windsor / About" }],
  },
};

export default function AboutPage() {
  const profile = siteConfig.profile;
  return (
    <main id="main-content" className="about-page">
      <header className="archive-heading section-wrap">
        <p className="eyebrow">About / Point of view</p>
        <h1>Good stories need <em>good judgement.</em></h1>
        <p>Independent public relations consultancy based in {siteConfig.location.city}, {siteConfig.location.country}.</p>
      </header>
      <section className="about-statement section-wrap">
        <div>
          <p className="eyebrow">A working biography</p>
          <h2>{profile.shortBio ?? "Biography awaiting approval."}</h2>
          <p>{profile.biography ?? "Add the approved professional biography to profile.biography in src/data/site.ts before launch."}</p>
        </div>
        {siteConfig.media.profilePortrait ? (
          <figure className="about-portrait">
            <Image src={siteConfig.media.profilePortrait} alt="Portrait of Tevin Windsor" width={900} height={1125} sizes="(max-width: 760px) 80vw, 34vw" />
          </figure>
        ) : null}
      </section>
      <section className="about-method section-wrap">
        <div><p className="eyebrow">The method</p><h2>Find the truth. Find the public. Find the moment.</h2></div>
        <ol>
          <li><span>01</span><p>Understand the context before writing the line.</p></li>
          <li><span>02</span><p>Build the argument around evidence, not volume.</p></li>
          <li><span>03</span><p>Respect the people whose attention is being asked for.</p></li>
          <li><span>04</span><p>Protect discretion without confusing it with concealment.</p></li>
        </ol>
      </section>
      <section className="about-chronology section-wrap">
        <p className="eyebrow">Experience / education / independent work</p>
        <h2>A public record, with nothing borrowed.</h2>
        {profile.professionalTimeline.length ? (
          <ol>
            {profile.professionalTimeline.map((item) => (
              <li key={`${item.period}-${item.organisation}`}>
                <span className="folio">{item.period}</span>
                <div><h3>{item.role}</h3><p>{item.organisation}</p><p>{item.description}</p></div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="folio">Verified chronology pending. Add approved entries to profile.professionalTimeline in src/data/site.ts.</p>
        )}
      </section>
      <section className="about-materials section-wrap" aria-label="Press materials">
        <div>
          <p className="eyebrow">Press / biography</p>
          <h2>A concise document for introductions.</h2>
        </div>
        {profile.pressKitUrl ? (
          <Link className="text-link" href={profile.pressKitUrl} download>Download press kit / bio ↗</Link>
        ) : (
          <p className="folio">Press kit / biography download will appear here once an approved document is added to profile.pressKitUrl in src/data/site.ts.</p>
        )}
      </section>
      <section className="about-contact section-wrap">
        <p className="eyebrow">Continue the conversation</p>
        <h2>Have a question worth working through?</h2>
        <Link className="text-link" href="/contact">Get in touch ↗</Link>
      </section>
    </main>
  );
}
