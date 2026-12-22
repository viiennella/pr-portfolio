import { TransitionLink } from "@/components/site/TransitionLink";
import { site, navigation } from "@/lib/site";
import { LocalClock } from "@/components/site/LocalClock";
import { CurrentYear } from "@/components/site/CurrentYear";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__top">
          <p className="eyebrow">The colophon / {site.location}</p>
          <p className="site-footer__clock">
            <LocalClock />
          </p>
        </div>
        <p className="site-footer__wordmark display-blackletter">
          The Signal Edition
        </p>
        <div className="site-footer__bottom">
          <div>
            <span className="ui-label">Correspondence</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <nav id="contents" aria-label="Contents">
            <span className="ui-label">Contents</span>
            {navigation.map((item) => (
              <TransitionLink href={item.href} key={item.href}>
                {item.number} / {item.label}
              </TransitionLink>
            ))}
          </nav>
          <div>
            <span className="ui-label">Elsewhere</span>
            <a href="[LINKEDIN URL]" target="_blank" rel="noreferrer">
              LinkedIn{" "}
            </a>
            ↗
          </div>
        </div>
        <p className="site-footer__legal">
          © {<CurrentYear />} {site.name}. Independent by design.
        </p>
      </div>
    </footer>
  );
}
