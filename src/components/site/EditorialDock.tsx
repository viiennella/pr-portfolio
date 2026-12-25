"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TransitionLink } from "@/components/site/TransitionLink";
import { getRouteTitle } from "@/lib/route-titles";

const HOME_SECTIONS = [
    { id: "section-cover", number: "01", label: "Cover" },
    { id: "section-pov", number: "02", label: "About" },
    { id: "section-method", number: "03", label: "Method" },
    { id: "section-studies", number: "04", label: "Studies" },
    { id: "section-writing", number: "05", label: "Journal" },
    { id: "section-contact", number: "06", label: "Contact" },
];

export function EditorialDock() {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const [activeIdx, setActiveIdx] = useState(0);
    const [tucked, setTucked] = useState(false);

    useEffect(() => {
        if (!isHome) return;
        const elements = HOME_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const idx = HOME_SECTIONS.findIndex((s) => s.id === entry.target.id);
                        if (idx !== -1) setActiveIdx(idx);
                    }
                });
            },
            { rootMargin: "-38% 0px -48% 0px", threshold: 0 },
        );
        elements.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [isHome]);

    useEffect(() => {
        const footer = document.querySelector("footer.site-footer");
        if (!footer) return;
        const io = new IntersectionObserver(
            ([entry]) => setTucked(entry.isIntersecting),
            { threshold: 0.12 },
        );
        io.observe(footer);
        return () => io.disconnect();
    }, [pathname]);

    const current = isHome ? HOME_SECTIONS[activeIdx] : { number: "00", label: getRouteTitle(pathname) };
    const progress = isHome ? (activeIdx + 1) / HOME_SECTIONS.length : 1;

    return (
        <div className={`editorial-dock-wrap${tucked ? " is-tucked" : ""}`}>
            <nav className="editorial-dock" aria-label="Section navigation">
                <span className="editorial-dock__progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
                <div className="editorial-dock__current">
                    <span className="editorial-dock__num">{current.number}</span>
                    <span className="editorial-dock__label">{current.label}</span>
                </div>
                {isHome ? (
                    <div className="editorial-dock__sections">
                        {HOME_SECTIONS.map((s, idx) => (
                            <button
                                key={s.id}
                                type="button"
                                className={`editorial-dock__step${idx === activeIdx ? " is-active" : ""}`}
                                onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
                            >
                                {s.number}
                            </button>
                        ))}
                    </div>
                ) : (
                    <TransitionLink href="/" className="editorial-dock__route-back">← Cover</TransitionLink>
                )}
                <button
                    type="button"
                    className="editorial-dock__menu-btn"
                    onClick={() => window.dispatchEvent(new Event("signal:menu-open"))}
                >
                    Menu <span className="editorial-dock__menu-plus" aria-hidden="true">+</span>
                </button>
            </nav>
        </div>
    );
}