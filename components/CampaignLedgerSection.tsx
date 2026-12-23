"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpDown } from "lucide-react";
import {
  CAMPAIGN_PROOFS,
  CampaignProofItem,
  ProofFilter,
} from "./ScreenshotProofGallery";

interface CampaignLedgerSectionProps {
  items?: readonly CampaignProofItem[];
}

type SortKey = "results" | "costPerResultPkr";

export function CampaignLedgerSection({
  items = CAMPAIGN_PROOFS,
}: CampaignLedgerSectionProps): React.JSX.Element {
  const [objective, setObjective] = useState<ProofFilter>("all");
  const [sortBy, setSortBy] = useState<SortKey>("results");
  const [asc, setAsc] = useState<boolean>(false);

  const stats = useMemo(() => {
    const leads = items
      .filter((i) => i.objective === "leads")
      .reduce((acc, i) => acc + i.results, 0);
    const chats = items
      .filter((i) => i.objective === "engagement")
      .reduce((acc, i) => acc + i.results, 0);
    const activeCount = items.filter((i) => i.status === "Active").length;
    return { leads, chats, total: leads + chats, activeCount };
  }, [items]);

  const rows = useMemo<readonly CampaignProofItem[]>(() => {
    const filtered =
      objective === "all"
        ? [...items]
        : items.filter((i) => i.objective === objective);

    return filtered.sort((a, b) => {
      const diff = a[sortBy] - b[sortBy];
      return asc ? diff : -diff;
    });
  }, [items, objective, sortBy, asc]);

  const toggleSort = (key: SortKey): void => {
    if (sortBy === key) {
      setAsc((prev) => !prev);
    } else {
      setSortBy(key);
      setAsc(key === "costPerResultPkr");
    }
  };

  return (
    <section className="relative bg-surface py-20 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1 text-xs font-semibold tracking-wider text-gold uppercase">
              Option B • Structured Telemetry Ledger (No Images)
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              CAMPAIGN <span className="text-gold-gradient">AUDIT LEDGER.</span>
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-border bg-background p-1">
            {(
              [
                ["all", "All Campaigns"],
                ["leads", "Leads Only"],
                ["engagement", "WhatsApp Only"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setObjective(key)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  objective === key
                    ? "bg-gold-gradient text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* KPI Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-background p-5">
            <p className="text-xs text-muted-foreground">Total Results</p>
            <p className="mt-1 text-3xl font-extrabold text-gold">
              {stats.total.toLocaleString()}+
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-5">
            <p className="text-xs text-muted-foreground">Form Leads</p>
            <p className="mt-1 text-3xl font-extrabold">
              {stats.leads.toLocaleString()}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-5">
            <p className="text-xs text-muted-foreground">WhatsApp Chats</p>
            <p className="mt-1 text-3xl font-extrabold">
              {stats.chats.toLocaleString()}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-5">
            <p className="text-xs text-muted-foreground">Active Campaigns</p>
            <p className="mt-1 text-3xl font-extrabold text-success">
              {stats.activeCount} / {items.length}
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-background">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-card text-xs text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3.5">Campaign</th>
                <th className="px-4 py-3.5">Market</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort("results")}
                    className="inline-flex cursor-pointer items-center gap-1 hover:text-gold"
                  >
                    Results <ArrowUpDown className="h-3.5 w-3.5" />
                  </button>
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleSort("costPerResultPkr")}
                    className="inline-flex cursor-pointer items-center gap-1 hover:text-gold"
                  >
                    Cost / Result <ArrowUpDown className="h-3.5 w-3.5" />
                  </button>
                </th>
                <th className="px-4 py-3.5 text-right">Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map((row) => (
                <tr key={row.id} className="transition hover:bg-card/60">
                  <td className="px-4 py-3.5 font-semibold">{row.title}</td>
                  <td className="px-4 py-3.5 text-muted-foreground">
                    {row.region}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        row.status === "Active"
                          ? "bg-success/15 text-success"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-bold">
                    {row.results} {row.resultsUnit}
                  </td>
                  <td className="px-4 py-3.5 text-gold">
                    {row.costPerResultDisplay}
                  </td>
                  <td className="px-4 py-3.5 text-right font-medium">
                    {row.spentDisplay}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
