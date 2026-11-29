import { Globe2, MoreHorizontal, ThumbsUp } from 'lucide-react'
import { reviews } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function ReviewWall({ limit }: { limit?: number }) {
  const list = limit ? reviews.slice(0, limit) : reviews

  return (
    <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
      {list.map((r) => (
        <figure key={r.author} className="mb-5 break-inside-avoid rounded-2xl border border-border bg-card p-6">
          <div className="flex items-start gap-3">
            <span
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-base font-bold text-gold"
              aria-hidden="true"
            >
              {r.author.charAt(0)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-snug">
                <span className="font-bold" dir="auto">
                  {r.author}
                </span>{' '}
                <span className="inline-flex items-center gap-1 align-middle text-muted-foreground">
                  <span className="flex size-4 items-center justify-center rounded-sm bg-[#e41e3f]" aria-hidden="true">
                    <ThumbsUp className="size-2.5 text-white" />
                  </span>
                  recommends
                </span>{' '}
                <span className="font-bold">Noman Gulistan</span>
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                {r.org && <span>{r.org} ·</span>}
                {r.date}
                <Globe2 className="size-3" aria-label="Public" />
              </p>
            </div>
            <MoreHorizontal className="size-5 text-muted-foreground" aria-hidden="true" />
          </div>
          <blockquote
            dir="auto"
            className={cn(
              'mt-4 text-pretty leading-relaxed',
              r.quote.length < 60 ? 'text-2xl font-bold' : 'text-[15px] text-foreground/90',
            )}
          >
            {r.quote}
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
            <span className="flex size-4 items-center justify-center rounded bg-[#0866ff] text-[9px] font-bold text-white" aria-hidden="true">
              f
            </span>
            Verified Facebook recommendation
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
