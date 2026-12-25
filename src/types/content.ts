export type EvidenceStatus = "verified" | "illustrative" | "self-initiated";
export type Concept = {
  slug: string;
  number: string;
  title: string;
  deck: string;
  sector: string;
  clientLabel: string;
  year: string;
  status: EvidenceStatus;
  featured?: boolean;
  services: string[];
  coverImage: string;
  coverAlt: string;
  shortResult: string;
  challenge: string;
  insight: string;
  strategy: string;
  execution: string[];
  results: { label: string; value: string; note: string }[];
  reflection: string;
  context?: string;
  pullQuote?: string;
  contribution?: string;
  evidenceNote?: string;
  gallery?: { src: string; alt: string; caption: string }[];
};
export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "list"; items: string[] }
  | { type: "note"; label: string; text: string };
export type Article = {
  slug: string;
  title: string;
  standfirst: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  status: "draft" | "published" | "sample";
  outline: string[];
  author?: string;
  content?: ArticleBlock[];
};
export type RecordEntry = {
  id: string;
  period: string;
  organisation: string;
  role: string;
  description: string;
  category:
    | "experience"
    | "education"
    | "speaking"
    | "recognition"
    | "independent"
    | "leadership";
  status: "verified" | "in-progress" | "planned";
  highlight?: boolean;
  credentialNote?: string;
};
