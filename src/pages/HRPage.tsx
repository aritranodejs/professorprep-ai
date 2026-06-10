import { useState } from 'react'
import { hrQuestions } from '@/data'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function HRPage() {
  const categories = [...new Set(hrQuestions.map(q => q.category))]
  const [filter, setFilter] = useState(categories[0])
  const [open, setOpen] = useState<number | null>(0)
  const filtered = hrQuestions.filter(q => q.category === filter)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">HR & Teaching Methodology</h1>
      <p className="text-[var(--color-muted-foreground)] mb-6">
        Model answers for faculty interview HR rounds, teaching philosophy, and demo lecture questions.
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => { setFilter(c); setOpen(0) }}
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              filter === c ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-muted)]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((q, i) => (
          <div key={q.id} className="rounded-lg border border-[var(--color-border)] overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-start gap-3 p-4 text-left hover:bg-[var(--color-muted)]/50"
            >
              <ChevronDown size={18} className={cn('mt-0.5 shrink-0 transition-transform', open === i && 'rotate-180')} />
              <p className="font-medium text-sm">{q.question}</p>
            </button>
            {open === i && (
              <div className="border-t border-[var(--color-border)] px-4 py-4 pl-11 space-y-4">
                <div>
                  <h3 className="font-semibold text-sm mb-2">Model Answer</h3>
                  <p className="text-sm text-[var(--color-muted-foreground)] whitespace-pre-line leading-relaxed">{q.modelAnswer}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-2">Tips</h3>
                  <ul className="list-disc pl-5">
                    {q.tips.map((t, j) => <li key={j} className="text-sm text-[var(--color-muted-foreground)]">{t}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
