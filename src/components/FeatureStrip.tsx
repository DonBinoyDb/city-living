"use client";

import { Car, Coffee, MapPin, Wifi } from "lucide-react";
import { Reveal } from "@/components/Motion";

const FEATURES = [
  {
    icon: MapPin,
    title: "Järnvägsgatan 29",
    subtitle: "Rated 8.7 · 8.9 for solo stays",
  },
  {
    icon: Car,
    title: "Free Private Parking",
    subtitle: "On-site parking & bicycle storage",
  },
  {
    icon: Coffee,
    title: "Shared Kitchen & Tea Bar",
    subtitle: "Kettle, fridge & coffee in all rooms",
  },
  {
    icon: Wifi,
    title: "Superb Free WiFi",
    subtitle: "High-speed connection throughout",
  },
];

export function FeatureStrip() {
  return (
    <section className="border-b border-[#E5E1DA] bg-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-[#E5E1DA] px-6 sm:grid-cols-2 sm:divide-y-0 md:px-10 lg:grid-cols-4 lg:divide-x">
        {FEATURES.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Reveal
              key={feature.title}
              delay={index * 90}
              direction="up"
              className="py-6 sm:px-4 lg:py-7 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="group flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F4F0] text-[#1A1918]/80 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#1A1918] group-hover:text-[#F6F4F0]">
                  <Icon className="h-5 w-5 stroke-[1.45]" />
                </div>
                <div>
                  <h2 className="text-[14px] font-medium tracking-[-0.01em] text-[#1A1918]">
                    {feature.title}
                  </h2>
                  <p className="mt-0.5 text-[12px] text-[#6A655E]">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
