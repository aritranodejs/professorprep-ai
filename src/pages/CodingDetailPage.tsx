import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getCodingProblem } from '@/data'
import { CodeBlock } from '@/components/CodeBlock'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function CodingDetailPage() {
  const { problemId } = useParams()
  const problem = getCodingProblem(problemId!)
  const langs = problem?.solutionsInLanguages ?? [{ language: 'C', code: problem?.solution ?? '' }]
  const [activeLang, setActiveLang] = useState(0)

  if (!problem) return <p>Problem not found.</p>

  const activeCode = langs[activeLang]?.code ?? problem.solution

  return (
    <article>
      <Link to="/coding" className="text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)]">← Coding Practice</Link>
      <div className="flex items-center gap-3 mt-4 mb-2">
        <h1 className="text-2xl font-bold">{problem.title}</h1>
        <Badge variant={problem.difficulty}>{problem.difficulty}</Badge>
        <Badge variant="default">{problem.category}</Badge>
      </div>

      <section className="space-y-6 mt-6">
        <div>
          <h2 className="font-semibold mb-2">Problem Statement</h2>
          <p className="text-sm text-[var(--color-muted-foreground)] whitespace-pre-line leading-relaxed">{problem.statement}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-[var(--color-border)] p-4">
            <h3 className="font-semibold text-sm mb-2">Input</h3>
            <pre className="text-sm whitespace-pre-line font-mono">{problem.input}</pre>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] p-4">
            <h3 className="font-semibold text-sm mb-2">Output</h3>
            <pre className="text-sm whitespace-pre-line font-mono">{problem.output}</pre>
          </div>
        </div>
        <div>
          <h2 className="font-semibold mb-2">Explanation</h2>
          <p className="text-sm text-[var(--color-muted-foreground)] whitespace-pre-line leading-relaxed">{problem.explanation}</p>
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold">Solution</h2>
            {langs.length > 1 && (
              <div className="flex gap-1">
                {langs.map((l, i) => (
                  <button
                    key={l.language}
                    onClick={() => setActiveLang(i)}
                    className={cn(
                      'px-3 py-1 rounded-md text-xs font-medium transition-colors',
                      activeLang === i
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'bg-[var(--color-muted)] text-[var(--color-muted-foreground)]'
                    )}
                  >
                    {l.language}
                  </button>
                ))}
              </div>
            )}
          </div>
          <CodeBlock code={activeCode} title={`${problem.title} — ${langs[activeLang]?.language ?? 'C'}`} />
        </div>
        <div className="flex gap-4 text-sm">
          <span><strong>Time:</strong> {problem.timeComplexity}</span>
          <span><strong>Space:</strong> {problem.spaceComplexity}</span>
        </div>
        {problem.approaches && (
          <div>
            <h2 className="font-semibold mb-3">Approaches</h2>
            {problem.approaches.map((a, i) => (
              <div key={i} className="mb-3 rounded-lg border border-[var(--color-border)] p-4">
                <h3 className="font-medium text-sm">{a.name}</h3>
                <p className="text-sm text-[var(--color-muted-foreground)] mt-1">{a.description}</p>
                <p className="text-xs text-[var(--color-primary)] mt-1">{a.complexity}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </article>
  )
}
