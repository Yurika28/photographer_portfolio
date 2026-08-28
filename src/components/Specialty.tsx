"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import CornerBorder from "@/components/CornerBorder";

const HIGHLIGHTS = [
  { src: "/highlights/1.JPG", alt: "Event photography highlight" },
  { src: "/highlights/2.JPG", alt: "Wedding photography highlight" },
  { src: "/highlights/3.JPG", alt: "Graduation photography highlight" },
  { src: "/highlights/4.JPG", alt: "Portrait photography highlight" },
];

// Each image drifts at a different speed and direction for staggered depth
const PARALLAX_MULTIPLIERS = [0.05, -0.07, 0.04, -0.06];

// Smallest scale an image shrinks to while away from the viewport center
const MIN_SCALE = 0.75;

// Scroll distance (px) over which the "ABOUT ME" heading grows from its start to end style
const ABOUT_ME_SCROLL_DISTANCE = 200;
const ABOUT_ME_SPEED = 0.4;

// text-xl -> text-3xl / md:text-5xl, font-extralight -> font-extrabold
const ABOUT_ME_START_SIZE_REM = 1.25;
const ABOUT_ME_END_SIZE_REM_MOBILE = 1.875;
const ABOUT_ME_END_SIZE_REM_DESKTOP = 3;
const ABOUT_ME_START_WEIGHT = 200;
const ABOUT_ME_END_WEIGHT = 800;

export default function Specialty() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const aboutMeRef = useRef<HTMLHeadingElement>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (!sectionRef.current) return;

        // relativeScroll = 0 when section top hits viewport top,
        // negative while section is still below, positive as it scrolls past
        const relativeScroll = -sectionRef.current.getBoundingClientRect().top;
        const viewportCenter = window.innerHeight / 2;

        // "ABOUT ME" grows from text-xl/extralight to text-3xl (md:text-5xl)/extrabold
        // as the section scrolls into view
        if (aboutMeRef.current) {
          const offset = Math.min(
            Math.max(-relativeScroll * ABOUT_ME_SPEED, 0),
            ABOUT_ME_SCROLL_DISTANCE
          );
          const progress = 1 - offset / ABOUT_ME_SCROLL_DISTANCE;

          const isDesktop = window.innerWidth >= 768;
          const endSizeRem = isDesktop
            ? ABOUT_ME_END_SIZE_REM_DESKTOP
            : ABOUT_ME_END_SIZE_REM_MOBILE;

          const fontSizeRem =
            ABOUT_ME_START_SIZE_REM + (endSizeRem - ABOUT_ME_START_SIZE_REM) * progress;
          const fontWeight =
            ABOUT_ME_START_WEIGHT + (ABOUT_ME_END_WEIGHT - ABOUT_ME_START_WEIGHT) * progress;

          aboutMeRef.current.style.fontSize = `${fontSizeRem}rem`;
          aboutMeRef.current.style.fontWeight = `${fontWeight}`;
        }

        PARALLAX_MULTIPLIERS.forEach((multiplier, i) => {
          const box = boxRefs.current[i];
          const img = imgRefs.current[i];
          if (!box || !img) return;

          // Scale grows to 1 (fits the box) as the box's center nears the
          // viewport center, and shrinks back down as it moves away
          const boxRect = box.getBoundingClientRect();
          const boxCenter = boxRect.top + boxRect.height / 2;
          const distance = Math.abs(boxCenter - viewportCenter);
          const normalized = Math.min(distance / viewportCenter, 1);
          const scale = 1 - normalized * (1 - MIN_SCALE);

          img.style.transform = `translateY(${relativeScroll * multiplier}px) scale(${scale})`;
        });
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="bg-neutral-200">
      <Image src="/images/torn-paper-divider-lower.png" alt="Section divider" width={1200} height={80} className="w-full h-auto" />

      <div className="flex w-full p-2 md:p-6 justify-around items-center">
        <h2 className="text-lg tracking-tighter font-extrabold md:text-3xl md:tracking-widest text-neutral-800">BUSINESS</h2>
        <span className="text-lg md:text-3xl font-extrabold text-neutral-800">#</span>
        <h2 className="text-lg tracking-tighter font-extrabold md:text-3xl md:tracking-widest text-neutral-800">EVENTS</h2>
        <span className="text-lg md:text-3xl font-extrabold text-neutral-800">#</span>

        <div className="relative w-fit px-2 py-1.5 md:px-4 md:py-3 bg-cover bg-center text-lg tracking-tighter md:text-3xl text-blue-300 font-extrabold md:tracking-widest">
          <CornerBorder color="border-blue-300" size="w-3 h-3 md:w-4 md:h-4" />
          <span className="z-10">WEDDING</span>
        </div>

        <span className="text-lg md:text-3xl font-extrabold text-neutral-800">#</span>
        <h2 className="text-lg tracking-tighter font-extrabold md:text-3xl md:tracking-widest text-neutral-800">GRADUATION</h2>
      </div>

      <section ref={sectionRef} className="my-2 mx-2 md:mx-5 px-5 lg:px-8 py-8 bg-black flex flex-col justify-center">
        <h2
          ref={aboutMeRef}
          className="tracking-tight text-neutral-50 mb-6"
        >
          ABOUT ME
        </h2>

        <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-8">

          <div className="w-full md:w-1/2 bg-neutral-50 p-4 space-y-4 md:p-6 md:space-y-8 text-neutral-800">
            <p className="text-sm md:text-md lg:text-xl leading-relaxed">
              I&apos;m <strong>Bagus Ananda</strong>, a photographer based in <strong>Bali</strong> with over <strong>eight years of experience</strong>,
              capturing stories through the lens with <strong>passion</strong> and <strong>precision</strong>.
            </p>

            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <p className="text-sm md:text-md lg:text-xl leading-relaxed">
                &quot;I love to highlight the <strong>emotions</strong>, <strong>details</strong>, and <strong>energy</strong> that make each occasion unique.&quot;
              </p>
              <p className="text-sm md:text-md lg:text-xl leading-relaxed">
                Deliver photographs that not only <strong>document</strong>, but also <strong>connect</strong>—making
                you <strong>relive the experience</strong>, feel the atmosphere, and see the beauty in every frame.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-8 w-full md:w-1/2">
            {HIGHLIGHTS.map((item, index) => (
              <div
                key={item.src}
                ref={(el) => { boxRefs.current[index] = el; }}
                className="overflow-hidden h-40 md:h-48"
              >
                <div
                  ref={(el) => { imgRefs.current[index] = el; }}
                  className="will-change-transform h-full"
                >
                  <Image
                    className="w-full h-full object-cover bg-neutral-50"
                    src={item.src}
                    alt={item.alt}
                    width={400}
                    height={300}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Image src="/images/torn-paper-divider-upper.png" alt="Section divider" width={1200} height={80} className="w-full h-auto" />
    </div>
  );
}
