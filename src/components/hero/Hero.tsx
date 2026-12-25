"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";

import { projectData } from "@/content/heroData";

gsap.registerPlugin(useGSAP, CustomEase);
CustomEase.create("hopper", "0.9, 0, 0.1, 1");

const PORTRAIT = "/images/hero/portrait.avif";
const ATTENTION = "/images/concepts/attention-cover.webp";
const COAST = "/images/concepts/coast-cover.webp";

// Nine grid tiles. The fifth (index 4) is the centre "hero" image.
const GRID = [
    [PORTRAIT, PORTRAIT, PORTRAIT],
    [PORTRAIT, PORTRAIT, PORTRAIT],
    [ATTENTION, PORTRAIT, PORTRAIT],
];

// Images that flicker through the grid. Add more here for more variety.
const ROTATION = [PORTRAIT, ATTENTION, COAST];

export default function Hero() {
    const root = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            const images = gsap.utils.toArray<HTMLImageElement>(".img img");
            const heroImage = root.current?.querySelector(".hero-img img");

            const introCopy = new SplitType(
                gsap.utils.toArray<HTMLElement>(".intro-copy h3"),
                { types: "words" },
            );
            const title = new SplitType(
                gsap.utils.toArray<HTMLElement>(".title h1"),
                { types: "words" },
            );
            gsap.set([...(introCopy.words ?? []), ...(title.words ?? [])], { y: "110%" });

            const tiles = gsap.utils.toArray<HTMLElement>(".img");
            const sideTiles = tiles.filter((el) => !el.classList.contains("hero-img"));
            const fullClip = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
            const items =
                ".projects-header, .project-item, .locations-header, .location-item";

            // 1. Logo and the project and location lists, then fade the overlay.
            gsap
                .timeline()
                .to(".logo-line-1", {
                    backgroundPosition: "0% 0%",
                    color: "#fff",
                    ease: "none",
                    duration: 1,
                    delay: 0.5,
                })
                .to(".logo-line-2", {
                    backgroundPosition: "0% 0%",
                    color: "#fff",
                    ease: "none",
                    duration: 1,
                })
                .to(items, { opacity: 1, stagger: 0.075, duration: 0.15 })
                .to(".project-item, .location-item", {
                    color: "#fff",
                    stagger: 0.075,
                    duration: 0.15,
                })
                .to(items, { opacity: 0, stagger: 0.075, duration: 0.15 })
                .to(".overlay", { opacity: 0, duration: 0.5, delay: 1.5 });

            // 2. Image grid, zoom on the centre tile, then the banners.
            const imagesTimeline = gsap.timeline();
            imagesTimeline
                .to(tiles, {
                    clipPath: fullClip,
                    stagger: 0.05,
                    duration: 1,
                    delay: 2.5,
                    ease: "hopper",
                })
                .to(sideTiles, {
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
                    duration: 1,
                    delay: 2.5,
                    stagger: 0.05,
                    ease: "hopper",
                })
                .to(".hero-img", { y: -50, duration: 1, ease: "hopper" })
                .addLabel("zoom")
                .to(
                    ".hero-img",
                    {
                        scale: 4,
                        clipPath: "polygon(20% 10%, 80% 10%, 80% 90%, 20% 90%)",
                        duration: 1.5,
                        ease: "hopper",
                    },
                    "zoom",
                )
                .to(".hero-img img", { scale: 1, duration: 1.5, ease: "hopper" }, "zoom")
                .to(".banner-img", { scale: 1, duration: 0.5 }, "zoom+=0.5")
                .to(
                    ".banner-img-1",
                    { left: "40%", rotate: -20, duration: 1.5, ease: "hopper" },
                    "zoom+=0.5",
                )
                .to(
                    ".banner-img-2",
                    { left: "40%", rotate: 20, duration: 1.5, ease: "hopper" },
                    "zoom+=0.5",
                );

            // Flicker through the images, starting at 3 seconds.
            const totalCycles = 20;
            for (let cycle = 0; cycle < totalCycles; cycle++) {
                imagesTimeline.call(
                    () => {
                        images.forEach((img, index) => {
                            const isFinalHero =
                                cycle === totalCycles - 1 && img === heroImage;
                            img.src = isFinalHero
                                ? ATTENTION
                                : ROTATION[(cycle + index) % ROTATION.length];
                            if (isFinalHero) gsap.set(img, { scale: 2 });
                        });
                    },
                    undefined,
                    3 + cycle * 0.15,
                );
            }
            imagesTimeline.to(".loader", { opacity: 0, duration: 0.3 }, 3);

            // 3. Headline and intro copy.
            gsap
                .timeline({ delay: 9.5 })
                .to(title.words, {
                    y: "0%",
                    duration: 1,
                    ease: "power3.out",
                    stagger: 0.1,
                })
                .to(
                    introCopy.words,
                    { y: "0%", duration: 1, ease: "power3.out", stagger: 0.1 },
                    0.25,
                );

            return () => {
                introCopy.revert();
                title.revert();
            };
        },
        { scope: root },
    );

    return (
        <section
            ref={root}
            className="h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 to-gray-800"
        >
            <div className="overlay">
                <div className="projects">
                    <div className="projects-header">
                        <h1>projects</h1>
                        <p>directors</p>
                    </div>
                    {projectData.map((project, index) => (
                        <div className="project-item" key={index}>
                            <p>{project.name}</p>
                            <p>{project.director}</p>
                        </div>
                    ))}
                </div>
                <div className="loader">
                    <h1 className="logo-line-1">vice</h1>
                    <h1 className="logo-line-2">nova</h1>
                </div>
                <div className="locations">
                    <div className="locations-header">location</div>
                    {projectData.map((project, index) => (
                        <div className="location-item" key={index}>
                            <p>{project.location}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="image-grid">
                {GRID.map((row, rowIndex) => (
                    <div className="grid-row" key={rowIndex}>
                        {row.map((src, column) => (
                            <div
                                className={
                                    rowIndex === 1 && column === 1 ? "img hero-img" : "img"
                                }
                                key={column}
                            >
                                {/* unoptimized: no srcset, so changing img.src works */}
                                <Image src={src} alt="" width={100} height={100} unoptimized />
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div className="banner-img banner-img-1">
                <Image src={ATTENTION} alt="" width={100} height={100} />
            </div>
            <div className="banner-img banner-img-2">
                <Image src={COAST} alt="" width={100} height={100} />
            </div>

            <div className="intro-copy">
                <h3>Creative solutions</h3>
                <h3>Impactful results</h3>
            </div>
            <div className="title">
                <h1>crafting bold experiences</h1>
            </div>
        </section>
    );
}