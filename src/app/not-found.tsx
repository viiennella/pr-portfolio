import { TransitionLink } from "@/components/site/TransitionLink";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="lost-page" aria-labelledby="lost-title">
      <div className="site-container lost-page__inner">
        <p className="eyebrow">404 / Page not found</p>
        <h1 className="lost-page__code" id="lost-title">
          404.
        </h1>
        <div className="lost-page__copy">
          <h2>This page has left the issue.</h2>
          <p className="editorial-serif">
            The rest of the portfolio is still here. Return to the cover or step
            directly into the studies.
          </p>
          <nav className="lost-page__links" aria-label="Recovery links">
            <TransitionLink href="/" className="text-link">
              <span>Cover</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
            <TransitionLink href="/concepts" className="text-link">
              <span>Studies</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
            <TransitionLink href="/writing" className="text-link">
              <span>Journal</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
            <TransitionLink href="/contact" className="text-link">
              <span>Contact</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </TransitionLink>
          </nav>
        </div>
        <p className="folio">
          {site.name} / {site.city}
        </p>
      </div>
    </section>
  );
}
