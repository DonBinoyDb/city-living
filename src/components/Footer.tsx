"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/Navbar";
import { Reveal } from "@/components/Motion";
import { PROPERTY_INFO } from "@/data/hotel";

interface FooterProps {
  onBookClick: () => void;
  onTourClick: () => void;
}

export function Footer({ onBookClick, onTourClick }: FooterProps) {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const spotlightMask = `radial-gradient(210px circle at ${cursor.x}px ${cursor.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 75%)`;

  return (
    <footer className="relative overflow-hidden bg-[#0B0B0B] text-[#F6F4F0]">
      <div className="mx-auto max-w-[1320px] px-6 pt-16 md:px-10 md:pt-20">
        {/* Top Row: Brand + Tagline on Left, 3 Clean Columns on Right */}
        <Reveal direction="up" delay={60}>
          <div className="flex flex-col justify-between gap-12 pb-14 lg:flex-row lg:items-start">
            {/* Left: Logo + Vertical Divider + Short Description */}
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
              <div className="shrink-0">
                <BrandLogo light />
              </div>

              <div className="hidden h-10 w-[1px] bg-white/15 sm:block" />

              <p className="max-w-[270px] text-[13.5px] leading-[1.6] text-[#9A958E]">
                Historic character meets contemporary comfort in the heart of
                Trelleborg.
              </p>
            </div>

            {/* Right: 3 Clean Columns */}
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-14 lg:gap-16">
              {/* Column 1: Menu */}
              <div>
                <p className="text-[13px] font-medium text-white">Menu</p>
                <ul className="mt-4 space-y-3 text-[13px] text-[#8E8982]">
                  <li>
                    <a
                      href="#stay"
                      className="transition-colors hover:text-white"
                    >
                      The Stay
                    </a>
                  </li>
                  <li>
                    <a
                      href="#rooms"
                      className="transition-colors hover:text-white"
                    >
                      Rooms
                    </a>
                  </li>
                  <li>
                    <a
                      href="#amenities"
                      className="transition-colors hover:text-white"
                    >
                      Amenities
                    </a>
                  </li>
                  <li>
                    <a
                      href="#explore"
                      className="transition-colors hover:text-white"
                    >
                      Explore
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 2: Property */}
              <div>
                <p className="text-[13px] font-medium text-white">Property</p>
                <ul className="mt-4 space-y-3 text-[13px] text-[#8E8982]">
                  <li>
                    <button
                      type="button"
                      onClick={onBookClick}
                      className="cursor-pointer transition-colors hover:text-white"
                    >
                      Book Your Stay
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onTourClick}
                      className="cursor-pointer transition-colors hover:text-white"
                    >
                      Property Tour
                    </button>
                  </li>
                  <li>
                    <a
                      href="#about"
                      className="transition-colors hover:text-white"
                    >
                      Facilities
                    </a>
                  </li>
                </ul>
              </div>

              {/* Column 3: Contact */}
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[13px] font-medium text-white">Contact</p>
                <ul className="mt-4 space-y-3 text-[13px] text-[#8E8982]">
                  <li>Rated {PROPERTY_INFO.rating} by guests</li>
                  <li>Free private parking</li>
                  <li className="leading-[1.6] text-[#8E8982]">
                    Järnvägsgatan 29,
                    <br />
                    231 45 Trelleborg, Sweden
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Middle Hairline Divider Row */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 text-[12px] text-[#7D7872] sm:flex-row sm:items-center">
          <p>
            Copyright © {new Date().getFullYear()} City Living Trelleborg. All
            Rights Reserved.
          </p>

          <p>
            Developed &amp; designed by{" "}
            <a
              href="https://asimovx.se"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#D6CFC5] transition-colors hover:text-white"
            >
              <span>AsimovX Technologies AB</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Interactive Wordmark — Big "City Living" + Small "TRELLEBORG" Below with Spotlight Shine */}
      <div
        ref={wordmarkRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setCursor((prev) => ({ ...prev, active: true }))}
        onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
        className="relative mx-auto max-w-[1320px] cursor-default select-none overflow-hidden px-6 pt-4 pb-10 md:px-10"
      >
        {/* Base Subtle Low-Opacity Layer */}
        <div className="flex flex-col items-center text-center text-white/[0.13]">
          <p className="text-[14.5vw] leading-[0.92] font-bold tracking-[-0.04em] whitespace-nowrap sm:text-[14vw] lg:text-[176px] xl:text-[198px]">
            City Living
          </p>
          <p className="mt-2.5 text-[11px] font-medium tracking-[0.65em] uppercase sm:mt-3 sm:text-[13px]">
            Trelleborg
          </p>
        </div>

        {/* Cursor Spotlight Shine Layer (only hovered part shines) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-4 flex flex-col items-center text-center text-white drop-shadow-[0_0_28px_rgba(255,255,255,0.48)] transition-opacity duration-300 md:inset-x-10"
          style={{
            opacity: cursor.active ? 1 : 0,
            WebkitMaskImage: spotlightMask,
            maskImage: spotlightMask,
          }}
        >
          <p className="text-[14.5vw] leading-[0.92] font-bold tracking-[-0.04em] whitespace-nowrap sm:text-[14vw] lg:text-[176px] xl:text-[198px]">
            City Living
          </p>
          <p className="mt-2.5 text-[11px] font-medium tracking-[0.65em] uppercase sm:mt-3 sm:text-[13px]">
            Trelleborg
          </p>
        </div>
      </div>
    </footer>
  );
}
