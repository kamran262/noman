import { BadgeCheck } from 'lucide-react'
import { formatPKR, regionLabels, type Campaign } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export const campaignKey = (c: Campaign) => `${c.name}-${c.region}-${c.results}`

export function CampaignCard({ campaign, compact }: { campaign: Campaign; compact?: boolean }) {
  const active = campaign.status === 'Active'
  const isLeads = campaign.objective === 'Leads'

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_20px_60px_-20px_rgba(255,215,0,0.25)]">
      <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <span
            className="flex size-5 items-center justify-center rounded bg-[#0866ff] text-[10px] font-bold text-white"
            aria-hidden="true"
          >
            f
          </span>
          {isLeads ? 'Leads (Form)' : 'Messaging'}
        </div>
        <span
          className={cn(
            'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
            active ? 'bg-success/15 text-success' : 'bg-white/5 text-muted-foreground',
          )}
        >
          <span
            className={cn('size-1.5 rounded-full', active ? 'animate-pulse bg-success' : 'bg-muted-foreground')}
            aria-hidden="true"
          />
          {campaign.status}
        </span>
      </div>

      <div className={cn('flex flex-1 flex-col', compact ? 'gap-4 p-5' : 'gap-6 p-6')}>
        <div>
          <h3 className={cn('flex items-center gap-2 font-bold', compact ? 'text-lg' : 'text-xl')}>
            {campaign.name}
            <BadgeCheck className="size-4 shrink-0 text-gold" aria-label="Verified campaign" />
          </h3>
          <p className="text-sm text-muted-foreground">{regionLabels[campaign.region]}</p>
        </div>

        <div>
          <p
            className={cn(
              'font-extrabold tracking-tight text-gold-gradient',
              compact ? 'text-4xl' : 'text-5xl',
            )}
          >
            {campaign.results.toLocaleString()}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {isLeads ? 'Leads generated' : 'Conversations started'}
          </p>
        </div>

        <dl className="mt-auto grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
          <div className="bg-surface p-3.5">
            <dt className="text-[11px] text-muted-foreground">{isLeads ? 'Cost per Lead' : 'Cost per Message'}</dt>
            <dd className="mt-1 text-sm font-bold">{formatPKR(campaign.costPerResult)}</dd>
          </div>
          <div className="bg-surface p-3.5">
            <dt className="text-[11px] text-muted-foreground">Amount Spent</dt>
            <dd className="mt-1 text-sm font-bold">{formatPKR(campaign.spent)}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
