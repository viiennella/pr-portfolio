import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Tevin Windsor",
  description: "About Tevin Windsor, independent PR consultant and strategic communications practitioner based in Sri Lanka.",
  alternates: { canonical: "/about" },
  openGraph: { locale: "en_LK", siteName: "Tevin Windsor", title: "About Tevin Windsor", description: "About Tevin Windsor, independent PR consultant and strategic communications practitioner based in Sri Lanka.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tevin Windsor / About" }] },
};

export default function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <header className="archive-heading section-wrap">
        <p className="eyebrow">About / Point of view</p>
        <h1>Good stories need <em>good judgement.</em></h1>
        <p>Independent public relations consultancy based in {siteConfig.location.city}, {siteConfig.location.country}.</p>
      </header>
      <section className="about-statement section-wrap">
        <p className="eyebrow">A working biography</p>
        <h2>[ADD APPROVED BIOGRAPHY]</h2>
        <p>This section is intentionally a placeholder until the professional biography, experience and credentials have been confirmed. No employment history, qualification or client relationship is implied here.</p>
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
      <section className="about-contact section-wrap">
        <p className="eyebrow">Continue the conversation</p>
        <h2>Have a question worth working through?</h2>
        <Link className="text-link" href="/contact">Get in touch ↗</Link>
      </section>
    </main>
  );
}
