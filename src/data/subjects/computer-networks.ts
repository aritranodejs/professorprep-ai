import type { Subject } from '@/types/content'
import { computerNetworksTopics } from './computer-networks-expanded'

export const computerNetworks: Subject = {
  id: 'computer-networks',
  title: 'Computer Networks',
  icon: 'network',
  color: '#16a34a',
  introduction: 'Complete networks: OSI, TCP/IP, HTTP, DNS, DHCP, IP addressing, subnetting, routing, switching, and security.',
  topics: computerNetworksTopics,
}
