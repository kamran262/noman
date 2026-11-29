import { Crown, MessageCircle, TrendingDown } from 'lucide-react'
import { campaignStats, formatPKR, regionLabels } from '@/lib/site-data'

export function RecordHighlights() {
  const { mostResults, bestCostPerLead, bestCostPerMessage } = campaignStats
  const items = [
    {
      icon: Crown,
      tag: 'Most results',
      value: mostResults.results.toLocaleString(),
      unit: mostResults.objective === 'Leads' ? 'leads' : 'chats',
      campaign: mostResults,
    },
    {
      icon: TrendingDown,
      tag: 'Lowest cost per lead',
      value: formatPKR(bestCostPerLead.costPerResult),
      unit: 'per lead',
      campaign: bestCostPerLead,
    },
    {
      icon: MessageCircle,
      tag: 'Lowest cost per WhatsApp chat',
      value: formatPKR(bestCostPerMessage.costPerResult),
      unit: 'per chat',
      campaign: bestCostPerMessage,
    },
  ]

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
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">{tag}</span>
          </div>
          <p className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight">{value}</span>
            <span className="text-sm text-muted-foreground">{unit}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{campaign.name}</span> · {regionLabels[campaign.region]}
          </p>
        </li>
      ))}
    </ul>
  )
}
