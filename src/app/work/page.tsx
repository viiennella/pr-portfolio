import type { Metadata } from "next";
import { caseStudies } from "@/data/case-studies";
import { WorkArchive } from "@/components/work/WorkArchive";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Selected public relations strategy exercises and case studies by Tevin Windsor, independent PR consultant in Sri Lanka.",
  alternates: { canonical: "/work" },
  openGraph: { locale: "en_LK", siteName: "Tevin Windsor", type: "website", title: "Selected Work | Tevin Windsor", description: "Strategy made visible through carefully documented case studies.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tevin Windsor / selected work" }] },
  openGraph: { type: "website", locale: "en_LK", siteName: "Tevin Windsor", title: "Selected Work | Tevin Windsor", description: "Strategy made visible through carefully documented case studies." },
};

export default function WorkPage() {
  return (
    <main id="main-content" className="archive-page">
      <header className="archive-heading section-wrap">
        <p className="eyebrow">The work archive / Sri Lanka + remote</p>
        <h1>Selected <em>work.</em></h1>
        <p>Strategic thinking, narrative development and communications planning. Each entry is identified clearly as illustrative or verified work.</p>
      </header>
      <WorkArchive studies={caseStudies} />
    </main>
  );
}
