import type { Subject } from '@/types/content'
import { algorithmsTopics } from './algorithms-expanded'

export const algorithms: Subject = {
  id: 'algorithms',
  title: 'Algorithms',
  icon: 'binary',
  color: '#c026d3',
  introduction: 'Complete algorithms: searching, sorting, recursion, greedy, DP, backtracking, graph algorithms, shortest path, and MST with complexity analysis.',
  topics: algorithmsTopics,
}
