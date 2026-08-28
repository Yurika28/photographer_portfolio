"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Ms_Madi } from "next/font/google";

const msMadi = Ms_Madi({
  subsets: ["latin"],
  weight: "400",
});

export default function Logo() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 → 0.5
    el.style.transition = "transform 0.15s ease";
    el.style.transform = `skewX(${x * 6}deg)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transition = "transform 0.4s ease";
    e.currentTarget.style.transform = "";
  };

  return (
    <Link href="/" aria-label="Home">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="flex items-center gap-2 cursor-pointer will-change-transform"
      >
        <Image className="w-11 h-16 md:w-18 md:h-22 " src="/images/Logo.png" alt="logo" width={44} height={64} />
        <h1 className={`${msMadi.className} text-4xl font-bold text-neutral-800`}>Geen Phovid Graphy</h1>
      </div>
    </Link>
  );
}
