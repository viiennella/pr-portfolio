export const site = {
  name: "Tevin Windsor",
  publication: "THE SIGNAL EDITION",
  descriptor: "Independent PR consultant",
  location: "Colombo, Sri Lanka",
  email: "Viiennella@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Independent public relations and strategic communications. I help organisations find the story, build the relationships and earn the attention that lasts.",
} as const;
export const navigation = [
  { number: "01", label: "Front page", href: "/", slug: "home" },
  { number: "02", label: "Concepts", href: "/concepts", slug: "concepts" },
  { number: "03", label: "Writing", href: "/writing", slug: "writing" },
  { number: "04", label: "The Record", href: "/record", slug: "record" },
  { number: "05", label: "Contact", href: "/contact", slug: "contact" },
] as const;
