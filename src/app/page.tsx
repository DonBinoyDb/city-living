"use client";

import { useState } from "react";
import { ScrollProgressBar } from "@/components/Motion";
import { Preloader } from "@/components/Preloader";
import { SvgClipPaths } from "@/components/SvgClipPaths";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeatureStrip } from "@/components/FeatureStrip";
import { StaySection } from "@/components/StaySection";
import { RoomsSection } from "@/components/RoomsSection";
import { ExploreAndGallerySection } from "@/components/ExploreAndGallerySection";
import { Footer } from "@/components/Footer";
import { BookingModal, RoomModal, TourModal } from "@/components/Modals";
import { RoomItem } from "@/data/hotel";

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingRoomId, setBookingRoomId] = useState<string | undefined>(
    undefined
  );
  const [tourOpen, setTourOpen] = useState(false);
  const [activeRoom, setActiveRoom] = useState<RoomItem | null>(null);

  const openBooking = (roomId?: string) => {
    setBookingRoomId(roomId);
    setActiveRoom(null);
    setBookingOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#F6F4F0] text-[#1A1918]">
      <Preloader />
      <ScrollProgressBar />
      <SvgClipPaths />

      <Navbar onBookClick={() => openBooking()} />

      <main>
        <HeroSection
          onBookClick={() => openBooking()}
          onTourClick={() => setTourOpen(true)}
        />

        <FeatureStrip />

        <StaySection />

        <RoomsSection onSelectRoom={(room) => setActiveRoom(room)} />

        <ExploreAndGallerySection
          onBookClick={() => openBooking()}
          onTourClick={() => setTourOpen(true)}
        />
      </main>

      <Footer
        onBookClick={() => openBooking()}
        onTourClick={() => setTourOpen(true)}
      />

      <BookingModal
        key={bookingRoomId ?? "default"}
        isOpen={bookingOpen}
        initialRoomId={bookingRoomId}
        onClose={() => setBookingOpen(false)}
      />

      <TourModal isOpen={tourOpen} onClose={() => setTourOpen(false)} />

      <RoomModal
        room={activeRoom}
        onClose={() => setActiveRoom(null)}
        onBookRoom={(roomId) => openBooking(roomId)}
      />
    </div>
  );
}
