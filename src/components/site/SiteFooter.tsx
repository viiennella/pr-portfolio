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
          <p className="site-footer__status">{site.availability}</p>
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
          <div className="site-footer__col">
            <span className="ui-label">Correspondence</span>
            <a className="site-footer__link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className="site-footer__note">
              Internships, entry-level roles, research &amp; editorial
              conversations.
            </p>
          </div>

          <nav className="site-footer__col" id="contents" aria-label="Index">
            <span className="ui-label">Index</span>
            <div className="site-footer__stack">
              {navigation.map((item) => (
                <TransitionLink
                  href={item.href}
                  key={item.href}
                  className="site-footer__link"
                >
                  <span className="site-footer__num">{item.number}</span>
                  <span>{item.label}</span>
                </TransitionLink>
              ))}
            </div>
          </nav>

          <div className="site-footer__col">
            <span className="ui-label">Profile &amp; CV</span>
            <div className="site-footer__stack">
              {site.linkedinUrl.startsWith("https://") ? (
                <a
                  href={site.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__link"
                >
                  <span>LinkedIn</span>
                  <span className="cta-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : null}
              <a
                href="/files/TevinWijeratne_CV-1.pdf"
                download
                className="site-footer__link"
              >
                <span>Download CV</span>
                <span aria-hidden="true">↓</span>
              </a>
              <TransitionLink href="/contact" className="site-footer__link">
                <span>Direct enquiry</span>
                <span className="cta-arrow" aria-hidden="true">
                  ↗
                </span>
              </TransitionLink>
            </div>
          </div>

          <div className="site-footer__col site-footer__col--place">
            <span className="ui-label">{site.city}</span>
            <p className="site-footer__clock">
              <LocalClock />
            </p>
            <p className="site-footer__note">
              {site.location}
              <br />
              Formal CV issued under {site.legalCvName}.
            </p>
            <span className="site-footer__monogram-sm" aria-hidden="true">
              {site.monogram}
            </span>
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
