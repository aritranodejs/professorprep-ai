import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Flame, Target, Clock, TrendingUp } from 'lucide-react'
import { subjects, getImportantQuestions, codingProblems } from '@/data'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SearchBar } from '@/components/SearchBar'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { getStreak, updateStreak } from '@/lib/utils'
import { useEffect } from 'react'

const colors = ['#2563eb', '#7c3aed', '#db2777', '#ea580c', '#16a34a', '#0891b2', '#4f46e5', '#c026d3']

export function HomePage() {
  const [completed] = useLocalStorage<string[]>('pp-completed', [])
  const [bookmarks] = useLocalStorage<string[]>('pp-bookmarks', [])
  const streak = getStreak()

  useEffect(() => { updateStreak() }, [])

  const totalTopics = subjects.reduce((a, s) => a + s.topics.length, 0)
  const progress = totalTopics ? Math.round((completed.length / totalTopics) * 100) : 0
  const important = getImportantQuestions().slice(0, 5)

  const interviewDate = localStorage.getItem('pp-interview-date')
  const daysLeft = interviewDate
    ? Math.max(0, Math.ceil((new Date(interviewDate).getTime() - Date.now()) / 86400000))
    : null

  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl lg:text-4xl font-bold tracking-tight"
        >
          Assistant Professor Interview Prep
        </motion.h1>
        <p className="mt-3 text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
          Complete CS study material — theory, interview questions, coding problems, and HR preparation for BCA, B.Sc., MCA, and university faculty interviews.
        </p>
        <div className="mt-6 max-w-lg mx-auto">
          <SearchBar autoFocus />
        </div>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: TrendingUp, label: 'Progress', value: `${progress}%`, sub: `${completed.length}/${totalTopics} topics` },
          { icon: Flame, label: 'Streak', value: `${streak} days`, sub: 'Keep studying daily' },
          { icon: Target, label: 'Daily Goal', value: '3 topics', sub: 'Recommended today' },
          { icon: Clock, label: 'Countdown', value: daysLeft !== null ? `${daysLeft} days` : 'Set date', sub: daysLeft !== null ? 'Until interview' : 'in Settings' },
        ].map(({ icon: Icon, label, value, sub }) => (
          <Card key={label}>
            <Icon size={20} className="text-[var(--color-primary)] mb-2" />
            <p className="text-xs text-[var(--color-muted-foreground)]">{label}</p>
            <p className="text-xl font-bold mt-1">{value}</p>
            <p className="text-xs text-[var(--color-muted-foreground)] mt-1">{sub}</p>
          </Card>
        ))}
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-4">Subjects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((s, i) => (
            <Link key={s.id} to={`/subject/${s.id}`}>
              <Card className="h-full">
                <div className="flex items-start justify-between">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                    style={{ background: colors[i % colors.length] }}
                  >
                    {s.title.charAt(0)}
                  </div>
                  <Badge>{s.topics.length} topics</Badge>
                </div>
                <h3 className="font-semibold mt-3">{s.title}</h3>
                <p className="text-sm text-[var(--color-muted-foreground)] mt-1 line-clamp-2">{s.introduction}</p>
                <span className="inline-flex items-center gap-1 text-sm text-[var(--color-primary)] mt-3 font-medium">
                  Start learning <ArrowRight size={14} />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">Most Important Questions</h2>
        <div className="space-y-2">
          {important.map((q, i) => (
            <Link key={i} to={q.url}>
              <Card className="!p-4">
                <p className="text-sm font-medium">{q.title}</p>
                <p className="text-xs text-[var(--color-muted-foreground)] mt-1 line-clamp-1">{q.snippet}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-4">
        <div>
          <h2 className="text-lg font-semibold mb-4">Coding Practice</h2>
          <Link to="/coding" className="text-xs text-[var(--color-primary)] mb-2 block">Stars · Diamonds · Logic · DSA →</Link>
          <div className="space-y-2">
            {codingProblems.filter(p => p.category === 'Patterns').slice(0, 2).concat(codingProblems.filter(p => p.category !== 'Patterns').slice(0, 2)).map(p => (
              <Link key={p.id} to={`/coding/${p.id}`}>
                <Card className="!p-4 flex items-center justify-between">
                  <span className="text-sm font-medium">{p.title}</span>
                  <Badge variant={p.difficulty}>{p.difficulty}</Badge>
                </Card>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Access</h2>
          <div className="space-y-2">
            <Link to="/bookmarks"><Card className="!p-4"><span className="text-sm font-medium">Bookmarks ({bookmarks.length})</span></Card></Link>
            <Link to="/revision"><Card className="!p-4"><span className="text-sm font-medium">Today's Revision</span></Card></Link>
            <Link to="/mock-interview"><Card className="!p-4"><span className="text-sm font-medium">Mock Interview</span></Card></Link>
            <Link to="/hr"><Card className="!p-4"><span className="text-sm font-medium">HR & Teaching Questions</span></Card></Link>
          </div>
        </div>
      </section>
    </div>
  )
}
