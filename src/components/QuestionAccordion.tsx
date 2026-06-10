import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from './ui/Badge'
import type { QA } from '@/types/content'

export function QuestionAccordion({ items, label = 'Interview Questions' }: { items: QA[]; label?: string }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="mt-8">
      <h2 className="mb-4 text-lg font-semibold">{label}</h2>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="rounded-lg border border-[var(--color-border)] overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-start gap-3 p-4 text-left hover:bg-[var(--color-muted)]/50 transition-colors"
            >
              <ChevronDown size={18} className={cn('mt-0.5 shrink-0 transition-transform', open === i && 'rotate-180')} />
              <div className="flex-1">
                <p className="font-medium text-sm leading-relaxed">{item.question}</p>
                {item.difficulty && (
                  <Badge variant={item.difficulty} className="mt-2">{item.difficulty}</Badge>
                )}
              </div>
            </button>
            {open === i && (
              <div className="border-t border-[var(--color-border)] bg-[var(--color-muted)]/30 px-4 py-4 pl-11">
                <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)] whitespace-pre-line">{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
