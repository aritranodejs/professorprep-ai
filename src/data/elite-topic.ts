import type { Topic, CodeExample, MCQ, Difficulty } from '@/types/content'

type Def = [string, string]
type IQ = [string, string, Difficulty?]
type Viva = [string, string]
type MCQInput = [string, string[], number, string]

export interface EliteTopicInput {
  id: string
  title: string
  theory: string
  summary: string
  definitions: Def[]
  interview: IQ[]
  viva?: Viva[]
  codeExamples?: CodeExample[]
  realLifeExamples?: string[]
  commonMistakes?: string[]
  trickyQuestions?: IQ[]
  mcqs?: MCQInput[]
  revisionNotes?: string
  comparisonTable?: { headers: string[]; rows: string[][] }
}

/** Builds interview-grade topic: theory + definitions + examples + viva + MCQs + mistakes */
export function eliteTopic(input: EliteTopicInput): Topic {
  return {
    id: input.id,
    title: input.title,
    theory: input.theory,
    summary: input.summary,
    definitions: input.definitions.map(([term, definition]) => ({ term, definition })),
    interviewQuestions: input.interview.map(([question, answer, difficulty = 'medium']) => ({
      question,
      answer,
      difficulty,
    })),
    vivaQuestions: (input.viva ?? []).map(([question, answer]) => ({ question, answer })),
    codeExamples: input.codeExamples,
    realLifeExamples: input.realLifeExamples,
    commonMistakes: input.commonMistakes,
    trickyQuestions: input.trickyQuestions?.map(([question, answer, difficulty = 'hard']) => ({
      question,
      answer,
      difficulty,
    })),
    mcqs: input.mcqs?.map(([question, options, correctIndex, explanation]) => ({
      question,
      options,
      correctIndex,
      explanation,
    })),
    revisionNotes: input.revisionNotes,
    comparisonTable: input.comparisonTable,
  }
}

export function mergeTopicUpgrades(topics: Topic[], upgrades: Topic[]): Topic[] {
  const map = new Map(upgrades.map(t => [t.id, t]))
  return topics.map(t => map.get(t.id) ?? t)
}
