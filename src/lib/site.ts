export const site = {
  name: "Tevin Windsor",
  year: "2027",
  firstName: "TEVIN",
  lastName: "WINDSOR",

  publication: "TEVIN WINDSOR",
  descriptor: "PR & Cultural Communications",
  location: "Colombo, Sri Lanka",
  email: "tevinwijeratneofficial@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Personal portfolio of Tevin Windsor in Colombo, Sri Lanka. Open to internships and entry-level roles in fashion, culture, and communications.",
} as const;

export const navigation = [
  { number: "01", label: "Front page", href: "/", slug: "home" },
  { number: "02", label: "Studies", href: "/concepts", slug: "concepts" },
  { number: "03", label: "Journal", href: "/writing", slug: "writing" },
  { number: "04", label: "Record", href: "/record", slug: "record" },
  { number: "05", label: "Contact", href: "/contact", slug: "contact" },
] as const;