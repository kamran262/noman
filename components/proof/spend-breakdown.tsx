import { Wallet } from 'lucide-react'
import { adAccountSpend, campaignStats, formatCompactPKR } from '@/lib/site-data'
import { Eyebrow } from '@/components/site-ui'

const rs = (n: number) => `Rs ${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export function SpendBreakdown() {
  const total = campaignStats.fourMonthSpend
  const max = Math.max(...adAccountSpend.map((a) => a.amount))

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div className="flex flex-col items-start gap-5">
        <Eyebrow>In the last 4 months</Eyebrow>
        <h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
          We spent <span className="text-gold-gradient">{formatCompactPKR(total)}+</span> on Meta Ads for Quran
          academies.
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">
          {
            "That's real budget across five ad accounts — every rupee tracked, tested and optimised. This volume of data is why we know which hooks, audiences and offers bring parents in the UK, US and Australia to enrol."
          }
        </p>
        <dl className="grid w-full grid-cols-3 gap-3">
          {[
            { v: campaignStats.totalLeads.toLocaleString(), l: 'Form leads' },
            { v: campaignStats.totalMessages.toLocaleString(), l: 'WhatsApp chats' },
            { v: `${campaignStats.academies}+`, l: 'Academies shown' },
          ].map((s) => (
            <div key={s.l} className="flex flex-col-reverse rounded-xl border border-border bg-card p-4">
              <dt className="text-xs text-muted-foreground">{s.l}</dt>
              <dd className="text-2xl font-extrabold">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rounded-3xl border border-border bg-card p-3 shadow-[0_30px_80px_-30px_rgba(255,215,0,0.25)]">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm font-semibold">Billing &amp; payments</span>
          <span className="text-xs text-muted-foreground">Meta Ads Manager</span>
        </div>
        <ul className="flex flex-col gap-2">
          {adAccountSpend.map((a) => (
            <li key={a.label} className="rounded-2xl border border-border bg-surface px-4 py-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs text-muted-foreground">{a.label} · Total amount spent</span>
                <span className="font-bold tabular-nums">{rs(a.amount)}</span>
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/5" aria-hidden="true">
                <div className="h-full rounded-full bg-gold-gradient" style={{ width: `${(a.amount / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center justify-between rounded-2xl bg-gold-gradient px-5 py-4 text-primary-foreground">
          <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
            <Wallet className="size-4" aria-hidden="true" />
            Total spent in 4 months
          </span>
          <span className="text-lg font-extrabold tabular-nums">{rs(total)}</span>
        </div>
      </div>
    </div>
  )
}
