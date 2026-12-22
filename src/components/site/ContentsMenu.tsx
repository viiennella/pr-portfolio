"use client";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";
import { useMotion } from "@/components/motion/MotionProvider";
import { LocalClock } from "@/components/site/LocalClock";
import { navigation, site } from "@/lib/site";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TransitionLink } from "@/components/site/TransitionLink";
gsap.registerPlugin(useGSAP);
const previews = [
  {
    title: "The front page",
    note: "Position / point of view / invitation",
    mark: "01",
  },
  { title: "The dossiers", note: "Strategy made visible", mark: "02" },
  {
    title: "The journal",
    note: "Notes on influence and attention",
    mark: "03",
  },
  {
    title: "The record",
    note: "A verifiable professional chronology",
    mark: "04",
  },
  { title: "The invitation", note: "Start a useful conversation", mark: "05" },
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
            duration: 0.72,
            ease: "power4.inOut",
          })
          .fromTo(
            links ?? [],
            { yPercent: 115, autoAlpha: 0 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 0.62,
              ease: "expo.out",
              stagger: 0.055,
            },
            "-=0.30",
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
    // closeMenu is stable within this render; effects are re-bound when it changes.
  }, [contextSafe, pauseScroll]);
  function closeMenu() {
    contextSafe(() => {
      const dialog = dialogRef.current;
      const panel = panelRef.current;
      if (!dialog?.open) return;
      const finish = () => {
        dialog.close();
        window.dispatchEvent(new Event("signal:menu-close"));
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
        duration: 0.48,
        ease: "power3.inOut",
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
  return (
    <dialog
      ref={dialogRef}
      id="contents-dialog"
      className="contents-dialog"
      aria-label="The Signal Edition contents"
      onCancel={onCancel}
      onKeyDown={onKeyDown}
    >
      <div ref={panelRef} className="contents-menu">
        <div className="contents-menu__top">
          <p className="eyebrow">{site.publication} / Contents</p>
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
              <TransitionLink
                href={item.href}
                key={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                data-menu-link
                className={`contents-menu__link${active === index ? " is-active" : ""}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <span className="contents-menu__number">{item.number}</span>
                <span>{item.label}</span>
                <span className="contents-menu__arrow" aria-hidden="true">
                  {" "}
                </span>
                ↗
              </TransitionLink>
            ))}
          </nav>
          <aside
            className="contents-menu__preview"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="contents-menu__preview-index">
              {previews[active].mark} / FIELD NOTE
            </span>
            <p className="display-blackletter">{previews[active].title}</p>
            <span>{previews[active].note}</span>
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
