import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function highlightText(text: string, query: string): string {
  if (!query.trim()) return text
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="highlight">$1</mark>')
}

export function getStreak(): number {
  const data = localStorage.getItem('pp-streak')
  if (!data) return 0
  const { count, lastDate } = JSON.parse(data)
  const today = new Date().toDateString()
  const yesterday = new Date(Date.now() - 86400000).toDateString()
  if (lastDate === today) return count
  if (lastDate === yesterday) return count
  return 0
}

export function updateStreak() {
  const today = new Date().toDateString()
  const data = localStorage.getItem('pp-streak')
  if (!data) {
    localStorage.setItem('pp-streak', JSON.stringify({ count: 1, lastDate: today }))
    return 1
  }
  const { count, lastDate } = JSON.parse(data)
  if (lastDate === today) return count
  const yesterday = new Date(Date.now() - 86400000).toDateString()
  const newCount = lastDate === yesterday ? count + 1 : 1
  localStorage.setItem('pp-streak', JSON.stringify({ count: newCount, lastDate: today }))
  return newCount
}
