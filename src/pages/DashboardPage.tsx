import { Link } from 'react-router-dom'
import { subjects, codingProblems } from '@/data'
import { Card } from '@/components/ui/Card'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { getStreak } from '@/lib/utils'
import { BarChart3, BookOpen, Code2, Flame } from 'lucide-react'

export function DashboardPage() {
  const [completed] = useLocalStorage<string[]>('pp-completed', [])
  const [bookmarks] = useLocalStorage<string[]>('pp-bookmarks', [])
  const streak = getStreak()
  const totalTopics = subjects.reduce((a, s) => a + s.topics.length, 0)
  const progress = Math.round((completed.length / totalTopics) * 100)

  const subjectProgress = subjects.map(s => {
    const done = s.topics.filter(t => completed.includes(`${s.id}/${t.id}`)).length
    return { ...s, done, pct: Math.round((done / s.topics.length) * 100) }
  })

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <BarChart3 size={20} className="text-[var(--color-primary)] mb-2" />
          <p className="text-2xl font-bold">{progress}%</p>
          <p className="text-xs text-[var(--color-muted-foreground)]">Overall Progress</p>
        </Card>
        <Card>
          <BookOpen size={20} className="text-[var(--color-primary)] mb-2" />
          <p className="text-2xl font-bold">{completed.length}</p>
          <p className="text-xs text-[var(--color-muted-foreground)]">Topics Completed · {bookmarks.length} bookmarked</p>
        </Card>
        <Card>
          <Flame size={20} className="text-[var(--color-primary)] mb-2" />
          <p className="text-2xl font-bold">{streak}</p>
          <p className="text-xs text-[var(--color-muted-foreground)]">Day Streak</p>
        </Card>
        <Card>
          <Code2 size={20} className="text-[var(--color-primary)] mb-2" />
          <p className="text-2xl font-bold">{codingProblems.length}</p>
          <p className="text-xs text-[var(--color-muted-foreground)]">Coding Problems</p>
        </Card>
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-4">Subject Progress</h2>
        <div className="space-y-3">
          {subjectProgress.map(s => (
            <Link key={s.id} to={`/subject/${s.id}`}>
              <Card className="!p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">{s.title}</span>
                  <span className="text-[var(--color-muted-foreground)]">{s.done}/{s.topics.length}</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--color-muted)]">
                  <div className="h-full rounded-full bg-[var(--color-primary)]" style={{ width: `${s.pct}%` }} />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">Interview Countdown</h2>
        <Card>
          <label className="text-sm font-medium">Set your interview date</label>
          <input
            type="date"
            className="mt-2 block w-full max-w-xs rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-sm"
            defaultValue={localStorage.getItem('pp-interview-date') || ''}
            onChange={e => localStorage.setItem('pp-interview-date', e.target.value)}
          />
        </Card>
      </section>
    </div>
  )
}
