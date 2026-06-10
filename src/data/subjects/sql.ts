import type { Subject } from '@/types/content'
import { sqlTopics } from './sql-expanded'

export const sql: Subject = {
  id: 'sql',
  title: 'SQL',
  icon: 'database',
  color: '#0d9488',
  introduction: 'Complete SQL: DDL, DML, joins, subqueries, CTE, window functions, triggers, and 50+ interview queries with expected outputs.',
  topics: sqlTopics,
}
