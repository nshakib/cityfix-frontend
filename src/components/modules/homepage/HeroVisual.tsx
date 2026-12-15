"use client";

import { CircleCheck, MapPin } from "lucide-react";
import { type PointerEvent, useRef } from "react";

import HeroStreetScene from "@/components/modules/homepage/HeroStreetScene";

/**
 * Hero artwork with a subtle 3D treatment: the card tilts toward the cursor
 * on precise pointers, and two report chips float above the scene at real
 * translateZ depth. Movement is disabled for coarse pointers and for users
 * who prefer reduced motion (handled in globals.css for the CSS loops).
 */
export default function HeroVisual() {
  const tiltRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = tiltRef.current;

    if (!element) return;
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce), (hover: none), (pointer: coarse)",
      ).matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.transform = `rotateX(${(-relativeY * 5).toFixed(2)}deg) rotateY(${(relativeX * 7).toFixed(2)}deg)`;
  };

  const resetTilt = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform = "";
    }
  };

  return (
    <div
      className="[perspective:1200px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div
        ref={tiltRef}
        className="relative transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d]"
      >
        <figure className="mx-auto w-full max-w-[640px] overflow-hidden rounded-panel border border-hairline bg-[#eef1f3] lg:mx-0 lg:max-w-none">
          <div className="aspect-16/9 w-full overflow-hidden">
            <HeroStreetScene />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-hairline bg-white px-4 py-4 sm:px-6">
            <span className="flex items-center gap-2 text-sm leading-5 text-body">
              <MapPin
                className="size-4 shrink-0 text-brand-teal-strong"
                aria-hidden="true"
              />
              Direct routing to municipal public works departments
            </span>
            <span className="text-xs leading-4 font-medium tracking-[0.2px] text-brand-teal-strong">
              Public Portal
            </span>
          </figcaption>
        </figure>

        <div
          aria-hidden="true"
          className="hero-chip-float absolute top-3 left-3 z-10 flex items-center gap-2.5 rounded-xl border border-hairline bg-white/95 py-2 pr-3 pl-2 shadow-[0_12px_28px_-10px_rgba(18,59,87,0.35)] backdrop-blur-sm sm:top-4 sm:left-4"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#fef3c7] text-[#904d00]">
            <MapPin className="size-4" />
          </span>
          <span className="flex flex-col">
            <span className="text-xs leading-4 font-semibold text-ink">
              Pothole reported
            </span>
            <span className="flex items-center gap-1 text-[11px] leading-4 text-body">
              <span className="size-1.5 shrink-0 rounded-full bg-[#904d00]" />
              Oakridge Ave &amp; 4th St · In Progress
            </span>
          </span>
        </div>

        <div
          aria-hidden="true"
          className="hero-chip-float-delayed absolute top-3 right-3 z-10 hidden items-center gap-2.5 rounded-xl border border-hairline bg-white/95 py-2 pr-3 pl-2 shadow-[0_12px_28px_-10px_rgba(18,59,87,0.35)] backdrop-blur-sm sm:flex sm:top-4 sm:right-4"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#dcfce7] text-[#177245]">
            <CircleCheck className="size-4" />
          </span>
          <span className="flex flex-col">
            <span className="text-xs leading-4 font-semibold text-ink">
              Storm drain cleared
            </span>
            <span className="flex items-center gap-1 text-[11px] leading-4 text-body">
              <span className="size-1.5 shrink-0 rounded-full bg-[#006e2d]" />
              Cedar Ln &amp; River Rd · Resolved
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
