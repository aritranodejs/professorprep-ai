import type { Subject } from '@/types/content'
import { mergeTopicUpgrades } from '../elite-topic'
import { oopTopics } from './oop-expanded'
import { oopEliteUpgrades } from './oop-elite-upgrades'

export const oop: Subject = {
  id: 'oop',
  title: 'Object Oriented Programming',
  icon: 'layers',
  color: '#db2777',
  introduction: 'OOP organizes software around objects combining data and behavior. Complete coverage of four pillars, relationships (association, aggregation, composition), SOLID principles, and whiteboard design questions for faculty interviews.',
  topics: mergeTopicUpgrades(oopTopics, oopEliteUpgrades),
}
