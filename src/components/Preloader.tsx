"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      document.body.style.overflow = "";
    }, 1850);

    const removeTimer = window.setTimeout(() => {
      setDone(true);
    }, 2800);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden={exiting}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    >
      {/* Top & Bottom Split Curtain Panels for Masked-Out Exit */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#141312]"
        style={{
          transform: exiting ? "translate3d(0, -100%, 0)" : "translate3d(0, 0, 0)",
          transition: "transform 920ms cubic-bezier(0.76, 0, 0.24, 1)",
          willChange: "transform",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#141312]"
        style={{
          transform: exiting ? "translate3d(0, 100%, 0)" : "translate3d(0, 0, 0)",
          transition: "transform 920ms cubic-bezier(0.76, 0, 0.24, 1)",
          willChange: "transform",
        }}
      />

      {/* Masked-Out Fancy Editorial Name */}
      <div
        className="relative z-10 flex flex-col items-center px-6 text-center select-none"
        style={{
          opacity: exiting ? 0 : 1,
          transform: exiting ? "scale(0.96)" : "scale(1)",
          transition:
            "opacity 420ms ease-out, transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Line 1: Fancy Masked-Out Display Name */}
        <div className="overflow-hidden py-1">
          <h1 className="animate-masked-word-1 font-serif text-[52px] leading-[1.02] font-normal tracking-[-0.02em] sm:text-[74px] md:text-[88px]">
            <span className="text-foil-sweep">City </span>
            <span className="text-foil-sweep italic">Living</span>
          </h1>
        </div>

        {/* Line 2: Masked-Out Tracked Subtitle */}
        <div className="mt-2 overflow-hidden py-0.5">
          <p className="animate-masked-word-2 text-[11px] font-medium tracking-[0.52em] text-[#C8BFB3] uppercase sm:text-[12px]">
            Trelleborg
          </p>
        </div>
      </div>
    </div>
  );
}
