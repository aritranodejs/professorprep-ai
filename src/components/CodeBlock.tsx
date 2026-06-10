import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CodeBlock({ code, title, language }: { code: string; title?: string; language?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="my-4 overflow-hidden rounded-lg border border-[var(--color-border)]">
      {title && (
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-muted)] px-4 py-2">
          <span className="text-xs font-medium text-[var(--color-muted-foreground)]">
            {title}{language ? ` · ${language}` : ''}
          </span>
          <button onClick={copy} className="text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]">
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
      )}
      <pre className="!rounded-none !border-0 !m-0"><code>{code}</code></pre>
    </div>
  )
}
