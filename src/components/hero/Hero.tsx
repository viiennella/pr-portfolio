import Image from "next/image";

import gsap from "gsap";
import { CustomEase } from "gsap/all";
import SplitType from "split-type";


import { projectData } from "@/content/heroData";



gsap.registerPlugin(CustomEase);
CustomEase.create("hopper", "0.9, 0 , 0.1, 1");

document.addEventListener("DOMContentLoaded", () => {
    const projectsContainer = document.querySelector(".projects");

    const locations = document.querySelector(".locations");
    const gridImages = gsap.utils.toArray(".img")
    const heroImage = document.querySelector(".img.hero-img")

    const images = gridImages.filter((img) => img !== heroImage);

    const introCopy = new SplitType(".intro-copy h3", {
        types: "words",
        absolute: false
    });
    const titleHeading = new SplitType(".title h1", {
        types: "words",
        absolute: false
    });
    const allImageSources = Array.from(
        { length: 35 },
        (_, i) => "/images/hero/portrait.avif"

    )

    const getRandomImageSet = () => {
        const shuffled = [...allImageSources].sort(() => 0.5 - Math.random())
        return shuffled.slice(0, 9)
    }


    function initializeDynamicContent() {
        projectData.forEach((project) => {
            const projectItem = document.createElement("div")
            projectItem.className = "project-item"

            const projectName = document.createElement("p")
            projectName.textContent = project.name;

            const directorName = document.createElement("p")
            directorName.textContent = project.director;


            projectItem.appendChild(projectName)
            projectItem.appendChild(directorName)

            projectsContainer?.appendChild(projectItem)




        })
        projectData.forEach((project) => {
            const locationItem = document.createElement("div")
            locationItem.className = "location-item"

            const locationName = document.createElement("p")
            locationName.textContent = project.location

            locationItem.appendChild(locationName)

            locations?.appendChild(locationItem)


        })



    }
    function startImageRotation() {
        const totalCycles = 20;

        for (let cycle = 0; cycle < totalCycles; cycle++) {
            const randomImageSet = getRandomImageSet();

            gsap.to({}, {
                duration: 0,
                delay: cycle * 0.15,
                onComplete: () => (
                    gridImages.forEach((img: any, index: number) => {
                        const imgElement = img.querySelector("img")

                        if (cycle === totalCycles - 1 && img === heroImage) {
                            imgElement.src = "/concepts/attention-cover.webp"
                            gsap.set(".hero-img img", { scale: 2 })


                        }
                        else {
                            imgElement.src = randomImageSet[index]
                        }

                    })
                )
            })

        }

    }

    function setupInitialStage() {
        gsap.set(introCopy.words, {
            y: "110%"

        })
        gsap.set(titleHeading.words, {
            y: "110%"
        })
    }
    function init() {
        initializeDynamicContent();
        setupInitialStage();
        createAnimationTimelines();

    }
    init();

    function createAnimationTimelines() {
        const overlayTimeline = gsap.timeline()
        const imagesTimeline = gsap.timeline();
        const textTimeline = gsap.timeline();


        overlayTimeline.to(".logo-line-1", {
            backgroundPosition: "0% 0%",
            color: "#fff",
            ease: "none",
            duration: 1,
            delay: 0.5,
            onComplete: () => {
                gsap.to(".logo-line-2", {
                    backgroundPosition: "0% 0%",
                    color: "#fff",
                    ease: "none",
                    duration: 1
                })
            }
        });

        overlayTimeline.to([".projects-header", ".project-item"], {
            opacity: 1,
            stagger: 0.075,
            duration: 0.15,
            delay: 1

        })

        overlayTimeline.to([".locationss-header", "location-item"], {
            opacity: 1,
            stagger: 0.075,
            duration: 0.15,

        },
            "<"
        )

        overlayTimeline.to(".project-item", {
            color: "#fff",
            duration: 0.15,
            stagger: 0.075

        })

        overlayTimeline.to(".location-item", {
            color: "#fff",
            duration: 0.15,
            stagger: 0.075

        },
            "<"
        )

        overlayTimeline.to(["project-header", "project-item"],
            {
                opacity: 0,
                duration: 0.15,
                stagger: 0.075


            }
        )

        overlayTimeline.to(["locations-header", "location-item"], {
            opacity: 0,
            duration: 0.15,
            stagger: 0.075
        },
            "<"
        )

        overlayTimeline.to(".overlay", {
            opacity: 0,
            duration: 0.5,
            delay: 1.5
        })

        imagesTimeline.to(".img", {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0 100%)",
            stagger: 0.05,
            duration: 1,
            delay: 2.5,
            ease: "hop",
            onStart: () => {
                setTimeout(() => {
                    startImageRotation()
                    gsap.to(".loader", {
                        opacity: 0,
                        duration: 0.3,

                    })

                }, 500);
            }
        })


        imagesTimeline.to(images, {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
            duration: 1,
            delay: 2.5,
            stagger: 0.05,
            ease: "hop"
        })


        imagesTimeline.to(".hero-img", {
            y: -50,
            duration: 1,
            ease: "hop"
        })

        imagesTimeline.to(".hero-img", {
            scale: 4,
            clipPath: "polygon(20% 10%, 80% 10%, 80% 90%, 20% 90%)",
            duration: 1.5,
            ease: "hop",
            onStart: () => {
                gsap.to(".hero-img img", {
                    scale: 1,
                    duration: 1.5,
                    ease: "hop"
                })

                gsap.to(".banner-img", {
                    scale: 1,
                    delay: 0.5,
                    duration: 0.5,
                })


            }
        })

        imagesTimeline.to(".banner-img-1", {
            left: "40%",
            rotate: -20,
            duration: 1.5,
            delay: 0.5,
            ease: "hop"
        },
            "<"
        )

        imagesTimeline.to(".banner-img-2", {
            left: "40%",
            rotate: 20,
            duration: 1.5,
            delay: 0.5,
            ease: "hop"
        },
            "<"
        )

        textTimeline.to(titleHeading.words, {
            y: "0%",
            duration: 1,
            delay: 9.5,
            ease: "power3.out",
            stagger: 0.1,
        })

        textTimeline.to(introCopy.words, {
            y: "0%",
            duration: 1,
            delay: 0.25,
            ease: "power3.out",
            stagger: 0.1,
        },
            "<"
        )



    }



});

export default function Hero() {
    return (
        <section className="h-screen flex justify-center items-center bg-gradient-to-br from-gray-900 to-gray-800">
            <div className="overlay">
                <div className="projects">
                    <div className="projects-header">
                        <h1>projects</h1>
                        <p>directors</p>
                    </div>

                </div>
                <div className="loader">
                    <h1 className="logo-line-1">
                        vice

                    </h1>
                    <h1 className="logo-line-2">
                        nova

                    </h1>
                </div>
                <div className="locations">
                    <div className="locations-header">
                        location
                    </div>
                </div>
            </div>
            <div className="image-grid">
                <div className="grid-row">
                    <div className="img">
                        <Image src="/images/hero/portrait.avif" alt="" width={100} height={100} />
                    </div>
                    <div className="img"><Image src="/images/hero/portrait.avif" alt="" width={100} height={100} /></div>
                    <div className="img"><Image src="/images/hero/portrait.avif" alt="" width={100} height={100} /></div>
                </div>
                <div className="grid-row">
                    <div className="img"><Image src="/images/hero/portrait.avif" alt="" width={100} height={100} /></div>
                    <div className="img hero-img"><Image src="/images/hero/portrait.avif" alt="" width={100} height={100} /></div>
                    <div className="img"><Image src="/images/hero/portrait.avif" alt="" width={100} height={100} /></div>
                </div>
                <div className="grid-row">
                    <div className="img"><Image src="/images/concepts/attention-cover.webp" alt="" width={100} height={100} /></div>
                    <div className="img"><Image src="/images/hero/portrait.avif" alt="" width={100} height={100} /></div>
                    <div className="img"><Image src="/images/hero/portrait.avif" alt="" width={100} height={100} /></div>
                </div>
            </div>
            <div className="banner-img banner-img-1">
                <Image src="/images/concepts/attention-cover.webp" alt="" width={100} height={100} />

            </div>
            <div className="banner-img banner-img-2">
                <Image src="/images/concepts/coast-cover.webp" alt="" width={100} height={100} />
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