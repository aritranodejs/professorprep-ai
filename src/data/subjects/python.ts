import type { Subject } from '@/types/content'
import { pythonTopics } from './python-expanded'

export const python: Subject = {
  id: 'python',
  title: 'Python',
  icon: 'braces',
  color: '#3b82f6',
  introduction: 'Python is a high-level, interpreted, dynamically typed language by Guido van Rossum (1991). Complete coverage from data types to OOP, decorators, generators, and concurrency — essential for BCA, MCA, and faculty interviews.',
  topics: pythonTopics,
}
