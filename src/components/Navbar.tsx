"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface NavbarProps {
  onBookClick: () => void;
}

export function BrandLogo({ light = false }: { light?: boolean }) {
  const strokeColor = light ? "#F6F4F0" : "#1A1918";
  const textColor = light ? "text-[#F6F4F0]" : "text-[#1A1918]";
  const subColor = light ? "text-[#F6F4F0]/75" : "text-[#1A1918]/75";

  return (
    <a href="#" className="group inline-flex flex-col items-center leading-none">
      {/* Minimalist architectural roofline / skyline mark */}
      <svg
        width="44"
        height="20"
        viewBox="0 0 44 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-1 transition-transform duration-300 group-hover:-translate-y-0.5"
      >
        <path
          d="M4 18V10L9 7V18M12 18V5L18 2L24 5V18M27 18V7L33 4L39 7V18M1 18H43"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 18V11H20V18"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`font-serif text-[21px] font-medium tracking-[-0.01em] ${textColor}`}>
        City Living
      </span>
      <span className={`mt-0.5 text-[8.5px] font-medium tracking-[0.34em] uppercase ${subColor}`}>
        TRELLEBORG
      </span>
    </a>
  );
}

const NAV_LINKS = [
  { label: "Stay", href: "#stay" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Explore", href: "#explore" },
  { label: "About", href: "#about" },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F6F4F0]/90 py-3 shadow-[0_1px_0_rgba(26,25,24,0.08)] backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 md:px-10">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13.5px] font-medium text-[#1A1918]/85 transition-colors hover:text-[#1A1918]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={onBookClick}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#1A1918] py-2 pr-2.5 pl-5 text-[13px] font-medium text-[#F6F4F0] transition-all duration-200 hover:bg-[#2F2D2A]"
          >
            <span>Book Your Stay</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1918]/15 bg-[#F6F4F0]/80 text-[#1A1918] backdrop-blur-sm md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#1A1918]/10 bg-[#F6F4F0]/95 px-6 py-6 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#1A1918]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1918] px-5 py-3 text-sm font-medium text-[#F6F4F0]"
            >
              <span>Book Your Stay</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

