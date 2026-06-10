import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Bookmark, ChevronLeft, ChevronRight } from 'lucide-react'
import { getTopic, getSubject } from '@/data'
import { CodeBlock } from '@/components/CodeBlock'
import { QuestionAccordion } from '@/components/QuestionAccordion'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { cn } from '@/lib/utils'

export function TopicPage() {
  const { subjectId, topicId } = useParams()
  const topic = getTopic(subjectId!, topicId!)
  const subject = getSubject(subjectId!)
  const [bookmarks, , toggleBookmark] = useLocalStorage<string[]>('pp-bookmarks', [])

  if (!topic || !subject) return <p>Topic not found.</p>

  const bookmarkKey = `${subjectId}/${topicId}`
  const isBookmarked = bookmarks.includes(bookmarkKey)
  const topicIndex = subject.topics.findIndex(t => t.id === topicId)
  const prev = topicIndex > 0 ? subject.topics[topicIndex - 1] : null
  const next = topicIndex < subject.topics.length - 1 ? subject.topics[topicIndex + 1] : null

  return (
    <article>
      <div className="flex items-center justify-between mb-6">
        <Link to={`/subject/${subjectId}`} className="text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)]">
          ← {subject.title}
        </Link>
        <button
          onClick={() => toggleBookmark(bookmarkKey)}
          className={cn('p-2 rounded-lg hover:bg-[var(--color-muted)]', isBookmarked && 'text-[var(--color-primary)]')}
        >
          <Bookmark size={20} fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-6">{topic.title}</h1>

      <div className="prose max-w-none">
        <section>
          <h2>Theory</h2>
          <p className="whitespace-pre-line">{topic.theory}</p>
        </section>

        {topic.definitions && topic.definitions.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Definitions</h2>
            <dl className="space-y-3">
              {topic.definitions.map((d, i) => (
                <div key={i} className="rounded-lg border border-[var(--color-border)] p-4">
                  <dt className="font-semibold text-sm">{d.term}</dt>
                  <dd className="text-sm text-[var(--color-muted-foreground)] mt-1">{d.definition}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {topic.realLifeExamples && topic.realLifeExamples.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Real-life Examples</h2>
            <ul>{topic.realLifeExamples.map((e, i) => <li key={i}>{e}</li>)}</ul>
          </section>
        )}

        {topic.codeExamples && topic.codeExamples.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Examples with Explanation</h2>
            {topic.codeExamples.map((ex, i) => (
              <div key={i} className="mb-6">
                <CodeBlock code={ex.code} title={ex.title} language={ex.language} />
                <p className="text-sm text-[var(--color-muted-foreground)] mt-2 leading-relaxed">{ex.explanation}</p>
              </div>
            ))}
          </section>
        )}

        {topic.comparisonTable && (
          <section className="mt-8 overflow-x-auto">
            <h2 className="text-lg font-semibold mb-4">Comparison</h2>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>{topic.comparisonTable.headers.map((h, i) => (
                  <th key={i} className="border border-[var(--color-border)] bg-[var(--color-muted)] p-2 text-left font-semibold">{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {topic.comparisonTable.rows.map((row, i) => (
                  <tr key={i}>{row.map((cell, j) => (
                    <td key={j} className="border border-[var(--color-border)] p-2">{cell}</td>
                  ))}</tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {topic.commonMistakes && topic.commonMistakes.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Common Mistakes</h2>
            <ul className="list-disc pl-5 space-y-1">
              {topic.commonMistakes.map((m, i) => (
                <li key={i} className="text-sm text-[var(--color-muted-foreground)]">{m}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <QuestionAccordion items={topic.interviewQuestions} />
      {topic.vivaQuestions && topic.vivaQuestions.length > 0 && (
        <QuestionAccordion items={topic.vivaQuestions} label="Viva Questions" />
      )}
      {topic.trickyQuestions && topic.trickyQuestions.length > 0 && (
        <QuestionAccordion items={topic.trickyQuestions} label="Tricky Questions" />
      )}

      {topic.mcqs && topic.mcqs.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold mb-4">MCQs</h2>
          {topic.mcqs.map((mcq, i) => (
            <MCQCard key={i} mcq={mcq} index={i} />
          ))}
        </section>
      )}

      {topic.revisionNotes && (
        <section className="mt-8 rounded-lg bg-[var(--color-accent)] p-5">
          <h2 className="text-lg font-semibold mb-2">Revision Notes</h2>
          <p className="text-sm whitespace-pre-line text-[var(--color-muted-foreground)]">{topic.revisionNotes}</p>
        </section>
      )}

      <section className="mt-8 rounded-lg border border-[var(--color-border)] p-5">
        <h2 className="text-lg font-semibold mb-2">Summary</h2>
        <p className="text-sm whitespace-pre-line text-[var(--color-muted-foreground)]">{topic.summary}</p>
      </section>

      <div className="flex justify-between mt-10 pt-6 border-t border-[var(--color-border)]">
        {prev ? (
          <Link to={`/subject/${subjectId}/topic/${prev.id}`} className="flex items-center gap-1 text-sm text-[var(--color-primary)]">
            <ChevronLeft size={16} /> {prev.title}
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/subject/${subjectId}/topic/${next.id}`} className="flex items-center gap-1 text-sm text-[var(--color-primary)]">
            {next.title} <ChevronRight size={16} />
          </Link>
        ) : <span />}
      </div>
    </article>
  )
}

function MCQCard({ mcq, index }: { mcq: import('@/types/content').MCQ; index: number }) {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <div className="mb-4 rounded-lg border border-[var(--color-border)] p-4">
      <p className="font-medium text-sm mb-3">Q{index + 1}. {mcq.question}</p>
      <div className="space-y-2">
        {mcq.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={cn(
              'block w-full text-left rounded-md border px-3 py-2 text-sm transition-colors',
              selected === null ? 'border-[var(--color-border)] hover:bg-[var(--color-muted)]'
              : i === mcq.correctIndex ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
              : selected === i ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/20'
              : 'border-[var(--color-border)] opacity-50'
            )}
          >
            {String.fromCharCode(65 + i)}. {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <p className="mt-3 text-sm text-[var(--color-muted-foreground)]">{mcq.explanation}</p>
      )}
    </div>
  )
}
