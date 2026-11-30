"use client";

import {
  ArrowRight,
  Car,
  Check,
  Coffee,
  MapPin,
  Plane,
  Sparkles,
  Sun,
  Utensils,
} from "lucide-react";
import { PROPERTY_INFO } from "@/data/hotel";
import { ImageReveal, Reveal } from "@/components/Motion";

interface ExploreAndGallerySectionProps {
  onBookClick: () => void;
  onTourClick: () => void;
}

export function ExploreAndGallerySection({
  onBookClick,
  onTourClick,
}: ExploreAndGallerySectionProps) {
  return (
    <>
      {/* EXPLORE TRELLEBORG — Prime Location & Distances */}
      <section id="explore" className="border-t border-[#E5E1DA] bg-white">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center lg:grid-cols-12">
          {/* Left: Wide interior lounge image with diagonal right cut & reveal */}
          <div className="lg:col-span-7">
            <div className="clip-chamfer-tr relative aspect-[16/10] w-full overflow-hidden bg-[#E5E1DA]">
              <ImageReveal
                src="/images/room_int.jpg"
                alt="Lounge and living area at City Living Trelleborg"
                direction="left"
                delay={60}
              />
            </div>
          </div>

          {/* Right: Prime Location, Ratings & Distances */}
          <div className="px-6 py-12 md:px-12 lg:col-span-5 lg:py-14">
            <Reveal delay={100} direction="up">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5F5B55] uppercase">
                  Prime Location
                </p>
                <span className="rounded-full bg-[#1A1918] px-3 py-0.5 text-[11px] font-semibold text-[#F6F4F0]">
                  8.7 Guest Rating
                </span>
                <span className="rounded-full border border-[#1A1918]/20 px-3 py-0.5 text-[11px] font-medium text-[#1A1918]">
                  8.9 Solo Location
                </span>
              </div>
            </Reveal>

            <Reveal delay={180} direction="up">
              <h2 className="mt-3 font-serif text-[34px] leading-[1.1] font-normal tracking-[-0.01em] text-[#1A1918] sm:text-[40px]">
                A coastal city with
                <br />
                more to discover.
              </h2>
            </Reveal>

            <Reveal delay={250} direction="up">
              <p className="mt-3 flex items-start gap-2 text-[13.5px] text-[#5F5B55]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1A1918]" />
                <span>{PROPERTY_INFO.address}</span>
              </p>
            </Reveal>

            {/* Nearby Landmarks Grid */}
            <Reveal delay={320} direction="up">
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[#E5E1DA] pt-5">
                {PROPERTY_INFO.nearby.map((item) => (
                  <div
                    key={item.place}
                    className="flex items-baseline justify-between gap-2 text-[13px]"
                  >
                    <span className="text-[#1A1918]">{item.place}</span>
                    <span className="shrink-0 font-medium text-[#5F5B55]">
                      {item.distance}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={400} direction="up">
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onTourClick}
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#1A1918]/25 bg-transparent py-2.5 pr-4 pl-6 text-[13px] font-medium text-[#1A1918] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A1918] hover:text-[#F6F4F0]"
                >
                  <span>View Full Property Tour</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INSIDE THE PROPERTY — Architectural Interiors, Washrooms & Kitchen Close-ups */}
      <section id="amenities" className="bg-[#F6F4F0] py-20 md:py-28">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          {/* Editorial Intro */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal delay={80} direction="up" className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5F5B55] uppercase">
                Inside City Living Trelleborg
              </p>
              <h2 className="mt-3 text-[34px] leading-[1.12] font-normal tracking-[-0.025em] text-[#1A1918] sm:text-[42px]">
                Historic interiors, private baths &amp; thoughtful comforts.
              </h2>
            </Reveal>
            <Reveal delay={180} direction="up" className="lg:col-span-6">
              <p className="text-[14.5px] leading-[1.65] text-[#5F5B55]">
                Every room pairs quiet Nordic comfort with practical essentials—a
                tea and coffee maker, electric kettle, refrigerator, wardrobe,
                work desk, TV, and a private bathroom with shower and free
                toiletries. Step outside your door to enjoy our shared kitchen,
                sun terrace, garden, lounge, and games room.
              </p>
            </Reveal>
          </div>

          {/* Architectural Photo Composition */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Tall Portrait: Historic Staircase (int.jpg) */}
            <button
              type="button"
              onClick={onTourClick}
              className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#E5E1DA] text-left md:col-span-4 md:aspect-auto md:h-full md:min-h-[460px]"
            >
              <ImageReveal
                src="/images/int.jpg"
                alt="Historic wooden staircase and chandelier inside City Living Trelleborg"
                direction="up"
                delay={100}
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 text-[#F6F4F0]">
                <p className="text-[10.5px] font-semibold tracking-[0.2em] text-white/75 uppercase">
                  Historic Character
                </p>
                <p className="mt-1 text-[17px] font-medium">
                  Grand Timber Staircase &amp; Foyer
                </p>
              </div>
            </button>

            {/* Middle & Right Column Stack */}
            <div className="grid grid-cols-1 gap-6 md:col-span-8">
              {/* Top Row: Kitchenette Close-up + Upper Hallway */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onTourClick}
                  className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#E5E1DA] text-left"
                >
                  <ImageReveal
                    src="/images/kitchenclose.jpg"
                    alt="In-room electric kettle, tea and coffee maker station"
                    direction="up"
                    delay={180}
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 text-[#F6F4F0]">
                    <p className="text-[10.5px] font-semibold tracking-[0.2em] text-white/75 uppercase">
                      In-Room &amp; Shared Kitchen
                    </p>
                    <p className="mt-1 text-[15.5px] font-medium">
                      Electric Kettle, Tea &amp; Coffee Bar
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onTourClick}
                  className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#E5E1DA] text-left"
                >
                  <ImageReveal
                    src="/images/int2.jpg"
                    alt="Warm oak floor corridor leading to private rooms"
                    direction="up"
                    delay={260}
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 text-[#F6F4F0]">
                    <p className="text-[10.5px] font-semibold tracking-[0.2em] text-white/75 uppercase">
                      Quiet Corridors
                    </p>
                    <p className="mt-1 text-[15.5px] font-medium">
                      Non-Smoking Rooms &amp; Family Suites
                    </p>
                  </div>
                </button>
              </div>

              {/* Bottom Row: Both Washrooms */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={onTourClick}
                  className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#E5E1DA] text-left"
                >
                  <ImageReveal
                    src="/images/washroom.jpg"
                    alt="Private tiled bathroom with dark slate floor and toiletries"
                    direction="up"
                    delay={220}
                    imgClassName="object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 text-[#F6F4F0]">
                    <p className="text-[10.5px] font-semibold tracking-[0.2em] text-white/75 uppercase">
                      Private Bathroom
                    </p>
                    <p className="mt-1 text-[15.5px] font-medium">
                      Modern Stone Tiles &amp; Free Toiletries
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onTourClick}
                  className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#E5E1DA] text-left"
                >
                  <ImageReveal
                    src="/images/washrooom2.jpg"
                    alt="Upper-floor walk-in shower bathroom with timber ceiling"
                    direction="up"
                    delay={300}
                    imgClassName="object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 text-[#F6F4F0]">
                    <p className="text-[10.5px] font-semibold tracking-[0.2em] text-white/75 uppercase">
                      Private Shower Suite
                    </p>
                    <p className="mt-1 text-[15.5px] font-medium">
                      Walk-In Shower &amp; Warm Timber Accents
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* ABOUT THIS PROPERTY & FACILITIES */}
          <Reveal delay={120} direction="up">
            <div
              id="about"
              className="mt-16 grid grid-cols-1 gap-10 rounded-3xl border border-[#E5E1DA] bg-white p-8 md:p-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5F5B55] uppercase">
                  About This Property
                </p>
                <h3 className="mt-3 text-[28px] leading-[1.18] font-normal tracking-[-0.02em] text-[#1A1918] sm:text-[32px]">
                  Perfect for a 1-night stopover or an unhurried coastal stay.
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#5F5B55]">
                  City Living Trelleborg offers family rooms with private
                  bathrooms, sea or city views, and balconies. Located 28 km
                  from Malmö Airport, we are a short walk from Dalabadet Beach
                  (15 minutes), Trelleborgs Museum (less than 1 km), and
                  Trelleborgs kyrka (13 minutes).
                </p>

                {/* Most Popular Facilities Badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {PROPERTY_INFO.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F0] px-3.5 py-1.5 text-[12px] font-medium text-[#1A1918] transition-colors hover:bg-[#E5E1DA]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#1A1918]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-[#E5E1DA] pt-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5F5B55] uppercase">
                    Exceptional Facilities
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-2.5 text-[13.5px] text-[#1A1918]">
                      <Sun className="h-4 w-4 text-[#5F5B55]" />
                      <span>Sun terrace &amp; garden</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[13.5px] text-[#1A1918]">
                      <Utensils className="h-4 w-4 text-[#5F5B55]" />
                      <span>Shared kitchen &amp; BBQ area</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[13.5px] text-[#1A1918]">
                      <Coffee className="h-4 w-4 text-[#5F5B55]" />
                      <span>Lounge, picnic &amp; outdoor seating</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[13.5px] text-[#1A1918]">
                      <Sparkles className="h-4 w-4 text-[#5F5B55]" />
                      <span>Games room</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[13.5px] text-[#1A1918]">
                      <Car className="h-4 w-4 text-[#5F5B55]" />
                      <span>Free private &amp; bicycle parking</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[13.5px] text-[#1A1918]">
                      <Plane className="h-4 w-4 text-[#5F5B55]" />
                      <span>Airport shuttle (Malmö 28 km)</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1A1918] p-6 text-[#F6F4F0]">
                  <div>
                    <p className="text-[12px] text-[#F6F4F0]/70">
                      Top location · Rated 8.7 by recent guests
                    </p>
                    <p className="mt-0.5 text-[16px] font-medium">
                      Ready to reserve your room?
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onBookClick}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F6F4F0] px-6 py-2.5 text-[13px] font-medium text-[#1A1918] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                  >
                    <span>Book Your Stay</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
