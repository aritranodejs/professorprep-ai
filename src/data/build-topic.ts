import type { Topic, QA, CodeExample, MCQ, Difficulty } from '@/types/content'

type IQ = [string, string, Difficulty?]
type Def = [string, string]
type Viva = [string, string]

type TopicExtras = {
  realLifeExamples?: string[]
  codeExamples?: CodeExample[]
  commonMistakes?: string[]
  trickyQuestions?: QA[]
  mcqs?: MCQ[]
  comparisonTable?: { headers: string[]; rows: string[][] }
  revisionNotes?: string
}

export function buildTopic(
  id: string,
  title: string,
  theory: string,
  summary: string,
  definitions: Def[],
  interview: IQ[],
  vivaOrExtras: Viva[] | TopicExtras = [],
  extras?: TopicExtras
): Topic {
  const viva = Array.isArray(vivaOrExtras) ? vivaOrExtras : []
  const mergedExtras = Array.isArray(vivaOrExtras)
    ? extras
    : { ...vivaOrExtras, ...extras }

  return {
    id,
    title,
    theory,
    summary,
    definitions: definitions.map(([term, definition]) => ({ term, definition })),
    interviewQuestions: interview.map(([question, answer, difficulty = 'medium']) => ({
      question,
      answer,
      difficulty,
    })),
    vivaQuestions: viva.map(([question, answer]) => ({ question, answer })),
    ...mergedExtras,
  }
}
