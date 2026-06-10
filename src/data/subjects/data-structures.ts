import type { Subject } from '@/types/content'
import { dataStructuresTopics } from './data-structures-expanded'

export const dataStructures: Subject = {
  id: 'data-structures',
  title: 'Data Structures',
  icon: 'git-branch',
  color: '#4f46e5',
  introduction: 'Complete data structures: arrays, linked lists, stacks, queues, trees, BST, AVL, heap, hash table, graphs, trie, segment tree, and disjoint set with complexity analysis.',
  topics: dataStructuresTopics,
}
