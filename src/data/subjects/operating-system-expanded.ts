import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const operatingSystemTopics: Topic[] = [
  buildTopic('processes', 'Processes',
    `A program is passive code on disk. A process is that program in execution — active entity with PID, memory, CPU state.

Process Control Block (PCB) stores PID, state, registers, PC, memory limits, open files.

States: New → Ready → Running → Waiting → Terminated. Context switch saves/restores PCB when CPU moves to another process.`,
    'PCB; process states; context switch.',
    [['PCB', 'Data structure holding all info about a process'],
     ['Context Switch', 'Saving state of running process and loading another']],
    [['Process vs program?', 'Program is static file. Process is active execution with resources allocated by OS.', 'easy']],
  [], { realLifeExamples: ['Opening Chrome spawns multiple processes — one per tab for isolation'],
      codeExamples: [{ title: 'Process state diagram (concept)', code: `New → Ready → Running → Terminated
              ↑    ↓         ↓
              └── Waiting ←──┘
// Waiting: I/O, signal, resource
// Scheduler picks Ready → Running`, explanation: 'OS tracks each process state in PCB.' }] }),

  buildTopic('threads', 'Threads',
    `Thread is lightweight execution unit within a process. Threads share code, data, and heap; each has own stack and registers.

Faster to create than process (no separate address space). User-level vs kernel-level threads.`,
    'Shared memory threads; faster than processes.',
    [['Thread', 'Smallest unit of CPU scheduling within a process']],
    [['Thread vs process?', 'Thread shares address space with siblings. Process has isolated memory.', 'medium']],
  [], { codeExamples: [{ title: 'Java thread creation', code: `class MyTask implements Runnable {
    public void run() { System.out.println("Thread running"); }
}
Thread t = new Thread(new MyTask());
t.start();  // new thread of execution`, explanation: 'Each thread has own stack but shares heap.' }] }),

  buildTopic('scheduling', 'CPU Scheduling',
    `Scheduler picks which ready process runs on CPU.

FCFS: first come first served — simple, convoy effect.
SJF: shortest job first — optimal avg waiting time, starvation possible.
Round Robin: time quantum, fair, good response time.
Priority: highest priority first — starvation with aging.

Metrics: turnaround time, waiting time, response time.`,
    'FCFS, SJF, Round Robin, Priority scheduling.',
    [['Round Robin', 'Each process gets fixed time slice (quantum) in circular order']],
    [['Convoy effect?', 'Short processes wait behind long process in FCFS queue.', 'medium']],
  [], { codeExamples: [{ title: 'Round Robin example', code: `Processes: P1(24ms), P2(3ms), P3(3ms), quantum=4ms
Order: P1(4) P2(3) P3(3) P1(4) P1(4) P1(4) P1(4) P1(4) P1(0)
// P2 and P3 get CPU early — good response time`, explanation: 'Quantum prevents one long process monopolizing CPU.' }] }),

  buildTopic('synchronization', 'Synchronization',
    `Critical section: code accessing shared resource — only one process/thread at a time.

Mutex: mutual exclusion lock — binary, ownership.
Semaphore: counting lock — P(wait) V(signal).
Monitor: high-level construct with condition variables.

Classic problems: producer-consumer, readers-writers, dining philosophers.`,
    'Mutex, semaphore, monitor; critical section.',
    [['Semaphore', 'Integer variable for signaling — P decrements, V increments']],
    [['Mutex vs semaphore?', 'Mutex binary with ownership (only locker unlocks). Semaphore counting, no ownership required.', 'medium']],
  [], { codeExamples: [{ title: 'Semaphore producer-consumer', code: `semaphore empty = N, full = 0, mutex = 1;
// Producer:
wait(empty); wait(mutex);
// add item to buffer
signal(mutex); signal(full);
// Consumer: wait(full), wait(mutex), remove, signal(mutex), signal(empty)`, explanation: 'empty/full count slots; mutex protects buffer access.' }] }),

  buildTopic('deadlocks-os', 'Deadlocks',
    `Deadlock when processes wait in cycle for resources.

Coffman: mutual exclusion, hold and wait, no preemption, circular wait.

Prevention: break one condition. Avoidance: Banker's algorithm. Detection: wait-for graph. Recovery: kill victim.`,
    'Coffman conditions; prevention, avoidance, detection.',
    [['Deadlock', 'Circular wait where no process can proceed']],
    [['Bankers algorithm?', 'Deadlock avoidance — checks if allocation leaves system in safe state before granting request.', 'hard']],
  []),

  buildTopic('memory-management', 'Memory Management',
    `OS allocates RAM to processes. Techniques: paging, segmentation, virtual memory.

Page replacement: FIFO, LRU, Optimal (theoretical).
Thrashing: excessive paging — CPU busy swapping, little useful work.`,
    'Paging, virtual memory, LRU replacement.',
    [['Paging', 'Fixed-size blocks — pages in memory, page frames in RAM']],
    [['Thrashing?', 'Process spends more time paging than executing — need more RAM or reduce degree of multiprogramming.', 'hard']],
  [], { codeExamples: [{ title: 'Logical to physical address (paging)', code: `Logical address = (page_number, offset)
page_table[page_number] = frame_number
Physical address = (frame_number * page_size) + offset
// TLB caches recent page→frame mappings for speed`, explanation: 'MMU translates virtual to physical using page table.' }] }),

  buildTopic('paging', 'Paging',
    `Divide logical memory into fixed pages; physical memory into frames. Page table maps page → frame.

Internal fragmentation in last page. Multilevel page table for large address spaces.
Page fault: page not in RAM — OS loads from disk.`,
    'Page table; page fault; internal fragmentation.',
    [['Page Fault', 'Reference to page not currently in physical memory']],
    [['Internal fragmentation?', 'Wasted space in last page frame if process size not multiple of page size.', 'medium']],
  []),

  buildTopic('segmentation', 'Segmentation',
    `Variable-size logical segments: code, data, stack, heap. Segment table: base + limit.

External fragmentation from variable sizes. Often combined with paging (segment + page).`,
    'Variable segments; external fragmentation.',
    [['Segmentation', 'Memory division by logical units with varying sizes']],
    [['Paging vs segmentation?', 'Paging: fixed size, no external fragmentation. Segmentation: logical units, external fragmentation.', 'medium']],
  []),

  buildTopic('virtual-memory', 'Virtual Memory',
    `Gives illusion of large memory using disk as extension. Demand paging loads pages only when needed.

Page fault handler: find free frame (or evict), read page from disk, update table, restart instruction.
Working set: pages actively used — keep in memory to avoid thrashing.`,
    'Demand paging; page fault handling.',
    [['Virtual Memory', 'Technique using disk to extend apparent RAM size']],
    [['Page fault steps?', 'Trap to OS, find frame, read from disk, update page table, resume interrupted instruction.', 'medium']],
  []),

  buildTopic('file-system', 'File System',
    `Organizes files and directories on storage. Allocation methods: contiguous (fast, fragmentation), linked (no external frag), indexed (i-nodes).

FAT, NTFS, ext4 are common file systems. Directory: linear list, hash table, or tree.`,
    'File allocation; inode; directory structure.',
    [['Inode', 'Unix structure storing file metadata and block pointers']],
    [['File allocation methods?', 'Contiguous, linked blocks, indexed (inode with block pointers).', 'medium']],
  [], { codeExamples: [{ title: 'Unix inode concept', code: `inode stores:
  - file size, permissions, timestamps
  - direct block pointers (first blocks)
  - indirect pointer → block of pointers
  - double indirect → pointer to pointer blocks`, explanation: 'Indexed allocation via inode supports large files.' }] }),

  buildTopic('disk-scheduling', 'Disk Scheduling',
    `Minimize seek time when multiple I/O requests pending.

FCFS: order received. SSTF: shortest seek — starvation risk.
SCAN (elevator): move head one direction servicing requests, reverse at end.
C-SCAN: like SCAN but return from end to start without servicing.`,
    'SCAN, C-SCAN, SSTF disk scheduling.',
    [['Seek Time', 'Time for disk head to move to correct track']],
    [['SCAN vs C-SCAN?', 'C-SCAN returns from end to beginning without servicing — more uniform wait time.', 'medium']],
  [], { codeExamples: [{ title: 'SCAN scheduling example', code: `Request queue: 98, 183, 37, 122, 14, 124, 65, 67
Head at 53, moving toward 199:
Service: 65, 67, 98, 122, 124, 183, 199
Then reverse: 37, 14`, explanation: 'Elevator algorithm reduces average seek time.' }] }),
]
