"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageSquare,
  Phone,
  ShieldCheck,
  Video,
  X,
} from "lucide-react";
import {
  EVIDENCE_SLIDES,
  EvidenceCategory,
  EvidenceSlide,
} from "@/lib/site-data";

export interface EvidenceCarouselSectionProps {
  slides?: readonly EvidenceSlide[];
  caseStudiesHref?: string;
}

type ProofKind = "whatsapp" | "ads";

interface ZoomState {
  readonly kind: ProofKind;
  readonly label: string;
  readonly caption: string;
  readonly slide: EvidenceSlide;
}

interface FilterOption {
  readonly key: EvidenceCategory;
  readonly label: string;
}

const FILTER_OPTIONS: readonly FilterOption[] = [
  { key: "all", label: "All" },
  { key: "leads", label: "Leads" },
  { key: "whatsapp", label: "WhatsApp Chat" },
];

export function EvidenceCarouselSection({
  slides = EVIDENCE_SLIDES,
  caseStudiesHref = "#case-studies",
}: EvidenceCarouselSectionProps): React.JSX.Element | null {
  const [filter, setFilter] = useState<EvidenceCategory>("all");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [zoomState, setZoomState] = useState<ZoomState | null>(null);

  const filteredSlides = useMemo<readonly EvidenceSlide[]>(() => {
    if (filter === "all") return slides;
    return slides.filter((slide) => slide.category === filter);
  }, [slides, filter]);

  const safeIndex =
    filteredSlides?.length === 0 ? 0 : activeIndex % filteredSlides.length;
  const currentSlide = filteredSlides[safeIndex];

  const handleFilterSelect = (nextFilter: EvidenceCategory): void => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  const handlePrev = (): void => {
    if (filteredSlides.length <= 1) return;
    setActiveIndex((prev) =>
      prev === 0 ? filteredSlides?.length - 1 : prev - 1,
    );
  };

  const handleNext = (): void => {
    if (filteredSlides?.length <= 1) return;
    setActiveIndex((prev) =>
      prev === filteredSlides.length - 1 ? 0 : prev + 1,
    );
  };

  useEffect(() => {
    if (!zoomState) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setZoomState(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomState]);

  if (!currentSlide) return null;

  const openZoom = (kind: ProofKind): void => {
    setZoomState(
      kind === "whatsapp"
        ? {
            kind,
            label: `${currentSlide.academy} — WhatsApp Proof`,
            caption: currentSlide.whatsapp.responseStat,
            slide: currentSlide,
          }
        : {
            kind,
            label: `${currentSlide.academy} — Ads Manager`,
            caption: currentSlide.ads.dateRange,
            slide: currentSlide,
          },
    );
  };

  return (
    <section
      aria-labelledby="evidence-carousel-heading"
      className="relative overflow-hidden bg-background bg-grid py-20 text-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold tracking-wider text-gold uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Evidence &amp; Proof
          </div>

          <h2
            id="evidence-carousel-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl"
          >
            REAL-TIME PROOF.{" "}
            <span className="text-gold-gradient">UNRETOUCHED RESULTS.</span>
          </h2>

          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Live campaign evidence directly from Meta Ads Manager and WhatsApp
            Business chat screens.
          </p>

          <div
            role="tablist"
            aria-label="Filter proof by channel"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 p-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterSelect(option.key)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? "bg-gold-gradient text-primary-foreground shadow-[0_0_20px_rgba(255,215,0,0.25)]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mt-10 flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous campaign proof"
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-gold transition hover:border-gold hover:bg-card md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="grid w-full grid-cols-1 gap-6 rounded-2xl border border-border bg-surface/95 p-4 shadow-[0_0_50px_rgba(255,215,0,0.06)] sm:p-6 lg:grid-cols-12">
            {/* Mobile WhatsApp Frame */}
            <div className="flex flex-col justify-between rounded-xl border border-border/80 bg-card/70 p-4 lg:col-span-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                  Mobile WhatsApp Lead Inflow
                </span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-[11px] font-medium text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    Live
                  </span>
                  <button
                    type="button"
                    onClick={() => openZoom("whatsapp")}
                    aria-label="Zoom WhatsApp screenshot"
                    className="cursor-pointer rounded-md border border-border bg-surface p-1.5 text-muted-foreground transition hover:border-gold hover:text-gold"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mx-auto w-full max-w-[320px] rounded-[2rem] border-2 border-zinc-700/80 bg-[#070809] p-3 shadow-2xl">
                <div className="mx-auto mb-2.5 h-4 w-24 rounded-full bg-zinc-900" />
                <div className="flex items-center justify-between rounded-t-xl border-b border-white/10 bg-secondary px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {currentSlide.whatsapp.contactName}
                    </p>
                    <p className="truncate text-[10px] text-muted-foreground">
                      {currentSlide.whatsapp.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Video className="h-3.5 w-3.5" />
                    <Phone className="h-3.5 w-3.5" />
                  </div>
                </div>

                {currentSlide.whatsapp.screenshotSrc ? (
                  <img
                    src={currentSlide.whatsapp.screenshotSrc}
                    alt={`${currentSlide.academy} WhatsApp proof`}
                    className="h-[240px] w-full rounded-b-xl object-cover"
                  />
                ) : (
                  <div className="space-y-2.5 rounded-b-xl bg-[#0d1110] p-3">
                    {currentSlide.whatsapp.messages.map((msg: any) => (
                      <div
                        key={msg.id}
                        className={`flex ${
                          msg.sender === "outbound"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[85%] rounded-xl px-3 py-2 text-[11px] leading-snug ${
                            msg.sender === "outbound"
                              ? "border border-emerald-500/30 bg-emerald-950/90 text-emerald-100"
                              : "border border-white/10 bg-zinc-900 text-zinc-100"
                          }`}
                        >
                          <p>{msg.text}</p>
                          <div className="mt-1 flex items-center justify-end gap-1 text-[9px] text-zinc-400">
                            <span>{msg.time}</span>
                            {msg.readReceipt && (
                              <CheckCheck className="h-3 w-3 text-sky-400" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/70 bg-surface px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-gold">
                  <MessageSquare className="h-3.5 w-3.5" />
                  {currentSlide.whatsapp.responseStat}
                </span>
                <span className="text-muted-foreground">
                  {currentSlide.region}
                </span>
              </div>
            </div>

            {/* Desktop Ads Frame */}
            <div className="flex flex-col justify-between rounded-xl border border-border/80 bg-card/70 p-4 lg:col-span-7">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                      Desktop Meta Ads Manager Dashboard
                    </span>
                    <p className="text-xs text-muted-foreground">
                      {currentSlide.academy} • {currentSlide.badge}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openZoom("ads")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-gold hover:text-gold"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Inspect Proof
                  </button>
                </div>

                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0e12]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-secondary px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                      <span className="ml-2 text-xs font-semibold text-foreground">
                        {currentSlide.ads.title}
                      </span>
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                      {currentSlide.ads.dateRange}
                    </span>
                  </div>

                  {currentSlide.ads.screenshotSrc ? (
                    <img
                      src={currentSlide.ads.screenshotSrc}
                      alt={`${currentSlide.academy} Ads Manager proof`}
                      className="h-[250px] w-full object-cover"
                    />
                  ) : (
                    <div className="p-4">
                      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-border bg-surface p-3.5">
                          <p className="text-[11px] text-muted-foreground">
                            Campaign Scope
                          </p>
                          <p className="mt-1 text-sm font-semibold text-foreground">
                            {currentSlide.summary}
                          </p>
                        </div>
                        <div className="rounded-lg border border-gold/30 bg-surface p-3.5">
                          <p className="text-[11px] text-muted-foreground">
                            {currentSlide.ads.headlineLabel}
                          </p>
                          <p className="mt-1 text-xl font-extrabold text-gold">
                            {currentSlide.ads.headlineStat}
                          </p>
                        </div>
                      </div>

                      <div className="overflow-x-auto rounded-lg border border-white/10">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-secondary/80 text-[11px] text-muted-foreground uppercase">
                            <tr>
                              <th className="px-3 py-2.5">Campaign</th>
                              <th className="px-3 py-2.5">Status</th>
                              <th className="px-3 py-2.5">Results</th>
                              <th className="px-3 py-2.5">Cost / Result</th>
                              <th className="px-3 py-2.5 text-right">
                                Amount Spent
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {currentSlide.ads.rows.map((row: any) => (
                              <tr
                                key={row.campaign}
                                className="bg-background/60"
                              >
                                <td className="px-3 py-2.5 font-medium">
                                  {row.campaign}
                                </td>
                                <td className="px-3 py-2.5">
                                  <span
                                    className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                      row.status === "Active"
                                        ? "bg-success/15 text-success"
                                        : "bg-zinc-800 text-zinc-300"
                                    }`}
                                  >
                                    {row.status}
                                  </span>
                                </td>
                                <td className="px-3 py-2.5 font-semibold">
                                  {row.resultsValue}{" "}
                                  <span className="font-normal text-muted-foreground">
                                    {row.resultsLabel}
                                  </span>
                                </td>
                                <td className="px-3 py-2.5 text-gold">
                                  {row.costPerResult}
                                </td>
                                <td className="px-3 py-2.5 text-right font-medium">
                                  {row.amountSpent}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-gold" />
                  Typed dummy dataset — swap `screenshotSrc` for final PNGs.
                </span>
                <span>
                  Slide {safeIndex + 1} of {filteredSlides.length}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next campaign proof"
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-gold transition hover:border-gold hover:bg-card md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center gap-5">
          <div className="flex items-center gap-2">
            {filteredSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to ${slide.academy}`}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  idx === safeIndex
                    ? "w-7 bg-gold-gradient"
                    : "w-2.5 bg-zinc-700 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>

          <a
            href={caseStudiesHref}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface px-6 py-2.5 text-sm font-semibold text-foreground transition hover:border-gold hover:bg-card"
          >
            See Full Case Studies <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {zoomState && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomState.label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setZoomState(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl border border-gold/40 bg-surface p-5 text-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-gold">
                  {zoomState.label}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {zoomState.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomState(null)}
                aria-label="Close proof preview"
                className="cursor-pointer rounded-lg border border-border bg-card p-2 text-muted-foreground hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {zoomState.kind === "whatsapp" ? (
              <div className="space-y-3 rounded-xl border border-white/10 bg-[#0d1110] p-4">
                {zoomState.slide.whatsapp.messages.map((message: any) => (
                  <div
                    key={message.id}
                    className={`rounded-xl px-4 py-2.5 text-sm ${
                      message.sender === "outbound"
                        ? "ml-auto max-w-md bg-emerald-950/90 text-emerald-100"
                        : "max-w-md bg-zinc-900 text-zinc-100"
                    }`}
                  >
                    <p>{message.text}</p>
                    <span className="mt-1 block text-right text-[11px] text-zinc-400">
                      {message.time}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0d0e12] p-4">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-white/10 text-xs text-muted-foreground uppercase">
                    <tr>
                      <th className="py-2 pr-4">Campaign</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2 pr-4">Results</th>
                      <th className="py-2 pr-4">Cost / Result</th>
                      <th className="py-2 text-right">Amount Spent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {zoomState.slide.ads.rows.map((row: any) => (
                      <tr key={row.campaign}>
                        <td className="py-3 pr-4 font-medium">
                          {row.campaign}
                        </td>
                        <td className="py-3 pr-4 text-success">{row.status}</td>
                        <td className="py-3 pr-4">
                          {row.resultsValue} {row.resultsLabel}
                        </td>
                        <td className="py-3 pr-4 text-gold">
                          {row.costPerResult}
                        </td>
                        <td className="py-3 text-right">{row.amountSpent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
