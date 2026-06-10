import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Circle } from 'lucide-react'
import { getSubject } from '@/data'
import { Card } from '@/components/ui/Card'
import { useLocalStorage } from '@/hooks/useLocalStorage'

export function SubjectPage() {
  const { subjectId } = useParams()
  const subject = getSubject(subjectId!)
  const [completed, , toggle] = useLocalStorage<string[]>('pp-completed', [])

  if (!subject) return <p>Subject not found.</p>

  const done = subject.topics.filter(t => completed.includes(`${subject.id}/${t.id}`)).length

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">{subject.title}</h1>
        <p className="mt-2 text-[var(--color-muted-foreground)] leading-relaxed">{subject.introduction}</p>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-[var(--color-muted)] overflow-hidden">
            <div
              className="h-full bg-[var(--color-primary)] rounded-full transition-all"
              style={{ width: `${(done / subject.topics.length) * 100}%` }}
            />
          </div>
          <span className="text-sm text-[var(--color-muted-foreground)]">{done}/{subject.topics.length}</span>
        </div>
      </div>

      <div className="space-y-2">
        {subject.topics.map((topic, i) => {
          const key = `${subject.id}/${topic.id}`
          const isDone = completed.includes(key)
          return (
            <div key={topic.id} className="flex items-center gap-3">
              <button onClick={() => toggle(key)} className="shrink-0 text-[var(--color-primary)]">
                {isDone ? <CheckCircle2 size={20} /> : <Circle size={20} className="text-[var(--color-muted-foreground)]" />}
              </button>
              <Link to={`/subject/${subject.id}/topic/${topic.id}`} className="flex-1">
                <Card className="!p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[var(--color-muted-foreground)]">Topic {i + 1}</span>
                      <h3 className="font-medium">{topic.title}</h3>
                    </div>
                    <span className="text-xs text-[var(--color-muted-foreground)]">
                      {topic.interviewQuestions.length} Q&A
                    </span>
                  </div>
                </Card>
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}
