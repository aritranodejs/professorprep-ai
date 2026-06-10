import { useState, useEffect, useCallback } from 'react'

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  const toggle = useCallback((id: string) => {
    setValue(prev => {
      const arr = prev as unknown as string[]
      return (arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id]) as T
    })
  }, [])

  return [value, setValue, toggle] as const
}
