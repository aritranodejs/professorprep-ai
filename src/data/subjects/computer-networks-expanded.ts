import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const computerNetworksTopics: Topic[] = [
  buildTopic('osi-model', 'OSI Model',
    `7 layers — each has specific PDU and protocols:

1 Physical — bits on wire (cables, hubs)
2 Data Link — frames, MAC (Ethernet, switches)
3 Network — packets, IP routing
4 Transport — segments, TCP/UDP
5 Session — dialog control
6 Presentation — encryption, compression
7 Application — HTTP, FTP, SMTP`,
    '7 layers: Physical to Application.',
    [['OSI Model', '7-layer reference model for network communication']],
    [['Layer 3 vs Layer 4?', 'Network (IP) routes packets between hosts. Transport (TCP/UDP) delivers to correct application port.', 'easy']],
  [], { comparisonTable: { headers: ['Layer', 'Name', 'PDU', 'Device'], rows: [
    ['1', 'Physical', 'Bits', 'Hub'], ['2', 'Data Link', 'Frame', 'Switch'],
    ['3', 'Network', 'Packet', 'Router'], ['4', 'Transport', 'Segment', 'Firewall'],
  ] } }),

  buildTopic('tcp-ip', 'TCP/IP Model',
    `Practical 4-layer internet model:

Network Access (Link+Physical) — Ethernet, WiFi
Internet — IP, ICMP, ARP
Transport — TCP, UDP
Application — HTTP, DNS, FTP

Maps loosely to OSI: Application≈5-7, Transport≈4, Internet≈3, Network Access≈1-2.`,
    '4 layers: Network Access, Internet, Transport, Application.',
    [['TCP/IP', 'De facto standard protocol suite of the internet']],
    [['OSI vs TCP/IP?', 'OSI is 7-layer theoretical reference. TCP/IP is 4-layer practical model used on internet.', 'medium']],
  []),

  buildTopic('tcp-udp', 'TCP and UDP',
    `TCP: connection-oriented, reliable, ordered delivery, flow control, congestion control. 3-way handshake. Used: HTTP, HTTPS, FTP, email.

UDP: connectionless, no guarantee, faster, smaller header. Used: DNS, video streaming, gaming, VoIP.

Port numbers identify applications: HTTP 80, HTTPS 443, DNS 53, FTP 21.`,
    'TCP reliable; UDP fast; ports identify apps.',
    [['TCP', 'Connection-oriented reliable transport protocol']],
    [['3-way handshake?', 'SYN → SYN-ACK → ACK establishes TCP connection before data transfer.', 'medium']],
  [], { codeExamples: [{ title: 'TCP 3-way handshake', code: `Client → Server: SYN (seq=x)
Server → Client: SYN-ACK (seq=y, ack=x+1)
Client → Server: ACK (ack=y+1)
// Connection established — data transfer begins`, explanation: 'Both sides agree on sequence numbers before sending data.' }] }),

  buildTopic('http-https', 'HTTP and HTTPS',
    `HTTP: stateless request-response. Methods: GET (read), POST (create), PUT (update), DELETE (remove), PATCH.

Status codes: 200 OK, 301 redirect, 400 bad request, 401 unauthorized, 404 not found, 500 server error.

HTTPS = HTTP + TLS encryption on port 443. Certificates verify server identity.`,
    'HTTP methods and status codes; HTTPS with TLS.',
    [['HTTP', 'Hypertext Transfer Protocol — stateless application layer protocol']],
    [['HTTPS difference?', 'HTTP port 80 plaintext. HTTPS port 443 encrypted with TLS/SSL.', 'easy']],
  [], { codeExamples: [{ title: 'HTTP request/response', code: `GET /index.html HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0

HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1234

<!DOCTYPE html>...`, explanation: 'GET request; server responds with status 200 and HTML body.' }] }),

  buildTopic('dns', 'DNS',
    `Resolves domain names to IP addresses. Hierarchical: root → TLD (.com, .in) → authoritative server.

Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (nameserver).

Recursive resolver queries on behalf of client; caches results.`,
    'Domain to IP; A, CNAME, MX records.',
    [['DNS', 'Distributed system translating domain names to IP addresses']],
    [['DNS record types?', 'A=IPv4, AAAA=IPv6, CNAME=alias, MX=mail server, NS=nameserver.', 'medium']],
  [], { codeExamples: [{ title: 'DNS resolution steps', code: `1. Browser cache → OS cache
2. Recursive resolver (ISP DNS)
3. Root server → .com TLD server
4. Authoritative server for example.com
5. Returns A record: 93.184.216.34`, explanation: 'Hierarchical lookup from root to authoritative server.' }] }),

  buildTopic('dhcp', 'DHCP',
    `Dynamic Host Configuration Protocol assigns IP address, subnet mask, default gateway, DNS server automatically.

DORA: Discover (client broadcast) → Offer (server) → Request (client accepts) → Acknowledge.

Lease time — must renew before expiry.`,
    'DORA process; automatic IP configuration.',
    [['DHCP', 'Protocol for automatic network configuration']],
    [['DORA steps?', 'Discover, Offer, Request, Acknowledge — 4-step IP lease process.', 'medium']],
  []),

  buildTopic('ftp-smtp', 'FTP and SMTP',
    `FTP (port 21): file transfer — control channel + data channel. Active vs passive mode.

SMTP (port 25): send email. POP3 (110): download and delete. IMAP (143): sync on server.

Modern email uses SMTP to send, IMAP/POP3 to receive.`,
    'FTP file transfer; SMTP email; POP3 vs IMAP.',
    [['SMTP', 'Simple Mail Transfer Protocol for sending email']],
    [['POP3 vs IMAP?', 'POP3 downloads to device, often deletes from server. IMAP keeps mail on server, syncs across devices.', 'medium']],
  []),

  buildTopic('ip-addressing', 'IP Addressing',
    `IPv4: 32-bit dotted decimal (192.168.1.1). Classes deprecated; CIDR notation used (/24 = 255.255.255.0).

Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 — NAT to public internet.

IPv6: 128-bit hex (2001:db8::1) — solves IPv4 exhaustion.`,
    'CIDR, private IPs, NAT, IPv6.',
    [['CIDR', 'Classless notation — IP/prefix length e.g. 192.168.1.0/24']],
    [['Usable hosts in /24?', '2^8 - 2 = 254 (subtract network and broadcast addresses).', 'medium']],
  [], { codeExamples: [{ title: 'Subnet calculation /26', code: `192.168.1.0/26
Subnet mask: 255.255.255.192
Host bits: 6 → 2^6 - 2 = 62 usable hosts
Network: 192.168.1.0
Broadcast: 192.168.1.63
Range: 192.168.1.1 - 192.168.1.62`, explanation: '/26 borrows 2 bits from last octet for subnetting.' }] }),

  buildTopic('subnetting', 'Subnetting',
    `Borrow host bits to create subnets. VLSM allows different subnet sizes.

Network address: all host bits 0. Broadcast: all host bits 1.`,
    'Subnet mask; VLSM; network and broadcast.',
    [['Subnet Mask', 'Divides IP address into network and host portions']],
    [['Subnet 192.168.1.0/26?', '4 subnets of 62 hosts each in last octet.', 'hard']],
  []),

  buildTopic('routing', 'Routing',
    `Static routing: admin configures routes manually — small networks.
Dynamic: routers exchange routes — RIP (distance vector), OSPF (link state), BGP (inter-domain).

Routing table: destination, next hop, interface, metric.`,
    'Static vs dynamic; RIP, OSPF, BGP.',
    [['BGP', 'Border Gateway Protocol — routes between autonomous systems on internet']],
    [['RIP vs OSPF?', 'RIP: distance vector, hop count max 15. OSPF: link state, faster convergence, scalable.', 'hard']],
  []),

  buildTopic('switching', 'Switching',
    `Circuit switching: dedicated path (old telephone). Packet switching: data in packets, shared links.

Switch: Layer 2, learns MAC addresses, forwards frames.
Router: Layer 3, routes by IP address.`,
    'Packet switching; switch vs router.',
    [['Switch', 'Layer 2 device forwarding frames by MAC address']],
    [['Router vs switch?', 'Router routes between networks by IP (Layer 3). Switch forwards within LAN by MAC (Layer 2).', 'easy']],
  [], { codeExamples: [{ title: 'Switch MAC learning', code: `1. Switch receives frame on port 1 from MAC AA
2. Records: MAC AA → port 1 in MAC table
3. If destination MAC BB known → forward to that port
4. If unknown → flood to all ports except incoming`, explanation: 'Switch builds MAC table dynamically.' }] }),

  buildTopic('network-security', 'Network Security',
    `Firewall: filter traffic by rules (IP, port, protocol).
VPN: encrypted tunnel over public network.
TLS/SSL: encrypts application data (HTTPS).

Symmetric encryption: same key (AES) — fast.
Asymmetric: public/private key pair (RSA) — key exchange, digital signatures.`,
    'Firewall, VPN, TLS; symmetric vs asymmetric crypto.',
    [['Firewall', 'Network security device filtering traffic based on rules']],
    [['Symmetric vs asymmetric?', 'Symmetric: one shared key, fast bulk encryption. Asymmetric: key pair, used for key exchange and signatures.', 'medium']],
  [], { codeExamples: [{ title: 'HTTPS TLS handshake (simplified)', code: `1. Client Hello (supported ciphers)
2. Server Hello + certificate (public key)
3. Client verifies certificate
4. Key exchange → symmetric session key
5. Encrypted HTTP data exchange`, explanation: 'Asymmetric for handshake; symmetric AES for data.' }] }),
]
