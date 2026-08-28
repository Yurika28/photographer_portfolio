"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Logo from "./Logo";
import NavLinks from "./NavLinks";

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const profileWrapperRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const scrolled = scrollY > 50;

        // Hero text color change (class-based, unchanged)
        if (headerRef.current) {
          headerRef.current.classList.toggle("scrolled", scrolled);
          // Divider image still uses class-based translate
          headerRef.current
            .querySelectorAll<HTMLElement>(".scroll-translate-img")
            .forEach((el) => el.classList.toggle("translate-active", scrolled));
        }

        // Profile image: continuous parallax
        // tx slides left gradually for the first 500px then caps at -80px
        // ty drifts upward the whole way through
        if (profileWrapperRef.current) {
          const tx = -Math.min(scrollY * 0.16, 80);
          const ty = scrollY * -0.08;
          profileWrapperRef.current.style.transform =
            `translate(-50%, -50%) translateX(${tx}px) translateY(${ty}px)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <header ref={headerRef} className="relative h-[50vh] md:h-screen bg-neutral-50 flex flex-col overflow-hidden">
      {/* Navbar */}
      <nav className="relative flex w-full justify-between p-4 items-center z-30">
        <Logo />
        <NavLinks />
      </nav>

      {/* Profile image — centering via initial inline style, parallax applied by scroll handler */}
      <div
        ref={profileWrapperRef}
        className="absolute left-1/2 top-1/2 z-20 will-change-transform"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <Image
          className="h-[80vh] md:h-[90vh] lg:h-[100dvh] w-auto mx-auto object-contain"
          src="/images/profile.png"
          alt="Bagus Ananda — Photographer & Videographer"
          width={800}
          height={1200}
          priority
        />
      </div>

      {/* Hero text */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center w-full text-center p-2 z-10">
        <h1 className="h1-slide-left text-4xl font-extrabold md:text-6xl lg:text-8xl pb-1 md:pb-3 text-neutral-500 tracking-wider transform scale-y-150">
          PHOTOGRAPHER &
        </h1>
        <h1 className="h1-slide-right text-4xl font-extrabold md:text-6xl lg:text-8xl pt-5 tracking-wider transform scale-y-150">
          VIDEOGRAPHER
        </h1>
      </div>

      {/* Divider image — still uses class-based translate for its own effect */}
      <Image
        className="absolute bottom-0 z-30 w-full object-cover scroll-translate-img transition-transform duration-500 ease-out"
        src="/images/torn-paper-divider-upper.png"
        alt="Section divider"
        width={1200}
        height={80}
      />
    </header>
  );
}
