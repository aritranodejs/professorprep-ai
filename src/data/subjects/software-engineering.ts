import type { Subject } from '@/types/content'
import { softwareEngineeringTopics } from './software-engineering-expanded'

export const softwareEngineering: Subject = {
  id: 'software-engineering',
  title: 'Software Engineering',
  icon: 'server',
  color: '#64748b',
  introduction: 'Complete SE: SDLC, Waterfall, Agile, Scrum, Spiral, V-Model, testing, UML, requirements, project and risk management.',
  topics: softwareEngineeringTopics,
}
