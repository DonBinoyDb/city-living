"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Maximize2,
  Users,
  X,
} from "lucide-react";
import { HOTEL_ROOMS, RoomItem, TOUR_SLIDES } from "@/data/hotel";

interface BookingModalProps {
  isOpen: boolean;
  initialRoomId?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialRoomId,
  onClose,
}: BookingModalProps) {
  const [selectedRoomId, setSelectedRoomId] = useState(
    initialRoomId || HOTEL_ROOMS[0].id
  );
  const [checkIn, setCheckIn] = useState("2026-12-05");
  const [checkOut, setCheckOut] = useState("2026-12-08");
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const selectedRoom =
    HOTEL_ROOMS.find((r) => r.id === selectedRoomId) || HOTEL_ROOMS[0];

  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffDays = Math.max(
    1,
    Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) || 1
  );
  const totalSek = diffDays * selectedRoom.pricePerNight;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Book Your Stay"
    >
      <div className="relative max-h-[92vh] w-full max-w-[580px] overflow-y-auto rounded-3xl bg-[#F6F4F0] p-6 text-[#1A1918] shadow-2xl md:p-8">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close booking modal"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1A1918]/15 text-[#1A1918] transition-colors hover:bg-[#1A1918] hover:text-[#F6F4F0]"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1A1918] text-[#F6F4F0]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-[#5F5B55] uppercase">
              Reservation Request Received
            </p>
            <h3 className="mt-2 text-[28px] font-normal tracking-[-0.02em]">
              We look forward to welcoming you
            </h3>
            <p className="mx-auto mt-3 max-w-[420px] text-[14px] leading-relaxed text-[#5F5B55]">
              Thank you{guestName ? `, ${guestName}` : ""}. Your request for{" "}
              <span className="font-medium text-[#1A1918]">
                {selectedRoom.name}
              </span>{" "}
              ({diffDays} {diffDays === 1 ? "night" : "nights"} ·{" "}
              {totalSek.toLocaleString("en-SE")} SEK) has been registered.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 inline-flex cursor-pointer items-center rounded-full bg-[#1A1918] px-7 py-3 text-[13.5px] font-medium text-[#F6F4F0] hover:bg-[#2F2D2A]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#5F5B55] uppercase">
              City Living Trelleborg
            </p>
            <h3 className="mt-2 text-[28px] font-normal tracking-[-0.02em]">
              Book Your Stay
            </h3>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block text-[12px] font-medium text-[#5F5B55]">
                  Select Room
                </label>
                <select
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#1A1918]/15 bg-white px-4 py-3 text-[14px] text-[#1A1918] outline-none focus:border-[#1A1918]"
                >
                  {HOTEL_ROOMS.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.name} — {room.pricePerNight.toLocaleString("en-SE")} SEK / night
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#5F5B55]">
                    <Calendar className="h-3.5 w-3.5" /> Check-in
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                    className="mt-1.5 w-full rounded-xl border border-[#1A1918]/15 bg-white px-4 py-2.5 text-[14px] outline-none focus:border-[#1A1918]"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#5F5B55]">
                    <Calendar className="h-3.5 w-3.5" /> Check-out
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                    className="mt-1.5 w-full rounded-xl border border-[#1A1918]/15 bg-white px-4 py-2.5 text-[14px] outline-none focus:border-[#1A1918]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#5F5B55]">
                    <Users className="h-3.5 w-3.5" /> Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[#1A1918]/15 bg-white px-4 py-2.5 text-[14px] outline-none focus:border-[#1A1918]"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[12px] font-medium text-[#5F5B55]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Anna Lindqvist"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    required
                    className="mt-1.5 w-full rounded-xl border border-[#1A1918]/15 bg-white px-4 py-2.5 text-[14px] outline-none focus:border-[#1A1918]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#5F5B55]">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="anna@example.com"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  required
                  className="mt-1.5 w-full rounded-xl border border-[#1A1918]/15 bg-white px-4 py-2.5 text-[14px] outline-none focus:border-[#1A1918]"
                />
              </div>

              {/* Price Summary */}
              <div className="flex items-center justify-between rounded-2xl border border-[#E5E1DA] bg-white px-5 py-4">
                <div>
                  <p className="text-[13px] font-medium text-[#1A1918]">
                    {selectedRoom.name} · {diffDays}{" "}
                    {diffDays === 1 ? "night" : "nights"}
                  </p>
                  <p className="text-[12px] text-[#5F5B55]">
                    Includes Wi-Fi, coffee &amp; tea bar
                  </p>
                </div>
                <p className="text-[18px] font-semibold text-[#1A1918]">
                  {totalSek.toLocaleString("en-SE")} SEK
                </p>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#1A1918] py-3.5 text-[14px] font-medium text-[#F6F4F0] transition-colors hover:bg-[#2F2D2A]"
              >
                Confirm Reservation Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TourModal({ isOpen, onClose }: TourModalProps) {
  const [index, setIndex] = useState(0);

  if (!isOpen) return null;

  const current = TOUR_SLIDES[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Virtual Property Tour"
    >
      <div className="relative w-full max-w-[960px] overflow-hidden rounded-3xl bg-[#141312] text-[#F6F4F0] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tour"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#141312]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/10] w-full bg-black">
          <img
            src={current.image}
            alt={current.title}
            className="h-full w-full object-contain"
          />

          <button
            type="button"
            onClick={() =>
              setIndex((prev) => (prev - 1 + TOUR_SLIDES.length) % TOUR_SLIDES.length)
            }
            aria-label="Previous slide"
            className="absolute top-1/2 left-4 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#141312]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % TOUR_SLIDES.length)}
            aria-label="Next slide"
            className="absolute top-1/2 right-4 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#141312]"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-white/55 uppercase">
              Property Tour · {index + 1} / {TOUR_SLIDES.length}
            </p>
            <h3 className="mt-1 text-[20px] font-medium">{current.title}</h3>
            <p className="text-[13.5px] text-white/75">{current.subtitle}</p>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {TOUR_SLIDES.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-11 w-14 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                  i === index
                    ? "border-white opacity-100"
                    : "border-transparent opacity-45 hover:opacity-80"
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface RoomModalProps {
  room: RoomItem | null;
  onClose: () => void;
  onBookRoom: (roomId: string) => void;
}

export function RoomModal({ room, onClose, onBookRoom }: RoomModalProps) {
  const [photoIdx, setPhotoIdx] = useState(0);

  if (!room) return null;

  const activePhoto = room.gallery[photoIdx % room.gallery.length] || room.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={room.name}
    >
      <div className="relative max-h-[92vh] w-full max-w-[780px] overflow-y-auto rounded-3xl bg-[#F6F4F0] text-[#1A1918] shadow-2xl">
        <button
          type="button"
          onClick={() => {
            setPhotoIdx(0);
            onClose();
          }}
          aria-label="Close room details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1A1918] shadow-md transition-colors hover:bg-[#1A1918] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[16/9] w-full bg-[#E5E1DA]">
          <img
            src={activePhoto}
            alt={room.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex gap-2">
            {room.gallery.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setPhotoIdx(i)}
                className={`h-12 w-16 cursor-pointer overflow-hidden rounded-lg border-2 shadow-sm transition-all ${
                  i === photoIdx % room.gallery.length
                    ? "border-white scale-105"
                    : "border-white/40 opacity-75 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#5F5B55] uppercase">
                City Living Room
              </p>
              <h3 className="mt-1 text-[30px] font-normal tracking-[-0.02em]">
                {room.name}
              </h3>
            </div>
            <div className="text-right">
              <p className="text-[22px] font-semibold">
                {room.pricePerNight.toLocaleString("en-SE")} SEK
              </p>
              <p className="text-[12px] text-[#5F5B55]">per night</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 border-y border-[#E5E1DA] py-3 text-[13px] text-[#5F5B55]">
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5" /> {room.size}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" /> {room.guests}
            </span>
            <span>· {room.bed}</span>
          </div>

          <p className="mt-4 text-[14.5px] leading-[1.65] text-[#5F5B55]">
            {room.description}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {room.amenities.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-[#E5E1DA] bg-white px-3 py-2 text-[12.5px] text-[#1A1918]"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="mt-7 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setPhotoIdx(0);
                onBookRoom(room.id);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1A1918] px-7 py-3 text-[13.5px] font-medium text-[#F6F4F0] transition-colors hover:bg-[#2F2D2A]"
            >
              <span>Book {room.name}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

