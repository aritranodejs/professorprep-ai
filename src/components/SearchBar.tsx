import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { searchContent } from '@/data'
import { cn } from '@/lib/utils'

export function SearchBar({ className, autoFocus }: { className?: string; autoFocus?: boolean }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ReturnType<typeof searchContent>>([])
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (query.length >= 2) {
      setResults(searchContent(query).slice(0, 8))
      setOpen(true)
    } else {
      setResults([])
      setOpen(false)
    }
  }, [query])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className={cn('relative', className)}>
      <div className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2">
        <Search size={18} className="text-[var(--color-muted-foreground)] shrink-0" />
        <input
          autoFocus={autoFocus}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && query.length >= 2) {
              navigate(`/search?q=${encodeURIComponent(query)}`)
              setOpen(false)
            }
          }}
          placeholder="Search subjects, topics, questions..."
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--color-muted-foreground)]"
        />
        {query && (
          <button onClick={() => { setQuery(''); setOpen(false) }}>
            <X size={16} className="text-[var(--color-muted-foreground)]" />
          </button>
        )}
      </div>
      {open && results.length > 0 && (
        <div className="absolute top-full z-50 mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] shadow-lg">
          {results.map((r, i) => (
            <button
              key={i}
              onClick={() => { navigate(r.url); setOpen(false); setQuery('') }}
              className="flex w-full flex-col gap-0.5 px-4 py-3 text-left hover:bg-[var(--color-muted)] first:rounded-t-lg last:rounded-b-lg"
            >
              <span className="text-sm font-medium">{r.title}</span>
              <span className="text-xs text-[var(--color-muted-foreground)] line-clamp-1">{r.snippet}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
