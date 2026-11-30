"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

interface HeroSectionProps {
  onBookClick: () => void;
  onTourClick: () => void;
}

export function HeroSection({ onBookClick, onTourClick }: HeroSectionProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 600));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="relative min-h-[680px] w-full overflow-hidden lg:min-h-[760px]">
      {/* Full-bleed historic brick hotel image with subtle entrance & scroll parallax */}
      <div
        className="animate-hero-bg absolute inset-0"
        style={{
          transform: `translate3d(0, ${scrollY * 0.18}px, 0) scale(${1 + scrollY * 0.00012})`,
          willChange: "transform",
        }}
      >
        <img
          src="/images/hero.jpg"
          alt="City Living Trelleborg historic brick building at sunset"
          className="h-full w-full object-cover object-[68%_center] md:object-center"
        />
      </div>

      {/* Top & left atmospheric sky veil so dark display type pops cleanly */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(226, 224, 221, 0.88) 0%, rgba(226, 224, 221, 0.72) 28%, rgba(226, 224, 221, 0.12) 55%, rgba(0, 0, 0, 0) 75%)",
        }}
      />

      {/* Top subtle navbar readability wash */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        style={{
          background:
            "linear-gradient(180deg, rgba(235, 232, 228, 0.75) 0%, rgba(235, 232, 228, 0.25) 60%, rgba(235, 232, 228, 0) 100%)",
        }}
      />

      {/* Bottom-left warm dark gradient for white subtitle & buttons */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
        style={{
          background:
            "linear-gradient(0deg, rgba(16, 15, 14, 0.76) 0%, rgba(16, 15, 14, 0.42) 48%, rgba(16, 15, 14, 0) 100%)",
        }}
      />

      {/* Content Container */}
      <div
        className="relative z-10 mx-auto flex min-h-[680px] max-w-[1320px] flex-col justify-between px-6 pt-32 pb-12 md:px-10 md:pt-36 md:pb-16 lg:min-h-[760px]"
        style={{
          transform: `translate3d(0, ${scrollY * -0.06}px, 0)`,
          opacity: Math.max(0.25, 1 - scrollY / 700),
          willChange: "transform, opacity",
        }}
      >
        {/* Top-left Headline */}
        <div className="max-w-[540px]">
          <p className="animate-hero-1 text-[11px] font-semibold tracking-[0.26em] text-[#1A1918]/85 uppercase md:text-[12px]">
            Modern Stays in
            <br />
            the Heart of Trelleborg
          </p>

          <h1 className="animate-hero-2 mt-4 text-[54px] leading-[0.98] font-normal tracking-[-0.035em] text-[#141312] sm:text-[68px] md:text-[82px]">
            City Living
            <br />
            Trelleborg
          </h1>
        </div>

        {/* Bottom-left Subtitle & CTAs */}
        <div className="mt-16 max-w-[440px]">
          <p className="animate-hero-3 text-[15px] leading-[1.55] font-normal text-[#F6F4F0]/95 md:text-[16px]">
            A unique stay in Trelleborg where
            <br className="hidden sm:inline" /> historic character meets
            <br className="hidden sm:inline" /> contemporary comfort.
          </p>

          <div className="animate-hero-4 mt-6 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#F6F4F0] py-2.5 pr-3 pl-6 text-[13.5px] font-medium text-[#1A1918] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
            >
              <span>Book Your Stay</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#1A1918]/20 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={onTourClick}
              className="group inline-flex cursor-pointer items-center gap-3 text-[13.5px] font-medium text-[#F6F4F0] transition-opacity hover:opacity-90"
            >
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-black/25 backdrop-blur-xs transition-transform duration-300 group-hover:scale-105">
                <span className="animate-pulse-ring absolute inset-0 rounded-full border border-white/50" />
                <Play className="ml-0.5 h-3.5 w-3.5 fill-white text-white" />
              </span>
              <span>Watch the Tour</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
