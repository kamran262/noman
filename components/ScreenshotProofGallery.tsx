"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Maximize2, Search, X } from "lucide-react";
// data/campaign-proof.ts
// types/campaign-proof.ts
export type ObjectiveType = "leads" | "engagement";
export type CampaignStatus = "Active" | "Off";
export type ProofFilter = "all" | ObjectiveType;

export interface CampaignProofItem {
  readonly id: string;
  readonly title: string;
  readonly academy: string;
  readonly region: string;
  readonly dateLabel: string;
  readonly objective: ObjectiveType;
  readonly status: CampaignStatus;
  readonly results: number;
  readonly resultsUnit: "Leads" | "Chats";
  readonly costPerResultPkr: number;
  readonly costPerResultDisplay: string;
  readonly spentDisplay: string;
  readonly imageSrc: string;
  readonly tag?: string;
}
export const CAMPAIGN_PROOFS: readonly CampaignProofItem[] = [
  {
    id: "al-huda-us-cn-mar",
    title: "Al Huda International - US/CN - 15 March",
    academy: "Al Huda International",
    region: "US & Canada",
    dateLabel: "15 Mar",
    objective: "engagement",
    status: "Active",
    results: 496,
    resultsUnit: "Chats",
    costPerResultPkr: 2250,
    costPerResultDisplay: "PKR 2.25K",
    spentDisplay: "PKR 1.12M",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.08.42 PM.jpeg",
  },
  {
    id: "tiaob-uk-jun",
    title: "TIAOB - UK - 1 June (ijaz+Noman) - (57k)",
    academy: "TIAOB",
    region: "UK",
    dateLabel: "1 Jun",
    objective: "leads",
    status: "Active",
    results: 351,
    resultsUnit: "Leads",
    costPerResultPkr: 2900,
    costPerResultDisplay: "PKR 2.90K",
    spentDisplay: "PKR 1.02M",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.08.50 PM.jpeg",
    tag: "New leads",
  },
  {
    id: "online-quran-aus-nz-oct",
    title: "Online Quran - Aus/NZ - 25 Oct",
    academy: "Online Quran",
    region: "Aus / NZ",
    dateLabel: "25 Oct",
    objective: "engagement",
    status: "Active",
    results: 727,
    resultsUnit: "Chats",
    costPerResultPkr: 1900,
    costPerResultDisplay: "PKR 1.90K",
    spentDisplay: "PKR 1.38M",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.08.51 PM.jpeg",
    tag: "High performing",
  },
  {
    id: "al-burhan-uk-jan",
    title: "Al Burhan - UK - 24 Jan",
    academy: "Al Burhan",
    region: "UK",
    dateLabel: "24 Jan",
    objective: "leads",
    status: "Off",
    results: 356,
    resultsUnit: "Leads",
    costPerResultPkr: 2550,
    costPerResultDisplay: "PKR 2.55K",
    spentDisplay: "PKR 908.06K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.08.52 PM (1).jpeg",
  },
  {
    id: "online-quran-aus-dec",
    title: "Online Quran - Aus - 26 Dec",
    academy: "Online Quran",
    region: "Australia",
    dateLabel: "26 Dec",
    objective: "engagement",
    status: "Active",
    results: 474,
    resultsUnit: "Chats",
    costPerResultPkr: 2040,
    costPerResultDisplay: "PKR 2.04K",
    spentDisplay: "PKR 967.75K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.08.52 PM.jpeg",
  },
  {
    id: "tiaob-us-jan",
    title: "TIAOB - US - 22 Jan (Manahail)",
    academy: "TIAOB",
    region: "US",
    dateLabel: "22 Jan",
    objective: "engagement",
    status: "Off",
    results: 345,
    resultsUnit: "Chats",
    costPerResultPkr: 2430,
    costPerResultDisplay: "PKR 2.43K",
    spentDisplay: "PKR 837.57K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.08.55 PM.jpeg",
  },
  {
    id: "quran-club-us-apr",
    title: "Quran Club - US - 21 April (8k)",
    academy: "Quran Club",
    region: "US",
    dateLabel: "21 Apr",
    objective: "engagement",
    status: "Active",
    results: 159,
    resultsUnit: "Chats",
    costPerResultPkr: 3170,
    costPerResultDisplay: "PKR 3.17K",
    spentDisplay: "PKR 503.58K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.08.57 PM.jpeg",
  },
  {
    id: "tiaob-us-jun",
    title: "TIAOB - US - 20 June - Shakir P",
    academy: "TIAOB",
    region: "US",
    dateLabel: "20 Jun",
    objective: "engagement",
    status: "Active",
    results: 155,
    resultsUnit: "Chats",
    costPerResultPkr: 3590,
    costPerResultDisplay: "PKR 3.59K",
    spentDisplay: "PKR 557.14K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.00 PM.jpeg",
  },
  {
    id: "quranio-uk-sep",
    title: "Quranio - UK - 28 Sept - (48.5k)",
    academy: "Quranio",
    region: "UK",
    dateLabel: "28 Sep",
    objective: "leads",
    status: "Active",
    results: 123,
    resultsUnit: "Leads",
    costPerResultPkr: 4190,
    costPerResultDisplay: "PKR 4.19K",
    spentDisplay: "PKR 515.32K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.01 PM.jpeg",
    tag: "New leads",
  },
  {
    id: "leads-created-unlabeled",
    title: "Leads created (Form Campaign)",
    academy: "Partner Academy",
    region: "Global",
    dateLabel: "Archived",
    objective: "leads",
    status: "Off",
    results: 399,
    resultsUnit: "Leads",
    costPerResultPkr: 1980,
    costPerResultDisplay: "PKR 1.98K",
    spentDisplay: "PKR 788.93K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.02 PM (1).jpeg",
  },
  {
    id: "online-quran-cn-sep",
    title: "Online Quran - CN - 7 sept",
    academy: "Online Quran",
    region: "Canada",
    dateLabel: "7 Sep",
    objective: "engagement",
    status: "Active",
    results: 249,
    resultsUnit: "Chats",
    costPerResultPkr: 2120,
    costPerResultDisplay: "PKR 2.12K",
    spentDisplay: "PKR 527.41K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.02 PM.jpeg",
    tag: "High performing",
  },
  {
    id: "leads-uk-germany",
    title: "Leads from UK + Germany",
    academy: "Partner Academy",
    region: "UK & Germany",
    dateLabel: "Archived",
    objective: "leads",
    status: "Off",
    results: 281,
    resultsUnit: "Leads",
    costPerResultPkr: 2080,
    costPerResultDisplay: "PKR 2.08K",
    spentDisplay: "PKR 583.88K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.03 PM.jpeg",
  },
  {
    id: "hidaya-us-may",
    title: "Hidaya Online Quran - US - 22 May",
    academy: "Hidaya Online Quran",
    region: "US",
    dateLabel: "22 May",
    objective: "engagement",
    status: "Off",
    results: 214,
    resultsUnit: "Chats",
    costPerResultPkr: 2830,
    costPerResultDisplay: "PKR 2.83K",
    spentDisplay: "PKR 605.42K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.05 PM (1).jpeg",
  },
  {
    id: "al-quran-uk-jul",
    title: "Al Quran - UK - 6 July - (12.6k)",
    academy: "Al Quran",
    region: "UK",
    dateLabel: "6 Jul",
    objective: "leads",
    status: "Off",
    results: 126,
    resultsUnit: "Leads",
    costPerResultPkr: 4360,
    costPerResultDisplay: "PKR 4.36K",
    spentDisplay: "PKR 549.82K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.05 PM.jpeg",
    tag: "New leads",
  },
  {
    id: "quranify-us-cn-jul",
    title: "Quranify - US/CN - 15 July",
    academy: "Quranify",
    region: "US & Canada",
    dateLabel: "15 Jul",
    objective: "engagement",
    status: "Off",
    results: 135,
    resultsUnit: "Chats",
    costPerResultPkr: 3030,
    costPerResultDisplay: "PKR 3.03K",
    spentDisplay: "PKR 409.51K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.07 PM (1).jpeg",
  },
  {
    id: "al-mustafa-uk-oct",
    title: "Al Mustafa - UK - 15 Oct",
    academy: "Al Mustafa",
    region: "UK",
    dateLabel: "15 Oct",
    objective: "leads",
    status: "Off",
    results: 787,
    resultsUnit: "Leads",
    costPerResultPkr: 932.14,
    costPerResultDisplay: "PKR 932.14",
    spentDisplay: "PKR 733.60K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.07 PM.jpeg",
  },
  {
    id: "hidaya-uk-may",
    title: "Hidaya Online Quran - UK - 22 May",
    academy: "Hidaya Online Quran",
    region: "UK",
    dateLabel: "22 May",
    objective: "leads",
    status: "Off",
    results: 109,
    resultsUnit: "Leads",
    costPerResultPkr: 4280,
    costPerResultDisplay: "PKR 4.28K",
    spentDisplay: "PKR 467.06K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.08 PM (1).jpeg",
    tag: "New leads",
  },
  {
    id: "al-burhan-uk-jun",
    title: "Al Burhan - UK - 25 June (34.5k)",
    academy: "Al Burhan",
    region: "UK",
    dateLabel: "25 Jun",
    objective: "leads",
    status: "Off",
    results: 174,
    resultsUnit: "Leads",
    costPerResultPkr: 3070,
    costPerResultDisplay: "PKR 3.07K",
    spentDisplay: "PKR 534.72K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.08 PM.jpeg",
  },
  {
    id: "quran-for-kids-uk-dec",
    title: "Quran for Kids - UK - 22 Dec",
    academy: "Quran for Kids",
    region: "UK",
    dateLabel: "22 Dec",
    objective: "leads",
    status: "Off",
    results: 219,
    resultsUnit: "Leads",
    costPerResultPkr: 2470,
    costPerResultDisplay: "PKR 2.47K",
    spentDisplay: "PKR 541.16K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.09 PM (1).jpeg",
  },
  {
    id: "equran-uk-nov",
    title: "EQuran - UK - 13 Nov",
    academy: "EQuran",
    region: "UK",
    dateLabel: "13 Nov",
    objective: "leads",
    status: "Off",
    results: 257,
    resultsUnit: "Leads",
    costPerResultPkr: 1580,
    costPerResultDisplay: "PKR 1.58K",
    spentDisplay: "PKR 404.88K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.10 PM.jpeg",
  },
  {
    id: "tiaob-uk-oct",
    title: "TIAOB - UK - 4 oct",
    academy: "TIAOB",
    region: "UK",
    dateLabel: "4 Oct",
    objective: "leads",
    status: "Off",
    results: 561,
    resultsUnit: "Leads",
    costPerResultPkr: 971.05,
    costPerResultDisplay: "PKR 971.05",
    spentDisplay: "PKR 544.76K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.11 PM.jpeg",
  },
  {
    id: "quran-uk-jan",
    title: "Quran - UK - 14 Jan",
    academy: "Quran Academy",
    region: "UK",
    dateLabel: "14 Jan",
    objective: "leads",
    status: "Off",
    results: 129,
    resultsUnit: "Leads",
    costPerResultPkr: 3390,
    costPerResultDisplay: "PKR 3.39K",
    spentDisplay: "PKR 437.44K",
    imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.12 PM.jpeg",
    tag: "New leads",
  },
] as const;
interface ScreenshotProofGalleryProps {
  items?: readonly CampaignProofItem[];
}

const FILTERS: readonly { key: ProofFilter; label: string }[] = [
  { key: "all", label: "All Screenshots" },
  { key: "leads", label: "Form Leads" },
  { key: "engagement", label: "WhatsApp Chats" },
];

export function ScreenshotProofGallery({
  items = CAMPAIGN_PROOFS,
}: ScreenshotProofGalleryProps): React.JSX.Element {
  const [filter, setFilter] = useState<ProofFilter>("all");
  const [query, setQuery] = useState<string>("");
  const [selected, setSelected] = useState<CampaignProofItem | null>(null);

  const visibleItems = useMemo<readonly CampaignProofItem[]>(() => {
    const term = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesFilter = filter === "all" || item.objective === filter;
      const matchesQuery =
        !term ||
        item.title.toLowerCase().includes(term) ||
        item.region.toLowerCase().includes(term);
      return matchesFilter && matchesQuery;
    });
  }, [items, filter, query]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section className="relative overflow-hidden bg-background bg-grid py-20 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold tracking-wider text-gold uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Option A • Visual Screenshot Vault
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            AD MANAGER{" "}
            <span className="text-gold-gradient">SCREENSHOT PROOF.</span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            All {items.length} unique campaign captures framed for instant
            verification—click any card to inspect full-resolution proof.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <div className="inline-flex rounded-full border border-border bg-surface p-1">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    filter === f.key
                      ? "bg-gold-gradient text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <label className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search academy or region..."
                className="w-full rounded-full border border-border bg-surface py-1.5 pr-4 pl-9 text-xs text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelected(item)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-[0_0_35px_rgba(255,215,0,0.08)]"
            >
              <div className="flex items-center justify-between border-b border-border/70 bg-card px-4 py-2.5 text-xs">
                <span className="truncate font-semibold text-foreground">
                  {item.academy} • {item.region}
                </span>
                <span className="inline-flex items-center gap-1 text-gold">
                  <Maximize2 className="h-3.5 w-3.5" />
                  Zoom
                </span>
              </div>

              <div className="relative bg-white p-2">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  loading="lazy"
                  className="h-44 w-full rounded-lg object-contain"
                />
              </div>

              <div className="flex items-center justify-between px-4 py-3 text-xs">
                <div>
                  <p className="font-bold text-foreground">
                    {item.results} {item.resultsUnit}
                  </p>
                  <p className="text-muted-foreground">
                    CPL/CPM: {item.costPerResultDisplay}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gold">{item.spentDisplay}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {item.status} • {item.dateLabel}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl border border-gold/50 bg-surface p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-gold">
                  {selected.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {selected.results} {selected.resultsUnit} •{" "}
                  {selected.costPerResultDisplay} • Spent{" "}
                  {selected.spentDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="cursor-pointer rounded-lg border border-border bg-card p-2 text-muted-foreground hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="rounded-xl bg-white p-3">
              <img
                src={selected.imageSrc}
                alt={selected.title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
