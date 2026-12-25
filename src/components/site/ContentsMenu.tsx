"use client";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";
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
    title: "Cover",
    note: "Positioning, point of view, and the first question.",
    mark: "01",
    image: "/images/hero/cover-editorial.jpg",
    alt: "Folded ivory paper and glass prism in cool morning daylight.",
  },
  {
    title: "Studies",
    note: "Six self-initiated strategic dossiers showing how I think.",
    mark: "02",
    image: "/images/concepts/reputation-cover.jpg",
    alt: "Minimalist briefing room chair and travertine table.",
  },
  {
    title: "Journal",
    note: "Essays and working outlines on reputation, media, and culture.",
    mark: "03",
    image: "/images/writing/attention-cover.jpg",
    alt: "Folded ivory paper layered with translucent pale green vellum.",
  },
  {
    title: "Curriculum",
    note: "Background, transition into PR, focus pillars, and CV.",
    mark: "04",
    image: "/images/hero/portrait.avif",
    alt: "Editorial portrait of Tevin Windsor.",
  },
  {
    title: "Contact",
    note: "Internships, entry-level roles, and select conversations.",
    mark: "05",
    image: "/images/hero/colombo_cover_stilllife.jpg",
    alt: "Architectural still life from Colombo.",
  },
];

const focusableSelector =
  "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function ContentsMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeMenuRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const { pauseScroll, resumeScroll } = useMotion();
  const { contextSafe } = useGSAP({ scope: panelRef });

  useEffect(() => {
    const open = () => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      triggerRef.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
      pauseScroll();
      window.dispatchEvent(
        new CustomEvent("signal:scroll-lock", { detail: { locked: true } }),
      );
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        firstLinkRef.current?.focus();
        return;
      }
      const animate = contextSafe(() => {
        const panel = panelRef.current;
        const links = panel?.querySelectorAll<HTMLElement>("[data-menu-link]");
        if (!panel) return;
        gsap.set(panel, { clipPath: "inset(0 0 100% 0)" });
        gsap
          .timeline({ onComplete: () => firstLinkRef.current?.focus() })
          .to(panel, {
            clipPath: "inset(0 0 0% 0)",
            duration: 0.68,
            ease: GSAP_EASE.curtain,
          })
          .fromTo(
            links ?? [],
            { yPercent: 108, autoAlpha: 0 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.64,
              ease: GSAP_EASE.editorial,
              stagger: 0.055,
            },
            "-=0.28",
          );
      });
      animate();
    };
    const close = () => closeMenuRef.current();
    window.addEventListener("signal:menu-open", open);
    window.addEventListener("signal:menu-close", close);
    return () => {
      window.removeEventListener("signal:menu-open", open);
      window.removeEventListener("signal:menu-close", close);
    };
  }, [contextSafe, pauseScroll]);

  function closeMenu() {
    contextSafe(() => {
      const dialog = dialogRef.current;
      const panel = panelRef.current;
      if (!dialog?.open) return;
      const finish = () => {
        dialog.close();
        if (document.documentElement.dataset.routeTransition !== "true") {
          resumeScroll();
          window.dispatchEvent(
            new CustomEvent("signal:scroll-lock", {
              detail: { locked: false },
            }),
          );
        }
        triggerRef.current?.focus();
      };
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !panel
      ) {
        finish();
        return;
      }
      gsap.to(panel, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.46,
        ease: GSAP_EASE.curtain,
        onComplete: finish,
      });
    })();
  }

  useEffect(() => {
    closeMenuRef.current = closeMenu;
  });

  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    closeMenu();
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
      <div ref={panelRef} className="contents-menu">
        <div className="contents-menu__top">
          <p className="eyebrow">
            {site.name} / Contents
          </p>
          <button
            className="contents-menu__close"
            type="button"
            onClick={closeMenu}
            aria-label="Close contents"
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="contents-menu__body">
          <nav className="contents-menu__nav" aria-label="Primary">
            {navigation.map((item, index) => (
              <div className="contents-menu__link-wrap" key={item.href}>
                <TransitionLink
                  href={item.href}
                  ref={index === 0 ? firstLinkRef : undefined}
                  data-menu-link
                  className={`contents-menu__link${active === index ? " is-active" : ""}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                >
                  <span className="contents-menu__number">{item.number}</span>
                  <span>{item.label}</span>
                  <span className="contents-menu__arrow" aria-hidden="true">
                    ↗
                  </span>
                </TransitionLink>
              </div>
            ))}
          </nav>

          <aside
            className="contents-menu__preview"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="contents-menu__preview-index">
              {currentPreview.mark} / Index Note
            </span>
            <p className="contents-menu__preview-title">
              {currentPreview.title}
            </p>
            <span className="contents-menu__preview-note">
              {currentPreview.note}
            </span>
            <div className="contents-menu__preview-plate">
              <Image
                key={currentPreview.image}
                src={currentPreview.image}
                alt={currentPreview.alt}
                fill
                sizes="240px"
              />
            </div>
          </aside>
        </div>

        <div className="contents-menu__bottom">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.location}</span>
          <span>
            <LocalClock />
          </span>
        </div>
      </div>
    </dialog>
  );
}
