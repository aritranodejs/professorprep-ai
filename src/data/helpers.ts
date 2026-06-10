import type { Topic, QA, CodeExample } from '@/types/content'

export function topic(
  id: string,
  title: string,
  theory: string,
  summary: string,
  opts: {
    definitions?: { term: string; definition: string }[]
    realLifeExamples?: string[]
    codeExamples?: CodeExample[]
    interviewQuestions: QA[]
    vivaQuestions?: QA[]
    mcqs?: import('@/types/content').MCQ[]
    commonMistakes?: string[]
    trickyQuestions?: QA[]
    comparisonTable?: { headers: string[]; rows: string[][] }
    revisionNotes?: string
  }
): Topic {
  return { id, title, theory, summary, ...opts }
}
