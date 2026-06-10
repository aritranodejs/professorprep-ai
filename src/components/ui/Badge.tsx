import { cn } from '@/lib/utils'
import type { Difficulty } from '@/types/content'

const colors: Record<Difficulty, string> = {
  easy: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  hard: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
}

export function Badge({ children, variant = 'default', className }: {
  children: React.ReactNode
  variant?: Difficulty | 'default' | 'primary'
  className?: string
}) {
  const styles = variant === 'default'
    ? 'bg-[var(--color-muted)] text-[var(--color-muted-foreground)]'
    : variant === 'primary'
    ? 'bg-[var(--color-primary)] text-[var(--color-primary-foreground)]'
    : colors[variant]

  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', styles, className)}>
      {children}
    </span>
  )
}
