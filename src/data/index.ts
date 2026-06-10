import type { Subject, SearchResult, CodingProblem, Difficulty } from '@/types/content'
import { cProgramming } from './subjects/c-programming'
import { java } from './subjects/java'
import { oop } from './subjects/oop'
import { python } from './subjects/python'
import { dbms } from './subjects/dbms'
import { sql } from './subjects/sql'
import { dataStructures } from './subjects/data-structures'
import { algorithms } from './subjects/algorithms'
import { operatingSystem } from './subjects/operating-system'
import { computerNetworks } from './subjects/computer-networks'
import { softwareEngineering } from './subjects/software-engineering'
import { hrQuestions } from './subjects/hr-data'
import { codingProblems as algoProblems } from './coding'
import { patternPrograms, logicPrograms } from './patterns'

export const codingProblems = [...patternPrograms, ...logicPrograms, ...algoProblems]

export const subjects: Subject[] = [
  cProgramming,
  java,
  oop,
  python,
  dbms,
  sql,
  dataStructures,
  algorithms,
  operatingSystem,
  computerNetworks,
  softwareEngineering,
]

export { hrQuestions }

export function getSubject(id: string): Subject | undefined {
  return subjects.find(s => s.id === id)
}

export function getTopic(subjectId: string, topicId: string) {
  const subject = getSubject(subjectId)
  return subject?.topics.find(t => t.id === topicId)
}

export function getCodingProblem(id: string): CodingProblem | undefined {
  return codingProblems.find(p => p.id === id)
}

export function searchContent(query: string): SearchResult[] {
  const q = query.toLowerCase()
  const results: SearchResult[] = []

  for (const subject of subjects) {
    if (subject.title.toLowerCase().includes(q) || subject.introduction.toLowerCase().includes(q)) {
      results.push({
        type: 'subject',
        subjectId: subject.id,
        title: subject.title,
        snippet: subject.introduction.slice(0, 120) + '...',
        url: `/subject/${subject.id}`,
      })
    }
    for (const topic of subject.topics) {
      const searchable = [topic.title, topic.theory, topic.summary].join(' ').toLowerCase()
      if (searchable.includes(q)) {
        results.push({
          type: 'topic',
          subjectId: subject.id,
          topicId: topic.id,
          title: `${subject.title} → ${topic.title}`,
          snippet: topic.summary.slice(0, 120),
          url: `/subject/${subject.id}/topic/${topic.id}`,
        })
      }
      for (const iq of topic.interviewQuestions) {
        if (iq.question.toLowerCase().includes(q) || iq.answer.toLowerCase().includes(q)) {
          results.push({
            type: 'question',
            subjectId: subject.id,
            topicId: topic.id,
            title: iq.question,
            snippet: iq.answer.slice(0, 120) + '...',
            url: `/subject/${subject.id}/topic/${topic.id}`,
          })
        }
      }
    }
  }

  for (const p of codingProblems) {
    if (p.title.toLowerCase().includes(q) || p.statement.toLowerCase().includes(q)) {
      results.push({
        type: 'coding',
        title: p.title,
        snippet: p.statement.slice(0, 120) + '...',
        url: `/coding/${p.id}`,
      })
    }
  }

  for (const h of hrQuestions) {
    if (h.question.toLowerCase().includes(q) || h.modelAnswer.toLowerCase().includes(q)) {
      results.push({
        type: 'hr',
        title: h.question,
        snippet: h.modelAnswer.slice(0, 120) + '...',
        url: '/hr',
      })
    }
  }

  return results
}

export function getImportantQuestions(): SearchResult[] {
  const results: SearchResult[] = []
  for (const subject of subjects) {
    for (const topic of subject.topics) {
      const hard = topic.interviewQuestions.filter(q => q.difficulty === 'hard' || q.difficulty === 'medium')
      for (const iq of hard.slice(0, 1)) {
        results.push({
          type: 'question',
          subjectId: subject.id,
          topicId: topic.id,
          title: iq.question,
          snippet: iq.answer.slice(0, 100) + '...',
          url: `/subject/${subject.id}/topic/${topic.id}`,
        })
      }
    }
  }
  return results.slice(0, 20)
}

export function getAllInterviewQuestions() {
  const all: { question: string; answer: string; difficulty?: Difficulty; subject: string }[] = []
  for (const subject of subjects) {
    for (const topic of subject.topics) {
      for (const iq of topic.interviewQuestions) {
        all.push({ ...iq, subject: `${subject.title} - ${topic.title}` })
      }
      for (const vq of topic.vivaQuestions || []) {
        all.push({ question: vq.question, answer: vq.answer, difficulty: 'medium', subject: `${subject.title} - ${topic.title}` })
      }
    }
  }
  for (const h of hrQuestions) {
    all.push({ question: h.question, answer: h.modelAnswer, difficulty: 'medium', subject: `HR - ${h.category}` })
  }
  return all
}
