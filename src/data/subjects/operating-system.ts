import type { Subject } from '@/types/content'
import { operatingSystemTopics } from './operating-system-expanded'

export const operatingSystem: Subject = {
  id: 'operating-system',
  title: 'Operating System',
  icon: 'cpu',
  color: '#7c3aed',
  introduction: 'Complete OS: processes, threads, scheduling, synchronization, deadlocks, memory management, paging, virtual memory, file systems, and disk scheduling.',
  topics: operatingSystemTopics,
}
