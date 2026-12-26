"use client";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
} from "react";
import gsap from "gsap";
import { DURATION, GSAP_EASE } from "@/lib/motion";

type Props<T extends string> = {
  items: readonly T[];
  activeKey: T;
  onSelect: (key: T) => void;
  label: string;
  panelId: string;
  idPrefix: string;
};

/**
 * Accessible editorial tab rail with a smoothly gliding emerald underline indicator.
 * - Full keyboard navigation: ArrowLeft / ArrowRight / Home / End + roving tabIndex.
 * - Re-measures indicator alignment automatically on resize and font load.
 * - Respects prefers-reduced-motion cleanly.
 */
export function EditorialTabRail<T extends string>({
  items,
  activeKey,
  onSelect,
  label,
  panelId,
  idPrefix,
}: Props<T>) {
  const railRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const initializedRef = useRef(false);

  const syncIndicator = useCallback(
    (animate: boolean) => {
      const rail = railRef.current;
      const indicator = indicatorRef.current;
      const activeBtn = btnRefs.current.get(activeKey);
      if (!rail || !indicator || !activeBtn) return;

      const railRect = rail.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      const x = btnRect.left - railRect.left;
      const y = btnRect.bottom - railRect.top - 1.5;
      const width = btnRect.width;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      gsap.killTweensOf(indicator);
      if (!animate || reduced) {
        gsap.set(indicator, { x, y, width, opacity: 1 });
        return;
      }

      gsap.to(indicator, {
        x,
        y,
        width,
        opacity: 1,
        duration: DURATION.tabIndicator,
        ease: GSAP_EASE.editorial,
        overwrite: "auto",
      });
    },
    [activeKey],
  );

  useLayoutEffect(() => {
    syncIndicator(initializedRef.current);
    initializedRef.current = true;
  }, [syncIndicator, items]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const ro = new ResizeObserver(() => syncIndicator(false));
    ro.observe(rail);

    const onFontReady = () => syncIndicator(false);
    void document.fonts?.ready.then(onFontReady);

    return () => {
      ro.disconnect();
    };
  }, [syncIndicator]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }
    if (nextIndex === -1) return;
    event.preventDefault();
    const nextItem = items[nextIndex];
    onSelect(nextItem);
    btnRefs.current.get(nextItem)?.focus();
  };

  return (
    <div
      ref={railRef}
      className="filter-tabs"
      role="tablist"
      aria-label={label}
    >
      {items.map((item, index) => {
        const isActive = item === activeKey;
        return (
          <button
            key={item}
            ref={(el) => {
              if (el) btnRefs.current.set(item, el);
              else btnRefs.current.delete(item);
            }}
            id={`${idPrefix}-tab-${index}`}
            type="button"
            role="tab"
            className="filter-tab"
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(item)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {item}
          </button>
        );
      })}
      <span
        ref={indicatorRef}
        className="filter-tabs__indicator"
        aria-hidden="true"
      />
    </div>
  );
}
