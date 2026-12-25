import Link from "next/link";
import { siteConfig } from "@/data/site";
import { ColomboClock } from "@/components/site/ColomboClock";
import { CurrentYear } from "@/components/site/CurrentYear";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div>
          <p className="eyebrow">The correspondence desk</p>
          <p className="site-footer__local-time">Colombo local time / <ColomboClock /></p>
          <a className="site-footer__email" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
        </div>
        <Link className="back-to-top" href="#top">Back to top ↑</Link>
      </div>
      <div className="site-footer__bottom">
        <span>© <CurrentYear /> {siteConfig.identity.fullName}</span>
        <span>Colombo, Sri Lanka · Working islandwide and remotely</span>
        <nav aria-label="Footer navigation">
          <Link href="/work">Work</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
