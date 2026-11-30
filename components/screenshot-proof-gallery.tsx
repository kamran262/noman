"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  proofScreenshots,
  type ProofFrame,
  type ProofScreenshot,
} from "@/lib/proof-screenshots";

interface ScreenshotProofGalleryProps {
  /** Number of screenshots shown initially (default: 3 on home, or pass initialCount={6} on portfolio) */
  initialCount?: number;
  /** How many additional screenshots to reveal when clicking Load More */
  stepCount?: number;
  /** Optional link button to full portfolio route */
  viewAllHref?: string;
  viewAllLabel?: string;
  className?: string;
}

const fallbackFrames: ProofFrame[] = [
  "wide",
  "tall",
  "square",
  "square",
  "tall",
  "cinema",
];

function getFrameAspectClass(
  frame: ProofFrame | undefined,
  index: number,
): string {
  const resolvedFrame = frame ?? fallbackFrames[index % fallbackFrames.length];

  switch (resolvedFrame) {
    case "wide":
      return "aspect-[16/10]";
    case "tall":
      return "aspect-[4/5]";
    case "cinema":
      return "aspect-[16/9]";
    case "square":
    default:
      return "aspect-square";
  }
}

export function ScreenshotProofGallery({
  initialCount = 3,
  stepCount = 3,
  viewAllHref,
  viewAllLabel = "See All Proofs",
  className,
}: ScreenshotProofGalleryProps) {
  const [visibleCount, setVisibleCount] = useState<number>(initialCount);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const displayedItems = proofScreenshots.slice(0, visibleCount);
  const hasMore = visibleCount < proofScreenshots.length;
  const remainingCount = Math.max(0, proofScreenshots.length - visibleCount);

  const activeItem: ProofScreenshot | null =
    selectedIndex !== null ? (displayedItems[selectedIndex] ?? null) : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + displayedItems.length) % displayedItems.length;
    });
  }, [displayedItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % displayedItems.length;
    });
  }, [displayedItems.length]);

  const handleLoadMore = () => {
    setVisibleCount((prev) =>
      Math.min(prev + stepCount, proofScreenshots.length),
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      className={cn("relative overflow-hidden py-20 md:py-28", className)}
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-16 -z-10 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl border-b border-border/70 pb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
            <Sparkles className="size-3.5" />
            <span>Verified Campaign &amp; Admission Proofs</span>
          </div>

          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Real Screenshots From{" "}
            <span className="bg-gradient-to-r from-amber-200 via-gold to-amber-500 bg-clip-text text-transparent">
              Live Quran Academies
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            Click any screenshot to inspect real Meta Ads dashboards, daily
            WhatsApp parent inquiries, and confirmed student enrollments.
          </p>
        </div>

        {/* Varied-Dimension Editorial Screenshot Gallery */}
        <motion.div
          layout
          className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence mode="popLayout">
            {displayedItems.map((item, idx) => (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: (idx % stepCount) * 0.05 }}
                onClick={() => setSelectedIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIndex(idx);
                  }
                }}
                aria-label={`Open full screenshot: ${item.title}`}
                className={cn(
                  "group relative break-inside-avoid cursor-pointer overflow-hidden rounded-xl border border-gold/25 bg-zinc-950 transition-all duration-500 hover:border-gold/75 hover:shadow-[0_14px_45px_-12px_rgba(245,158,11,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                  getFrameAspectClass(item.frame, idx),
                )}
              >
                {/* Screenshot Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Top Corner Index & Expand Button */}
                <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
                  <span className="rounded-md border border-gold/35 bg-black/80 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-gold backdrop-blur-md">
                    0{idx + 1} · {item.category}
                  </span>

                  <span className="flex size-8 items-center justify-center rounded-full border border-gold/40 bg-black/80 text-gold backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-black">
                    <Expand className="size-3.5" />
                  </span>
                </div>

                {/* Caption Overlay */}
                <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black via-black/85 to-transparent p-4 pt-14 text-left transition-opacity duration-300">
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-amber-300">
                    <span className="inline-flex items-center gap-1 rounded-md border border-gold/30 bg-black/75 px-2 py-0.5 text-gold">
                      <CheckCircle2 className="size-3" />
                      {item.metric}
                    </span>
                    <span className="text-zinc-300">
                      {item.academyLocation}
                      {item.date ? ` · ${item.date}` : ""}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold leading-snug text-white transition-colors group-hover:text-gold md:text-base">
                    {item.title}
                  </h3>
                </figcaption>

                {/* Subtle Gold Inner Rim */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-gold/0 transition-all duration-300 group-hover:ring-gold/45"
                  aria-hidden="true"
                />
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Centered Load More & Optional Full Archive CTA */}
        {(hasMore || viewAllHref) && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {hasMore && (
              <button
                type="button"
                onClick={handleLoadMore}
                className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_0_28px_-5px_rgba(255,215,0,0.55)] transition-all duration-300 hover:scale-[1.02] hover:bg-amber-300"
              >
                <Plus className="size-4" />
                <span>Load More Screenshots ({remainingCount} more)</span>
              </button>
            )}

            {viewAllHref && (
              <Link
                href={viewAllHref}
                className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-7 py-3.5 text-sm font-bold text-gold transition-all duration-300 hover:bg-gold hover:text-primary-foreground hover:shadow-[0_0_30px_-5px_rgba(255,215,0,0.6)]"
              >
                <span>{viewAllLabel}</span>
                <ArrowUpRight className="size-4" />
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            key="proof-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-gold/40 bg-[#0d0d0f] shadow-[0_0_60px_rgba(245,158,11,0.25)]"
            >
              {/* Top Modal Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-0.5 text-xs font-semibold text-gold">
                    {activeItem.category}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {selectedIndex + 1} of {displayedItems.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close screenshot preview"
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Full Screenshot Viewer */}
              <div className="relative flex min-h-[50vh] flex-1 items-center justify-center overflow-auto bg-black p-3 md:p-6">
                <div className="relative h-[55vh] w-full md:h-[64vh]">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.title}
                    fill
                    priority
                    sizes="90vw"
                    className="object-contain"
                  />
                </div>

                {/* Previous / Next Navigation Arrows */}
                {displayedItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-black/80 text-gold backdrop-blur-md transition-all hover:bg-gold hover:text-black md:left-5 md:size-11"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-black/80 text-gold backdrop-blur-md transition-all hover:bg-gold hover:text-black md:right-5 md:size-11"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom Caption Bar */}
              <div className="flex flex-col justify-between gap-3 border-t border-border bg-card/70 px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-base font-bold text-white md:text-lg">
                    {activeItem.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {activeItem.description}
                  </p>
                </div>

                <div className="shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1.5 text-xs font-bold text-gold">
                    <CheckCircle2 className="size-3.5" />
                    {activeItem.metric}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
