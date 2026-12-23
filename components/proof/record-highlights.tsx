import { Crown, MessageCircle, TrendingDown } from "lucide-react";
import { campaignStats, formatPKR, regionLabels } from "@/lib/site-data";

export function RecordHighlights() {
  const items = [
    {
      icon: Crown,
      tag: "Most results",
      value: (787).toLocaleString(),
      unit: "leads",
      campaign: {
        id: "al-mustafa-uk-oct",
        title: "Al Mustafa - UK - 15 Oct",
        academy: "Al Mustafa",
        region: "UK",
        dateLabel: "15 Oct",
        objective: "leads",
        status: "Off",
        results: 787,
        resultsUnit: "Leads",
        costPerResult: 932.14,
        costPerResultDisplay: "PKR 932.14",
        spentDisplay: "PKR 733.60K",
        imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.07 PM.jpeg",
      },
    },
    {
      icon: TrendingDown,
      tag: "Lowest cost per lead",
      value: formatPKR(932.14),
      unit: "per lead",
      campaign: {
        id: "al-mustafa-uk-oct",
        title: "Al Mustafa - UK - 15 Oct",
        academy: "Al Mustafa",
        region: "UK",
        dateLabel: "15 Oct",
        objective: "leads",
        status: "Off",
        results: 787,
        resultsUnit: "Leads",
        costPerResult: 932.14,
        costPerResultDisplay: "PKR 932.14",
        spentDisplay: "PKR 733.60K",
        imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.09.07 PM.jpeg",
      },
    },
    {
      icon: MessageCircle,
      tag: "Lowest cost per WhatsApp chat",
      value: formatPKR(1900),
      unit: "per chat",
      campaign: {
        id: "online-quran-aus-nz-oct",
        title: "Online Quran - Aus/NZ - 25 Oct",
        academy: "Online Quran",
        region: "Aus / NZ",
        dateLabel: "25 Oct",
        objective: "engagement",
        status: "Active",
        results: 727,
        resultsUnit: "Chats",
        costPerResult: 1900,
        costPerResultDisplay: "PKR 1.90K",
        spentDisplay: "PKR 1.38M",
        imageSrc: "/proof/WhatsApp Image 2026-12-23 at 10.08.51 PM.jpeg",
        tag: "High performing",
      },
    },
  ];

  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {items.map(({ icon: Icon, tag, value, unit, campaign }) => (
        <li
          key={tag}
          className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-b from-gold/[0.07] to-transparent p-6"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              {tag}
            </span>
          </div>
          <p className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight">
              {value}
            </span>
            <span className="text-sm text-muted-foreground">{unit}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {campaign.academy}
            </span>{" "}
            · {regionLabels[campaign.region as keyof typeof regionLabels]}
          </p>
        </li>
      ))}
    </ul>
  );
}
