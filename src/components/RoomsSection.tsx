"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { HOTEL_ROOMS, RoomItem } from "@/data/hotel";
import { ImageReveal, Reveal } from "@/components/Motion";

interface RoomsSectionProps {
  onSelectRoom: (room: RoomItem) => void;
}

export function RoomsSection({ onSelectRoom }: RoomsSectionProps) {
  const [startIndex, setStartIndex] = useState(0);

  const visibleRooms = [
    HOTEL_ROOMS[startIndex % HOTEL_ROOMS.length],
    HOTEL_ROOMS[(startIndex + 1) % HOTEL_ROOMS.length],
  ];

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + HOTEL_ROOMS.length) % HOTEL_ROOMS.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % HOTEL_ROOMS.length);
  };

  return (
    <section id="rooms" className="bg-[#F6F4F0] pt-6 pb-20 md:pt-10 md:pb-28">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-4">
          <Reveal delay={60} direction="up">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5F5B55] uppercase">
              Our Rooms
            </p>
          </Reveal>

          <Reveal delay={160} direction="up">
            <h2 className="mt-4 text-[34px] leading-[1.12] font-normal tracking-[-0.025em] text-[#1A1918] sm:text-[40px]">
              Designed for
              <br />
              Every Kind of Stay.
            </h2>
          </Reveal>

          <Reveal delay={260} direction="up">
            <p className="mt-5 max-w-[340px] text-[14.5px] leading-[1.65] text-[#5F5B55]">
              From short visits to longer stays, discover rooms that combine
              comfort, style, and functionality.
            </p>
          </Reveal>

          {/* Subtle Carousel Controls */}
          <Reveal delay={340} direction="up">
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous room"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1A1918]/20 text-[#1A1918] transition-all duration-200 hover:scale-105 hover:bg-[#1A1918] hover:text-[#F6F4F0]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next room"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1A1918]/20 text-[#1A1918] transition-all duration-200 hover:scale-105 hover:bg-[#1A1918] hover:text-[#F6F4F0]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="ml-2 text-[12px] font-medium tracking-[0.08em] text-[#5F5B55]">
                0{(startIndex % HOTEL_ROOMS.length) + 1} / 0{HOTEL_ROOMS.length}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right Column: Two Chamfered Room Cards with Image Reveal */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
          {visibleRooms.map((room, idx) => (
            <div
              key={`${room.id}-${startIndex}`}
              onClick={() => onSelectRoom(room)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectRoom(room);
                }
              }}
              className="clip-chamfer-card group relative aspect-[1.22/1] w-full cursor-pointer overflow-hidden bg-[#1A1918] shadow-[0_20px_40px_-24px_rgba(26,25,24,0.35)]"
            >
              <ImageReveal
                src={room.image}
                alt={room.name}
                delay={idx * 140}
                direction="up"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />

              {/* Bottom gradient overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20, 19, 18, 0) 35%, rgba(20, 19, 18, 0.84) 100%)",
                }}
              />

              {/* Card Footer */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#F6F4F0]">
                <div className="pr-4">
                  <h3 className="text-[20px] font-medium tracking-[-0.01em] transition-transform duration-300 group-hover:translate-x-0.5">
                    {room.name}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#F6F4F0]/80">
                    {room.tagline}
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F4F0] text-[#1A1918] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
