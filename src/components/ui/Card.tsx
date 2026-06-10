import { cn } from '@/lib/utils'

export function Card({ children, className, onClick }: {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-sm transition-all',
        onClick && 'cursor-pointer hover:shadow-md hover:border-[var(--color-primary)]/30',
        className
      )}
    >
      {children}
    </div>
  )
}
