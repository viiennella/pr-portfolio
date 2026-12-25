import { TransitionLink } from "@/components/site/TransitionLink";
import { site, navigation } from "@/lib/site";
import { LocalClock } from "@/components/site/LocalClock";
import { CurrentYear } from "@/components/site/CurrentYear";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer__top">
          <p className="eyebrow">Colophon / {site.location}</p>
          <p className="site-footer__clock">
            <LocalClock />
          </p>
        </div>

        <div className="site-footer__masthead">
          <p className="site-footer__wordmark">
            Tevin <em>Windsor</em>
          </p>
          <span className="site-footer__monogram" aria-hidden="true">
            {site.monogram}
          </span>
        </div>

        <div className="site-footer__bottom">
          <div>
            <span className="ui-label">Correspondence</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p className="site-footer__note">{site.availability}.</p>
          </div>

          <nav id="contents" aria-label="Contents">
            <span className="ui-label">Contents</span>
            {navigation.map((item) => (
              <TransitionLink href={item.href} key={item.href}>
                <span>{item.number} /</span> {item.label}
              </TransitionLink>
            ))}
          </nav>

          <div>
            <span className="ui-label">Elsewhere</span>
            {site.linkedinUrl.startsWith("https://") ? (
              <a href={site.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
            ) : (
              <TransitionLink href="/contact">
                Direct enquiry{" "}
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </TransitionLink>
            )}
            <a
              href="/files/TevinWijeratne_CV-1.pdf"
              download
              style={{ marginTop: "8px" }}
            >
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="site-footer__legal">
          <span>
            © {<CurrentYear />} {site.name}.
          </span>
          <span>{site.descriptor}</span>
        </div>
      </div>
    </footer>
  );
}
