import { useSearchParams, Link } from 'react-router-dom'
import { searchContent } from '@/data'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SearchBar } from '@/components/SearchBar'

export function SearchPage() {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const results = q.length >= 2 ? searchContent(q) : []

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Search</h1>
      <SearchBar className="max-w-xl mb-8" />
      {q && (
        <p className="text-sm text-[var(--color-muted-foreground)] mb-4">
          {results.length} results for "{q}"
        </p>
      )}
      <div className="space-y-2">
        {results.map((r, i) => (
          <Link key={i} to={r.url}>
            <Card className="!p-4">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="default">{r.type}</Badge>
                <span className="text-sm font-medium">{r.title}</span>
              </div>
              <p className="text-sm text-[var(--color-muted-foreground)]">{r.snippet}</p>
            </Card>
          </Link>
        ))}
        {q && results.length === 0 && (
          <p className="text-[var(--color-muted-foreground)]">No results found. Try different keywords.</p>
        )}
      </div>
    </div>
  )
}
