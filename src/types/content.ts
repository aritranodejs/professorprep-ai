export type Difficulty = 'easy' | 'medium' | 'hard'

export interface QA {
  question: string
  answer: string
  difficulty?: Difficulty
  tags?: string[]
}

export interface CodeExample {
  title: string
  code: string
  explanation: string
  language?: string
}

export interface Definition {
  term: string
  definition: string
}

export interface MCQ {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface Topic {
  id: string
  title: string
  theory: string
  definitions?: Definition[]
  realLifeExamples?: string[]
  codeExamples?: CodeExample[]
  interviewQuestions: QA[]
  vivaQuestions?: QA[]
  mcqs?: MCQ[]
  commonMistakes?: string[]
  trickyQuestions?: QA[]
  comparisonTable?: { headers: string[]; rows: string[][] }
  revisionNotes?: string
  summary: string
}

export interface Subject {
  id: string
  title: string
  icon: string
  color: string
  introduction: string
  topics: Topic[]
}

export interface CodingProblem {
  id: string
  title: string
  difficulty: Difficulty
  category: string
  statement: string
  input: string
  output: string
  explanation: string
  solution: string
  timeComplexity: string
  spaceComplexity: string
  approaches?: { name: string; description: string; complexity: string }[]
  tags: string[]
  solutionsInLanguages?: { language: string; code: string }[]
}

export interface HRQuestion {
  id: string
  category: string
  question: string
  modelAnswer: string
  tips: string[]
}

export interface SearchResult {
  type: 'subject' | 'topic' | 'question' | 'coding' | 'hr'
  subjectId?: string
  topicId?: string
  title: string
  snippet: string
  url: string
}
