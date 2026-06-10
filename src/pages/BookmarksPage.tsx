import { Link } from 'react-router-dom'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { getTopic, subjects } from '@/data'
import { Card } from '@/components/ui/Card'
import { Bookmark } from 'lucide-react'

export function BookmarksPage() {
  const [bookmarks, , toggle] = useLocalStorage<string[]>('pp-bookmarks', [])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Bookmarks</h1>
      {bookmarks.length === 0 ? (
        <p className="text-[var(--color-muted-foreground)]">No bookmarks yet. Bookmark topics while studying.</p>
      ) : (
        <div className="space-y-2">
          {bookmarks.map(key => {
            const [subjectId, topicId] = key.split('/')
            const topic = getTopic(subjectId, topicId)
            const subject = subjects.find(s => s.id === subjectId)
            if (!topic || !subject) return null
            return (
              <div key={key} className="flex items-center gap-3">
                <button onClick={() => toggle(key)} className="text-[var(--color-primary)]">
                  <Bookmark size={18} fill="currentColor" />
                </button>
                <Link to={`/subject/${subjectId}/topic/${topicId}`} className="flex-1">
                  <Card className="!p-4">
                    <p className="text-xs text-[var(--color-muted-foreground)]">{subject.title}</p>
                    <p className="font-medium text-sm">{topic.title}</p>
                  </Card>
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
