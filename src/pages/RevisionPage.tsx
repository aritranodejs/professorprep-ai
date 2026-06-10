import { useState } from 'react'
import { Link } from 'react-router-dom'
import { subjects } from '@/data'
import { Card } from '@/components/ui/Card'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { RotateCcw } from 'lucide-react'

export function RevisionPage() {
  const [completed] = useLocalStorage<string[]>('pp-completed', [])
  const [flipped, setFlipped] = useState<Record<number, boolean>>({})

  const flashcards = subjects.flatMap(s =>
    s.topics
      .filter(t => t.revisionNotes)
      .map(t => ({
        subject: s.title,
        subjectId: s.id,
        topicId: t.id,
        title: t.title,
        front: t.title,
        back: t.revisionNotes || t.summary,
      }))
  )

  const weakTopics = subjects.flatMap(s =>
    s.topics
      .filter(t => !completed.includes(`${s.id}/${t.id}`))
      .slice(0, 2)
      .map(t => ({ subject: s, topic: t }))
  ).slice(0, 8)

  const todayCards = flashcards.slice(0, 5)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Revision Mode</h1>
        <p className="text-[var(--color-muted-foreground)]">Flashcards and weak topics for daily revision.</p>
      </div>

      <section>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <RotateCcw size={18} /> Today's Flashcards
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {todayCards.map((card, i) => (
            <div
              key={i}
              onClick={() => setFlipped(f => ({ ...f, [i]: !f[i] }))}
              className="cursor-pointer"
            >
              <Card className="min-h-[140px] flex flex-col justify-center">
                {!flipped[i] ? (
                  <>
                    <p className="text-xs text-[var(--color-muted-foreground)]">{card.subject}</p>
                    <p className="font-semibold mt-2">{card.front}</p>
                    <p className="text-xs text-[var(--color-primary)] mt-3">Click to reveal</p>
                  </>
                ) : (
                  <p className="text-sm text-[var(--color-muted-foreground)] whitespace-pre-line">{card.back}</p>
                )}
              </Card>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">Weak Topics (Not Completed)</h2>
        <div className="space-y-2">
          {weakTopics.map(({ subject, topic }) => (
            <Link key={`${subject.id}/${topic.id}`} to={`/subject/${subject.id}/topic/${topic.id}`}>
              <Card className="!p-4 flex justify-between items-center">
                <div>
                  <p className="text-xs text-[var(--color-muted-foreground)]">{subject.title}</p>
                  <p className="font-medium text-sm">{topic.title}</p>
                </div>
                <span className="text-xs text-[var(--color-primary)]">Study →</span>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
