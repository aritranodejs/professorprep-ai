import type { Subject } from '@/types/content'
import { mergeTopicUpgrades } from '../elite-topic'
import { dbmsTopics } from './dbms-expanded'
import { dbmsEliteUpgrades } from './dbms-elite-upgrades'

export const dbms: Subject = {
  id: 'dbms',
  title: 'DBMS',
  icon: 'database',
  color: '#0891b2',
  introduction: 'Complete DBMS coverage: ER model, normalization (1NF–BCNF), ACID, keys, indexes, triggers, concurrency, deadlocks, and distributed databases for faculty interviews.',
  topics: mergeTopicUpgrades(dbmsTopics, dbmsEliteUpgrades),
}
