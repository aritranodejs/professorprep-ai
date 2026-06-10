import { Link } from 'react-router-dom'
import { codingProblems } from '@/data'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useState, useMemo } from 'react'

const categories = ['All', 'Patterns', 'Logic', 'Sorting', 'Arrays', 'Linked List', 'Stack', 'Searching', 'Dynamic Programming', 'Graphs'] as const

export function CodingPage() {
  const [difficulty, setDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all')
  const [category, setCategory] = useState<string>('All')

  const filtered = useMemo(() => {
    return codingProblems.filter(p => {
      const matchDiff = difficulty === 'all' || p.difficulty === difficulty
      const matchCat = category === 'All' || p.category === category
      return matchDiff && matchCat
    })
  }, [difficulty, category])

  const counts = useMemo(() => ({
    patterns: codingProblems.filter(p => p.category === 'Patterns').length,
    logic: codingProblems.filter(p => p.category === 'Logic').length,
    total: codingProblems.length,
  }), [])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Coding Practice</h1>
      <p className="text-[var(--color-muted-foreground)] mb-2">
        {counts.total} problems — {counts.patterns} star/diamond/number patterns, {counts.logic} logic programs, DSA algorithms.
      </p>
      <p className="text-sm text-[var(--color-muted-foreground)] mb-6">
        Each pattern includes solutions in <strong>C</strong>, <strong>Java</strong>, and <strong>Python</strong>.
      </p>

      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)] mb-2">Category</p>
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                category === c ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-muted)] text-[var(--color-muted-foreground)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {(['all', 'easy', 'medium', 'hard'] as const).map(f => (
          <button
            key={f}
            onClick={() => setDifficulty(f)}
            className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-colors ${
              difficulty === f ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-muted)] text-[var(--color-muted-foreground)]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map(p => (
          <Link key={p.id} to={`/coding/${p.id}`}>
            <Card className="!p-4 flex items-center justify-between">
              <div>
                <h3 className="font-medium text-sm">{p.title}</h3>
                <p className="text-xs text-[var(--color-muted-foreground)] mt-1">
                  {p.category} · {p.tags.join(', ')}
                  {p.solutionsInLanguages && ` · ${p.solutionsInLanguages.length} languages`}
                </p>
              </div>
              <Badge variant={p.difficulty}>{p.difficulty}</Badge>
            </Card>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="text-[var(--color-muted-foreground)] text-sm">No problems in this category.</p>
        )}
      </div>
    </div>
  )
}
