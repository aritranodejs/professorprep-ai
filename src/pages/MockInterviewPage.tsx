import { useState, useMemo } from 'react'
import { getAllInterviewQuestions } from '@/data'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { RefreshCw, ChevronRight } from 'lucide-react'

export function MockInterviewPage() {
  const allQuestions = useMemo(() => getAllInterviewQuestions(), [])
  const [current, setCurrent] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [score, setScore] = useState({ correct: 0, total: 0 })
  const [session, setSession] = useState(() => shuffle(allQuestions).slice(0, 10))

  const q = session[current]

  const next = (knew: boolean) => {
    setScore(s => ({ correct: s.correct + (knew ? 1 : 0), total: s.total + 1 }))
    setShowAnswer(false)
    if (current < session.length - 1) setCurrent(c => c + 1)
  }

  const restart = () => {
    setSession(shuffle(allQuestions).slice(0, 10))
    setCurrent(0)
    setShowAnswer(false)
    setScore({ correct: 0, total: 0 })
  }

  if (!q) return null

  const finished = score.total === session.length

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Mock Interview</h1>
      <p className="text-[var(--color-muted-foreground)] mb-6">Practice random interview questions. Rate yourself honestly.</p>

      {finished ? (
        <Card className="text-center py-10">
          <h2 className="text-xl font-bold">Session Complete</h2>
          <p className="text-3xl font-bold text-[var(--color-primary)] mt-4">{score.correct}/{score.total}</p>
          <p className="text-sm text-[var(--color-muted-foreground)] mt-2">
            {score.correct / score.total >= 0.7 ? 'Great preparation!' : 'Keep revising weak topics.'}
          </p>
          <button onClick={restart} className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm">
            <RefreshCw size={16} /> New Session
          </button>
        </Card>
      ) : (
        <>
          <div className="flex items-center justify-between mb-4 text-sm text-[var(--color-muted-foreground)]">
            <span>Question {current + 1} of {session.length}</span>
            <span>Score: {score.correct}/{score.total}</span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--color-muted)] mb-6">
            <div className="h-full rounded-full bg-[var(--color-primary)] transition-all" style={{ width: `${((current) / session.length) * 100}%` }} />
          </div>

          <Card>
            <Badge variant={q.difficulty ?? 'medium'} className="mb-3">{q.subject} · {q.difficulty ?? 'medium'}</Badge>
            <p className="font-medium text-lg leading-relaxed">{q.question}</p>

            {showAnswer ? (
              <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
                <h3 className="font-semibold text-sm mb-2">Model Answer</h3>
                <p className="text-sm text-[var(--color-muted-foreground)] whitespace-pre-line leading-relaxed">{q.answer}</p>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => next(false)} className="flex-1 py-2 rounded-lg border border-[var(--color-border)] text-sm hover:bg-[var(--color-muted)]">
                    Need more practice
                  </button>
                  <button onClick={() => next(true)} className="flex-1 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm">
                    Knew it well
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowAnswer(true)}
                className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--color-primary)] font-medium"
              >
                Show Answer <ChevronRight size={16} />
              </button>
            )}
          </Card>
        </>
      )}
    </div>
  )
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
