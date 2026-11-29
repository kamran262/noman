'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { campaigns, type Objective, type Region } from '@/lib/site-data'
import { CampaignCard, campaignKey } from '@/components/campaign-card'
import { cn } from '@/lib/utils'

const regionFilters: { value: Region | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'All Regions' },
  { value: 'UK', label: 'UK' },
  { value: 'US', label: 'USA' },
  { value: 'USCA', label: 'US & Canada' },
  { value: 'AUSNZ', label: 'AUS / NZ' },
  { value: 'EU', label: 'UK & Germany' },
]

const objectiveFilters: { value: Objective | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'All Objectives' },
  { value: 'Leads', label: 'Lead Forms' },
  { value: 'Messages', label: 'WhatsApp / Messages' },
]

const sorts = {
  results: { label: 'Most results', fn: (a: (typeof campaigns)[0], b: (typeof campaigns)[0]) => b.results - a.results },
  cost: {
    label: 'Lowest cost',
    fn: (a: (typeof campaigns)[0], b: (typeof campaigns)[0]) => a.costPerResult - b.costPerResult,
  },
  spend: { label: 'Highest spend', fn: (a: (typeof campaigns)[0], b: (typeof campaigns)[0]) => b.spent - a.spent },
}

type SortKey = keyof typeof sorts
const PAGE = 12

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
        active
          ? 'border-gold bg-gold text-primary-foreground'
          : 'border-border text-muted-foreground hover:border-gold/50 hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}

export function PortfolioGrid() {
  const [region, setRegion] = useState<Region | 'ALL'>('ALL')
  const [objective, setObjective] = useState<Objective | 'ALL'>('ALL')
  const [sort, setSort] = useState<SortKey>('results')
  const [limit, setLimit] = useState(PAGE)

  const filtered = campaigns
    .filter((c) => (region === 'ALL' || c.region === region) && (objective === 'ALL' || c.objective === objective))
    .sort(sorts[sort].fn)
  const visible = filtered.slice(0, limit)

  const reset = () => setLimit(PAGE)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/50 p-4 md:p-5">
        <div role="group" aria-label="Filter by region" className="flex flex-wrap gap-2">
          {regionFilters.map((f) => (
            <Pill
              key={f.value}
              active={region === f.value}
              onClick={() => {
                setRegion(f.value)
                reset()
              }}
            >
              {f.label}
            </Pill>
          ))}
        </div>
        <div className="flex flex-col gap-4 border-t border-border pt-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by objective" className="flex flex-wrap gap-2">
            {objectiveFilters.map((f) => (
              <Pill
                key={f.value}
                active={objective === f.value}
                onClick={() => {
                  setObjective(f.value)
                  reset()
                }}
              >
                {f.label}
              </Pill>
            ))}
          </div>
          <label className="flex items-center gap-3 text-sm text-muted-foreground">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-border bg-secondary px-4 py-2 font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-gold"
            >
              {Object.entries(sorts).map(([key, s]) => (
                <option key={key} value={key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing <span className="font-semibold text-foreground">{visible.length}</span> of{' '}
        <span className="font-semibold text-foreground">{filtered.length}</span> verified campaigns
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((c) => (
          <CampaignCard key={campaignKey(c)} campaign={c} compact />
        ))}
      </div>

      {filtered.length > limit && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE)}
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-6 py-3 text-sm font-semibold hover:border-gold/60 hover:bg-gold/5"
          >
            Load more campaigns
            <ChevronDown className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
