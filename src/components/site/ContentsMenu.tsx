"use client";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/components/motion/MotionProvider";
import { LocalClock } from "@/components/site/LocalClock";
import { TransitionLink } from "@/components/site/TransitionLink";
import { GSAP_EASE } from "@/lib/motion";
import { navigation, site } from "@/lib/site";

gsap.registerPlugin(useGSAP);

const previews = [
  {
    href: "/",
    title: "Cover",
    descriptor: "Positioning, point of view, and the first question.",
    mark: "01",
    meta: "Opening spread · 05 chapters",
    image: "/images/hero/cover-editorial.jpg",
    alt: "Folded ivory paper and glass prism in cool morning daylight.",
  },
  {
    href: "/concepts",
    title: "Studies",
    descriptor: "Six self-initiated dossiers showing strategic judgement.",
    mark: "02",
    meta: "Archive · Featured dossier 05",
    image: "/images/concepts/reputation-cover.jpg",
    alt: "Minimalist briefing room chair and travertine table.",
  },
  {
    href: "/writing",
    title: "Journal",
    descriptor: "Six essays on reputation, media, leadership, and culture.",
    mark: "03",
    meta: "Volume 01 · Essays & notes",
    image: "/images/writing/attention-cover.jpg",
    alt: "Folded ivory paper layered with translucent pale green vellum.",
  },
  {
    href: "/record",
    title: "Curriculum",
    descriptor: "Background, verified credentials, transition focus, and CV.",
    mark: "04",
    meta: "Profile · Verified PDF",
    image: "/images/hero/portrait.avif",
    alt: "Editorial portrait of Tevin Windsor.",
  },
  {
    href: "/contact",
    title: "Contact",
    descriptor: "Internships, entry-level roles, and select conversations.",
    mark: "05",
    meta: "Direct line · Colombo",
    image: "/images/hero/colombo_cover_stilllife.jpg",
    alt: "Architectural still life from Colombo.",
  },
];

function getActiveRouteIndex(pathname: string) {
  if (pathname.startsWith("/concepts")) return 1;
  if (pathname.startsWith("/writing")) return 2;
  if (pathname.startsWith("/record")) return 3;
  if (pathname.startsWith("/contact")) return 4;
  return 0;
}

const focusableSelector =
  "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function ContentsMenu() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const isClosingRef = useRef(false);
  const closeMenuRef = useRef<(handoff?: boolean) => void>(() => {});
  const routeIndex = getActiveRouteIndex(pathname);
  const [active, setActive] = useState(routeIndex);
  const { pauseScroll, resumeScroll } = useMotion();
  const { contextSafe } = useGSAP({ scope: panelRef });

  function runClose(handoff = false) {
    contextSafe(() => {
      const dialog = dialogRef.current;
      const panel = panelRef.current;
      if (!dialog?.open || (isClosingRef.current && !handoff)) return;
      isClosingRef.current = true;
      tlRef.current?.kill();

      const finish = () => {
        tlRef.current = null;
        isClosingRef.current = false;
        if (dialog.open) dialog.close();
        if (panel) {
          gsap.set(panel, { clearProps: "clipPath,opacity" });
        }
        if (document.documentElement.dataset.routeTransition !== "true") {
          resumeScroll();
          window.dispatchEvent(
            new CustomEvent("signal:scroll-lock", { detail: { locked: false } }),
          );
          window.dispatchEvent(new Event("signal:menu-closed"));
        }
        if (!handoff) {
          triggerRef.current?.focus();
        }
      };

      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !panel
      ) {
        finish();
        return;
      }

      const links = Array.from(
        panel.querySelectorAll<HTMLElement>("[data-menu-link]"),
      ).reverse();
      const metas = panel.querySelectorAll<HTMLElement>("[data-menu-meta]");
      const rules = panel.querySelectorAll<HTMLElement>("[data-menu-rule]");
      const plate = panel.querySelector<HTMLElement>("[data-menu-plate]");
      const chrome = panel.querySelectorAll<HTMLElement>("[data-menu-chrome]");

      if (handoff) {
        tlRef.current = gsap
          .timeline({ onComplete: finish })
          .to(
            [plate, ...links, ...Array.from(metas), ...Array.from(chrome)].filter(
              Boolean,
            ),
            {
              autoAlpha: 0,
              y: -12,
              duration: 0.2,
              ease: "power2.in",
            },
            0,
          )
          .to(
            panel,
            {
              autoAlpha: 0,
              duration: 0.28,
              ease: GSAP_EASE.fine,
            },
            0.08,
          );
        return;
      }

      tlRef.current = gsap.timeline({ onComplete: finish });
      if (plate) {
        tlRef.current.to(
          plate,
          {
            autoAlpha: 0,
            y: 16,
            scale: 0.985,
            duration: 0.24,
            ease: "power2.in",
          },
          0,
        );
      }
      tlRef.current
        .to(
          metas,
          {
            autoAlpha: 0,
            y: 10,
            duration: 0.18,
            ease: "power2.in",
            stagger: 0.025,
          },
          0.02,
        )
        .to(
          links,
          {
            yPercent: 108,
            autoAlpha: 0,
            duration: 0.3,
            ease: "power3.in",
            stagger: 0.032,
          },
          0.04,
        )
        .to(
          chrome,
          {
            autoAlpha: 0,
            duration: 0.2,
            ease: "power2.in",
          },
          0.08,
        )
        .to(
          rules,
          {
            scaleX: 0,
            transformOrigin: "right center",
            duration: 0.26,
            ease: GSAP_EASE.curtain,
          },
          0.1,
        )
        .to(
          panel,
          {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.42,
            ease: GSAP_EASE.curtain,
          },
          0.16,
        );
    })();
  }

  useEffect(() => {
    closeMenuRef.current = runClose;
  });

  useEffect(() => {
    const open = () => {
      const dialog = dialogRef.current;
      const panel = panelRef.current;
      if (!dialog || !panel) return;
      if (dialog.open && !isClosingRef.current) return;

      tlRef.current?.kill();
      isClosingRef.current = false;
      setActive(getActiveRouteIndex(window.location.pathname));

      triggerRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) dialog.showModal();
      pauseScroll();
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        firstLinkRef.current?.focus();
        return;
      }

      const animate = contextSafe(() => {
        const links = panel.querySelectorAll<HTMLElement>("[data-menu-link]");
        const metas = panel.querySelectorAll<HTMLElement>("[data-menu-meta]");
        const rules = panel.querySelectorAll<HTMLElement>("[data-menu-rule]");
        const plate = panel.querySelector<HTMLElement>("[data-menu-plate]");
        const chrome = panel.querySelectorAll<HTMLElement>("[data-menu-chrome]");

        gsap.set(panel, { clipPath: "inset(0 0 100% 0)", autoAlpha: 1 });
        gsap.set(rules, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(links, { yPercent: 112, autoAlpha: 0 });
        gsap.set(metas, { y: 12, autoAlpha: 0 });
        gsap.set(chrome, { autoAlpha: 0, y: -8 });
        if (plate) gsap.set(plate, { autoAlpha: 0, y: 20, scale: 1.04 });

        tlRef.current = gsap
          .timeline({
            onComplete: () => {
              gsap.set(panel, { clearProps: "clipPath" });
              firstLinkRef.current?.focus({ preventScroll: true });
            },
          })
          .to(panel, {
            clipPath: "inset(0 0 0% 0)",
            duration: 0.56,
            ease: GSAP_EASE.curtain,
          })
          .to(
            rules,
            {
              scaleX: 1,
              duration: 0.52,
              ease: GSAP_EASE.editorial,
              stagger: 0.05,
            },
            "-=0.34",
          )
          .to(
            chrome,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.42,
              ease: GSAP_EASE.fine,
              stagger: 0.04,
            },
            "-=0.38",
          )
          .to(
            links,
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.62,
              ease: GSAP_EASE.editorial,
              stagger: 0.05,
            },
            "-=0.36",
          )
          .to(
            metas,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.44,
              ease: GSAP_EASE.fine,
              stagger: 0.04,
            },
            "-=0.44",
          );
        if (plate) {
          tlRef.current.to(
            plate,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.72,
              ease: GSAP_EASE.editorial,
            },
            "-=0.58",
          );
        }
      });
      animate();
    };

    const onClose = () => closeMenuRef.current(false);
    const onHandoff = () => closeMenuRef.current(true);

    window.addEventListener("signal:menu-open", open);
    window.addEventListener("signal:menu-close", onClose);
    window.addEventListener("signal:menu-handoff", onHandoff);
    return () => {
      window.removeEventListener("signal:menu-open", open);
      window.removeEventListener("signal:menu-close", onClose);
      window.removeEventListener("signal:menu-handoff", onHandoff);
    };
  }, [contextSafe, pauseScroll]);

  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    runClose(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const items = Array.from(
      dialog.querySelectorAll<HTMLElement>(focusableSelector),
    ).filter((item) => item.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const currentPreview = previews[active] ?? previews[0];

  return (
    <dialog
      ref={dialogRef}
      id="contents-dialog"
      className="contents-dialog"
      aria-label={`${site.name} navigation menu`}
      onCancel={onCancel}
      onKeyDown={onKeyDown}
    >
      <div ref={panelRef} className="contents-menu" data-lenis-prevent>
        <div className="contents-menu__top">
          <div className="contents-menu__masthead" data-menu-chrome>
            <span className="contents-menu__monogram" aria-hidden="true">
              {site.monogram}
            </span>
            <p className="eyebrow">{site.name} / Directory</p>
          </div>
          <button
            className="contents-menu__close"
            type="button"
            data-menu-chrome
            onClick={() => runClose(false)}
            aria-label="Close contents"
          >
            Close <span aria-hidden="true">×</span>
          </button>
          <span
            className="contents-menu__rule contents-menu__rule--top"
            data-menu-rule
            aria-hidden="true"
          />
        </div>

        <div className="contents-menu__body">
          <nav className="contents-menu__nav" aria-label="Primary">
            {navigation.map((item, index) => {
              const preview = previews[index] ?? previews[0];
              const isCurrent = routeIndex === index;
              return (
                <div className="contents-menu__item" key={item.href}>
                  <span
                    className="contents-menu__item-rule"
                    data-menu-rule
                    aria-hidden="true"
                  />
                  <div className="contents-menu__link-wrap">
                    <TransitionLink
                      href={item.href}
                      ref={index === 0 ? firstLinkRef : undefined}
                      data-menu-link
                      className={`contents-menu__link${active === index ? " is-active" : ""}${isCurrent ? " is-current" : ""}`}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                    >
                      <span className="contents-menu__number">
                        {item.number}
                      </span>
                      <span className="contents-menu__label-group">
                        <span className="contents-menu__label">
                          {item.label}
                          {isCurrent ? (
                            <span className="contents-menu__current-mark">
                              Current
                            </span>
                          ) : null}
                        </span>
                        <span className="contents-menu__desc" data-menu-meta>
                          {preview.descriptor}
                        </span>
                      </span>
                      <span className="contents-menu__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </TransitionLink>
                  </div>
                </div>
              );
            })}
            <span
              className="contents-menu__item-rule"
              data-menu-rule
              aria-hidden="true"
            />
          </nav>

          <aside
            className="contents-menu__preview"
            aria-live="polite"
            aria-atomic="true"
            data-menu-plate
          >
            <div className="contents-menu__preview-head">
              <span className="contents-menu__preview-index">
                {currentPreview.mark} / {currentPreview.title}
              </span>
              <span className="contents-menu__preview-meta">
                {currentPreview.meta}
              </span>
            </div>
            <div className="contents-menu__preview-plate">
              {previews.map((item, idx) => (
                <Image
                  key={item.href}
                  src={item.image}
                  alt={idx === active ? item.alt : ""}
                  fill
                  sizes="(max-width: 1023px) 120px, 340px"
                  className={`contents-menu__plate-img crossfade-plate${idx === active ? " is-active" : ""}`}
                />
              ))}
            </div>
            <p className="contents-menu__preview-note">
              {currentPreview.descriptor}
            </p>
          </aside>
        </div>

        <div className="contents-menu__mobile-strip" data-menu-chrome>
          <div className="contents-menu__mobile-thumb">
            {previews.map((item, idx) => (
              <Image
                key={`mob-${item.href}`}
                src={item.image}
                alt=""
                fill
                sizes="64px"
                className={`crossfade-plate${idx === active ? " is-active" : ""}`}
              />
            ))}
          </div>
          <div className="contents-menu__mobile-meta">
            <span className="contents-menu__preview-index">
              {currentPreview.mark} / {currentPreview.title}
            </span>
            <span>{currentPreview.meta}</span>
          </div>
        </div>

        <div className="contents-menu__bottom" data-menu-chrome>
          <span
            className="contents-menu__rule contents-menu__rule--bottom"
            data-menu-rule
            aria-hidden="true"
          />
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <span>{site.location}</span>
          <span>
            <LocalClock />
          </span>
        </div>
      </div>
    </dialog>
  );
}
