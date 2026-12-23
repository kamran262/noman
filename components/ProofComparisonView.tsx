"use client";

import React, { useState } from "react";
import { CampaignLedgerSection } from "./CampaignLedgerSection";
import { ScreenshotProofGallery } from "./ScreenshotProofGallery";

export function ProofComparisonView(): React.JSX.Element {
  const [view, setView] = useState<"gallery" | "ledger" | "both">("both");

  return (
    <div>
      <div className="sticky top-4 z-40 mx-auto my-6 flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-surface/95 p-1.5 backdrop-blur">
        {(
          [
            ["both", "Compare Both"],
            ["gallery", "Option A: Screenshots"],
            ["ledger", "Option B: Data Ledger"],
          ] as const
        ).map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            onClick={() => setView(mode)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              view === mode
                ? "bg-gold-gradient text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {(view === "gallery" || view === "both") && <ScreenshotProofGallery />}
      {(view === "ledger" || view === "both") && <CampaignLedgerSection />}
    </div>
  );
}
