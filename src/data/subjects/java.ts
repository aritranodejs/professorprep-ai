import type { Subject } from '@/types/content'
import { mergeTopicUpgrades } from '../elite-topic'
import { javaTopics } from './java-expanded'
import { javaOopEliteUpgrades } from './java-oop-elite-upgrades'

export const java: Subject = {
  id: 'java',
  title: 'Java',
  icon: 'coffee',
  color: '#ea580c',
  introduction: 'Java is an object-oriented, platform-independent language developed by James Gosling at Sun Microsystems (1995). Complete coverage from JVM internals to Collections, Multithreading, JDBC, and Design Patterns — essential for Assistant Professor interviews in BCA, MCA, and B.Tech.',
  topics: mergeTopicUpgrades(javaTopics, javaOopEliteUpgrades),
}
