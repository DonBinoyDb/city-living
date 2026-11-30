"use client";

import { ArrowUp, ArrowUpRight, Car, MapPin, Plane, Star } from "lucide-react";
import { BrandLogo } from "@/components/Navbar";
import { Reveal } from "@/components/Motion";
import { PROPERTY_INFO } from "@/data/hotel";

interface FooterProps {
  onBookClick: () => void;
  onTourClick: () => void;
}

export function Footer({ onBookClick, onTourClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-[#141312] text-[#F6F4F0]">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(214, 199, 178, 0.35) 0%, rgba(20, 19, 18, 0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1320px] px-6 pt-20 pb-12 md:px-10 md:pt-24">
        {/* Top Editorial Invitation */}
        <Reveal direction="up" delay={60}>
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
            <div className="max-w-[620px]">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#C8BFB3] uppercase">
                Reservations &amp; Inquiries
              </p>
              <h2 className="mt-4 font-serif text-[38px] leading-[1.08] font-normal tracking-[-0.01em] text-[#F6F4F0] sm:text-[48px] md:text-[54px]">
                Historic character, tailored for an unhurried stay in Trelleborg.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#F6F4F0] py-3 pr-3.5 pl-7 text-[13.5px] font-medium text-[#141312] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
              >
                <span>Book Your Stay</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#141312]/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={onTourClick}
                className="inline-flex cursor-pointer items-center rounded-full border border-white/20 px-6 py-3 text-[13.5px] font-medium text-[#F6F4F0] transition-colors hover:border-white/50 hover:bg-white/5"
              >
                Watch Property Tour
              </button>
            </div>
          </div>
        </Reveal>

        {/* Main 4-Column Architectural Grid */}
        <Reveal direction="up" delay={140}>
          <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <BrandLogo light />
              <p className="mt-5 max-w-[300px] text-[13.5px] leading-[1.7] text-[#A8A29A]">
                A 19th-century brick landmark offering private rooms and family
                suites in the heart of coastal Trelleborg.
              </p>

              <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2">
                <Star className="h-3.5 w-3.5 fill-[#D9C7AF] text-[#D9C7AF]" />
                <span className="text-[12px] font-medium text-[#F6F4F0]">
                  {PROPERTY_INFO.rating} Guest Rating
                </span>
                <span className="text-white/25">·</span>
                <span className="text-[12px] text-[#A8A29A]">
                  {PROPERTY_INFO.soloRating} Solo Location
                </span>
              </div>
            </div>

            {/* Location & Arrivals */}
            <div className="lg:col-span-3">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C8BFB3] uppercase">
                Location &amp; Arrival
              </p>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-[#A8A29A]">
                <li className="flex items-start gap-2.5 text-[#F6F4F0]/90">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8BFB3]" />
                  <span>{PROPERTY_INFO.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#C8BFB3]" />
                  <span>Free private on-site &amp; bicycle parking</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Plane className="mt-0.5 h-4 w-4 shrink-0 text-[#C8BFB3]" />
                  <span>Malmö Airport · 28 km (Shuttle available)</span>
                </li>
              </ul>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C8BFB3] uppercase">
                Explore
              </p>
              <ul className="mt-5 space-y-3 text-[13.5px] text-[#A8A29A]">
                <li>
                  <a
                    href="#stay"
                    className="transition-colors hover:text-[#F6F4F0]"
                  >
                    The Stay
                  </a>
                </li>
                <li>
                  <a
                    href="#rooms"
                    className="transition-colors hover:text-[#F6F4F0]"
                  >
                    Rooms &amp; Suites
                  </a>
                </li>
                <li>
                  <a
                    href="#explore"
                    className="transition-colors hover:text-[#F6F4F0]"
                  >
                    Trelleborg Guide
                  </a>
                </li>
                <li>
                  <a
                    href="#amenities"
                    className="transition-colors hover:text-[#F6F4F0]"
                  >
                    Interiors &amp; Baths
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="transition-colors hover:text-[#F6F4F0]"
                  >
                    Facilities
                  </a>
                </li>
              </ul>
            </div>

            {/* Property Highlights */}
            <div className="lg:col-span-3">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C8BFB3] uppercase">
                Included With Every Stay
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-[13px] text-[#A8A29A]">
                <li>Superb free high-speed WiFi</li>
                <li>Tea &amp; coffee maker + refrigerator</li>
                <li>Shared kitchen, lounge &amp; sun terrace</li>
                <li>Garden, picnic &amp; BBQ area</li>
                <li>Non-smoking family &amp; solo rooms</li>
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Bottom Architectural Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[12px] text-[#847E76] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} City Living Trelleborg · Järnvägsgatan
            29, Trelleborg, Sweden
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-2 text-[12px] font-medium tracking-[0.14em] text-[#C8BFB3] uppercase transition-colors hover:text-[#F6F4F0]"
          >
            <span>Back to Top</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
