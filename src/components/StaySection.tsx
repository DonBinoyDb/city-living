"use client";

import { ArrowRight } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/Motion";

export function StaySection() {
  return (
    <section id="stay" className="bg-[#F6F4F0] py-20 md:py-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: Premium Architectural Chamfered Image Reveal */}
        <div className="lg:col-span-6">
          <div className="clip-chamfer-tl relative aspect-[4/3] w-full overflow-hidden bg-[#E5E1DA] shadow-[0_24px_48px_-24px_rgba(26,25,24,0.22)]">
            <ImageReveal
              src="/images/bed1.jpg"
              alt="Sunlit bedroom at City Living Trelleborg"
              direction="up"
              delay={80}
              imgClassName="transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Right: Staggered Editorial Copy */}
        <div className="lg:col-span-6 lg:pl-6">
          <Reveal delay={120} direction="up">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5F5B55] uppercase">
              The Stay
            </p>
          </Reveal>

          <Reveal delay={220} direction="up">
            <h2 className="mt-4 max-w-[460px] text-[36px] leading-[1.12] font-normal tracking-[-0.025em] text-[#1A1918] sm:text-[44px] md:text-[48px]">
              Comfort, character and a sense of place.
            </h2>
          </Reveal>

          <Reveal delay={320} direction="up">
            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-[#5F5B55]">
              City Living Trelleborg offers a refined stay experience that
              combines modern living with the charm of a historic landmark.
            </p>
          </Reveal>

          <Reveal delay={420} direction="up">
            <div className="mt-8">
              <a
                href="#amenities"
                className="group inline-flex items-center gap-3 rounded-full bg-[#1A1918] py-2.5 pr-3 pl-6 text-[13.5px] font-medium text-[#F6F4F0] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2F2D2A] hover:shadow-lg"
              >
                <span>Explore the Stay</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
