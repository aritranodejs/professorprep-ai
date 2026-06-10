import { NavLink } from 'react-router-dom'
import {
  Home, Code2, Database, Cpu, Network, BookOpen, Users,
  Terminal, Coffee, Braces, Layers, GitBranch, Server,
  ChevronLeft, ChevronRight, Bookmark, RotateCcw, LayoutDashboard,
  MessageSquare, Binary
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { subjects } from '@/data'

const iconMap: Record<string, React.ElementType> = {
  'c-programming': Terminal,
  java: Coffee,
  oop: Layers,
  python: Braces,
  dbms: Database,
  sql: Database,
  'data-structures': GitBranch,
  algorithms: Binary,
  'operating-system': Cpu,
  'computer-networks': Network,
  'software-engineering': Server,
  'hr-questions': Users,
}

const extra = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/coding', icon: Code2, label: 'Coding Practice' },
  { to: '/mock-interview', icon: MessageSquare, label: 'Mock Interview' },
  { to: '/hr', icon: Users, label: 'HR Questions' },
  { to: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
  { to: '/revision', icon: RotateCcw, label: 'Revision' },
]

export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <aside className={cn(
      'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-[var(--color-border)] bg-[var(--color-sidebar)] transition-all duration-300',
      collapsed ? 'w-16' : 'w-64'
    )}>
      <div className="flex h-14 items-center justify-between border-b border-[var(--color-border)] px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <BookOpen size={22} className="text-[var(--color-primary)]" />
            <span className="font-semibold text-sm">ProfessorPrep</span>
          </div>
        )}
        <button onClick={onToggle} className="rounded-md p-1 hover:bg-[var(--color-muted)]">
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-3">
        <div className="space-y-0.5 px-2">
          {extra.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-medium'
                  : 'text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]'
              )}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </div>

        {!collapsed && (
          <p className="mt-4 mb-2 px-5 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)]">
            Subjects
          </p>
        )}
        <div className="space-y-0.5 px-2">
          {subjects.map(s => {
            const Icon = iconMap[s.id] || BookOpen
            return (
              <NavLink
                key={s.id}
                to={`/subject/${s.id}`}
                className={({ isActive }) => cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                  isActive
                    ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-medium'
                    : 'text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-foreground)]'
                )}
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span className="truncate">{s.title}</span>}
              </NavLink>
            )
          })}
        </div>
      </nav>
    </aside>
  )
}
