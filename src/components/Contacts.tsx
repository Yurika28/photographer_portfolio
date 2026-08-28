"use client";

import { useRef } from "react";
import { FaCaretDown } from "react-icons/fa";
import { contactLinks } from "@/config/contact";
import Image from "next/image";
import CornerBorder from "@/components/CornerBorder";

export default function Contacts() {
  const bookRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = bookRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
    // Element reacts when cursor is within 150px radius
    const proximity = Math.max(0, 1 - dist / 150);
    el.style.transition = "transform 0.15s ease";
    el.style.transform = `scale(${1 + proximity * 0.12})`;
  };

  const handleMouseLeave = () => {
    const el = bookRef.current;
    if (!el) return;
    el.style.transition = "transform 0.4s ease";
    el.style.transform = "";
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-1/2 font-sans text-black mt-2 p-2 md:p-4 flex flex-col justify-between overflow-hidden"
    >
      <div className="flex justify-between items-center p-2 md:p-4">
        <h2 className="text-lg md:text-2xl font-bold">CONTACT ME</h2>
        <p className="text-xs md:text-sm italic">SHALL WE CAPTURE<br />YOUR LIFE TOGETHER?</p>
      </div>

      <div className="flex justify-between items-center px-2 md:px-4 py-4">

        <ul className="space-y-2 text-left">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm md:text-lg font-semibold hover:underline"
                aria-label={`Contact via ${link.label}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="shrink-0 justify-center items-center">
          <Image
            src="/images/profile-2.jpeg"
            alt="Bagus Ananda profile photo"
            width={128}
            height={128}
            className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20 md:h-27 md:w-27"
          />
        </div>

        {/* Book a Date — reacts to cursor proximity tracked on the section */}
        <div
          ref={bookRef}
          className="relative w-fit p-2 md:p-4 bg-cover bg-center font-bold text-lg tracking-widest will-change-transform"
        >
          <CornerBorder color="border-neutral-500" size="w-3 h-3 md:w-4 md:h-4" />
          <a
            href="https://wa.me/6285778051419?text=Hi%20I%20would%20like%20to%20book%20a%20date"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a date via WhatsApp"
          >
            <span className="text-sm md:text-base z-10 cursor-pointer hover:underline">
              BOOK A DATE
            </span>
          </a>
        </div>

      </div>

      <div className="flex justify-between items-center text-xs text-gray-700 mb-4">
        <span>Privacy policy</span>
        <FaCaretDown size={30} color="black" />
        <span>©2025, All rights reserved</span>
      </div>

      {/* Bottom indicator bar */}
      <div className="absolute left-0 bottom-0 flex w-full justify-around py-2 overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <div key={`indicator-${i}`} className="h-4 w-1/4 border-r-2 border-black" />
        ))}
      </div>
    </section>
  );
}
