"use client";

import { useState } from "react";
import Image from "next/image";
import { partnerAcademies, type PartnerAcademy } from "@/lib/partner-academies";
import { cn } from "@/lib/utils";

function AcademyItem({ academy }: { academy: PartnerAcademy }) {
  const [imgError, setImgError] = useState(false);

  const initials = academy.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex shrink-0 items-center gap-3 px-2 py-1 text-zinc-300 transition-colors duration-300 hover:text-[#FACC15]">
      {academy.logo && !imgError ? (
        <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg  bg-[#111113]">
          <Image
            src={academy.logo}
            alt={`${academy.name} logo`}
            fill
            sizes="32px"
            onError={() => setImgError(true)}
            className="object-contain p-1"
          />
        </div>
      ) : (
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#FACC15]/25 bg-[#111113] font-serif text-xs font-bold text-[#FACC15]">
          {initials}
        </div>
      )}

      <span className="whitespace-nowrap text-sm font-medium tracking-wide">
        {academy.name}
      </span>
    </div>
  );
}

export function AcademiesMarquee({ className }: { className?: string }) {
  const loopedAcademies = [...partnerAcademies, ...partnerAcademies];

  return (
    <section
      aria-label="Quran academies we work with"
      className={cn(
        "relative w-full border-t  border-border/80 bg-[#121214] py-10",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="group/marquee relative overflow-hidden">
          {/* Left & Right Edge Fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-[#121214] to-transparent sm:w-24"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-[#121214] to-transparent sm:w-24"
            aria-hidden="true"
          />

          <div className="animate-academy-marquee items-center gap-8">
            {loopedAcademies.map((academy, index) => (
              <div
                key={`${academy.id}-${index}`}
                className="flex items-center gap-8"
              >
                <AcademyItem academy={academy} />
                <span className="h-4 w-px bg-[#FACC15]/20" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
