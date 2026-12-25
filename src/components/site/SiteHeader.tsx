import Link from "next/link";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Practice" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header id="top" className="site-header">
      <div className="site-header__inner">
        <Link className="site-brand" href="/" aria-label="Home">
          <span className="site-brand__mark" aria-hidden="true">T.</span>
          <span className="site-brand__name">Tevin Windsor</span>
          <span className="site-brand__descriptor">Independent PR consultancy</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>{link.label}</Link>
          ))}
          <Link className="site-nav__contact" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
