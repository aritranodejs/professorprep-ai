import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Moon, Sun, Menu } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { SearchBar } from './SearchBar'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

export function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { dark, toggle } = useTheme()

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />

      {/* Mobile overlay sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute left-0 top-0 h-full w-64 bg-[var(--color-sidebar)]" onClick={e => e.stopPropagation()}>
            <Sidebar collapsed={false} onToggle={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className={cn('transition-all duration-300', collapsed ? 'lg:ml-16' : 'lg:ml-64')}>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-md px-4 lg:px-6">
          <button className="lg:hidden rounded-md p-2 hover:bg-[var(--color-muted)]" onClick={() => setMobileOpen(true)}>
            <Menu size={20} />
          </button>
          <SearchBar className="flex-1 max-w-xl" />
          <button onClick={toggle} className="rounded-lg p-2 hover:bg-[var(--color-muted)]">
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        <main className="p-4 lg:p-8 max-w-5xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
