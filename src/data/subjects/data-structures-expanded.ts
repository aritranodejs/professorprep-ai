import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const dataStructuresTopics: Topic[] = [
  buildTopic('arrays-ds', 'Arrays',
    `Array stores elements in contiguous memory — O(1) random access by index. Fixed size in C/Java; dynamic arrays (ArrayList) resize.

2D arrays stored row-major. Insert/delete in middle costs O(n) due to shifting.`,
    'O(1) access; O(n) insert/delete in middle.',
    [['Array', 'Contiguous collection of same-type elements with O(1) index access']],
    [['Array vs linked list?', 'Array: random access O(1), insert middle O(n). Linked list: access O(n), insert at head O(1).', 'easy']],
  [], { codeExamples: [{ title: 'Array traversal (C)', code: `int arr[] = {10, 20, 30, 40};
int n = sizeof(arr)/sizeof(arr[0]);
for (int i = 0; i < n; i++)
    printf("%d ", arr[i]);`, explanation: 'Contiguous memory — index i maps to base + i*sizeof(type).' }] }),

  buildTopic('linked-lists', 'Linked Lists',
    `Singly linked: each node has data and next pointer. Doubly linked: prev and next. Circular: last points to first.

O(1) insert at head; O(n) search. Floyd's cycle detection (slow/fast pointers). Reverse in O(n) time O(1) space.`,
    'Nodes with pointers; reverse; cycle detection.',
    [['Singly Linked List', 'Node with data field and pointer to next node']],
    [['Detect cycle in linked list?', 'Floyd algorithm: slow moves 1 step, fast 2 steps — meet if cycle exists.', 'medium']],
  [], { codeExamples: [{ title: 'Singly linked list node (C)', code: `struct Node {
    int data;
    struct Node* next;
};
struct Node* head = NULL;

void insertAtHead(int val) {
    struct Node* n = malloc(sizeof(struct Node));
    n->data = val; n->next = head; head = n;
}`, explanation: 'New node points to old head; head updated.' },
  { title: 'Reverse linked list', code: `struct Node* reverse(struct Node* head) {
    struct Node *prev = NULL, *curr = head, *next;
    while (curr) {
        next = curr->next;
        curr->next = prev;
        prev = curr; curr = next;
    }
    return prev;
}`, explanation: 'Three pointers reverse links in one pass.' }] }),

  buildTopic('stacks', 'Stacks',
    `LIFO — Last In First Out. Operations: push (top), pop (top), peek — all O(1) with array or linked list.

Applications: balanced parentheses, DFS, undo/redo, function call stack, expression evaluation.`,
    'LIFO; push/pop O(1); parentheses, DFS, call stack.',
    [['Stack', 'LIFO data structure — last element added is first removed']],
    [['Check balanced parentheses?', 'Push opening brackets; on closing, pop and verify match. Stack empty at end means balanced.', 'easy']],
  [], { codeExamples: [{ title: 'Stack using array', code: `#define MAX 100
int stack[MAX], top = -1;
void push(int x) { stack[++top] = x; }
int pop() { return stack[top--]; }
int isEmpty() { return top == -1; }`, explanation: 'top indexes current top element.' },
  { title: 'Balanced parentheses', code: `// For each char: if '(' push; if ')' pop and check match
// If stack empty at end → balanced`, explanation: 'Classic stack interview problem.' }] }),

  buildTopic('queues', 'Queues',
    `FIFO — First In First Out. enqueue (rear), dequeue (front) O(1).

Circular queue avoids wasted space. Deque allows insert/delete both ends. BFS uses queue.`,
    'FIFO; circular queue; BFS.',
    [['Queue', 'FIFO structure — first in is first out']],
    [['Queue using two stacks?', 'Enqueue to stack1; dequeue pop stack2, if empty pour stack1 into stack2.', 'medium']],
  [], { codeExamples: [{ title: 'Queue using circular array', code: `int q[100], front = 0, rear = -1, size = 0;
void enqueue(int x) {
    rear = (rear + 1) % 100;
    q[rear] = x; size++;
}
int dequeue() {
    int x = q[front];
    front = (front + 1) % 100; size--;
    return x;
}`, explanation: 'Modulo wraps around circular buffer.' }] }),

  buildTopic('trees', 'Trees',
    `Tree: connected acyclic graph. Binary tree: max 2 children. n nodes have n-1 edges.

Traversals: Inorder (LNR), Preorder (NLR), Postorder (LRN), Level-order (BFS).
Height: longest path root to leaf. Depth of node: distance from root.`,
    'Traversals; BST property; height vs depth.',
    [['Binary Tree', 'Tree where each node has at most two children']],
    [['Inorder of BST gives?', 'Sorted ascending order — used to validate BST.', 'easy']],
  [], { codeExamples: [{ title: 'Tree traversals (recursive)', code: `void inorder(Node* r) {
    if (!r) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}
// Preorder: visit, left, right
// Postorder: left, right, visit`, explanation: 'Inorder = Left, Node, Right.' }] }),

  buildTopic('bst', 'Binary Search Tree',
    `BST property: left subtree < root < right subtree. Search, insert, delete O(h) where h = height.

Balanced BST: h = O(log n). Skewed BST: h = O(n) — degrades to linked list.`,
    'O(log n) if balanced; O(n) if skewed.',
    [['BST', 'Binary tree with ordered left/right property']],
    [['BST worst case?', 'Skewed tree from sorted input — O(n) height. Use AVL/Red-Black for balance.', 'medium']],
  [], { codeExamples: [{ title: 'BST search', code: `Node* search(Node* root, int key) {
    if (!root || root->data == key) return root;
    if (key < root->data) return search(root->left, key);
    return search(root->right, key);
}`, explanation: 'Compare and go left or right — O(h) time.' }] }),

  buildTopic('avl', 'AVL Trees',
    `Self-balancing BST. Balance factor = height(left) - height(right) must be -1, 0, or 1.

Rotations: LL, RR, LR, RL restore balance after insert/delete. Guarantees O(log n) operations.`,
    'Balance factor; LL RR LR RL rotations.',
    [['AVL Tree', 'Self-balancing BST maintaining balance factor in {-1,0,1}']],
    [['AVL rotations?', 'Single: LL (right rotate), RR (left rotate). Double: LR, RL — two rotations.', 'hard']],
  []),

  buildTopic('heap', 'Heap',
    `Complete binary tree with heap property: max-heap (parent ≥ children) or min-heap (parent ≤ children).

Array representation: parent at (i-1)/2, children at 2i+1, 2i+2.
Insert and extract: O(log n). Used for priority queue and heap sort.`,
    'Complete tree; heapify; priority queue.',
    [['Heap', 'Complete binary tree satisfying heap property']],
    [['Heap array indexing?', 'Parent i: children 2i+1, 2i+2. Child i: parent (i-1)/2.', 'medium']],
  [], { codeExamples: [{ title: 'Min-heap insert (concept)', code: `// Add at end, bubble up while smaller than parent
void insert(int val) {
    heap[size++] = val;
    int i = size - 1;
    while (i > 0 && heap[i] < heap[(i-1)/2]) {
        swap(heap[i], heap[(i-1)/2]);
        i = (i-1)/2;
    }
}`, explanation: 'Bubble up maintains min-heap property.' }] }),

  buildTopic('hash-table', 'Hash Table',
    `Maps key to index via hash function. Collision when two keys hash to same index.

Chaining: linked list at each bucket.
Open addressing: linear probing, quadratic probing.

Average O(1) search/insert; worst O(n). Load factor ~0.75 triggers resize.`,
    'Hash function; chaining; open addressing.',
    [['Hash Table', 'Key-value structure using hash function for O(1) average access']],
    [['Collision resolution methods?', 'Chaining (linked list per bucket) or open addressing (probe next slot).', 'medium']],
  [], { codeExamples: [{ title: 'Simple hash with chaining', code: `// hash(key) = key % TABLE_SIZE
// bucket[i] = linked list of (key, value) pairs
// insert: add to bucket[hash(key)]
// search: traverse bucket[hash(key)]`, explanation: 'Collisions stored in lists at same bucket.' }] }),

  buildTopic('graphs', 'Graphs',
    `G = (V, E). Directed vs undirected. Weighted vs unweighted.

Representation: adjacency matrix O(V²) space, O(1) edge check; adjacency list O(V+E) space, better for sparse graphs.

BFS: shortest path unweighted. DFS: cycle detection, topological sort.`,
    'Adjacency matrix vs list; BFS; DFS.',
    [['Adjacency List', 'Array of lists — each vertex lists neighbors']],
    [['BFS use case?', 'Shortest path in unweighted graph; level-order traversal.', 'easy']],
  [], { codeExamples: [{ title: 'BFS traversal', code: `void BFS(int start) {
    bool visited[MAX] = {false};
    queue<int> q;
    visited[start] = true; q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        printf("%d ", u);
        for (int v : adj[u])
            if (!visited[v]) { visited[v]=true; q.push(v); }
    }
}`, explanation: 'Queue explores level by level.' }] }),

  buildTopic('trie', 'Trie',
    `Prefix tree for strings. Each node represents character; path from root spells key.

O(m) search/insert where m = key length. Used for autocomplete, spell checker, IP routing.`,
    'Prefix tree; O(m) string operations.',
    [['Trie', 'Tree structure for efficient string prefix search']],
    [['Trie vs hash for strings?', 'Trie supports prefix search (all words starting with "app"). Hash only exact match.', 'medium']],
  []),

  buildTopic('segment-tree', 'Segment Tree',
    `Binary tree for range queries (sum, min, max) in O(log n) with point updates O(log n).

Build O(n). Lazy propagation handles range updates efficiently.`,
    'Range query O(log n); lazy propagation.',
    [['Segment Tree', 'Tree storing aggregate info over array intervals']],
    [['Use case?', 'Range sum query with frequent point/range updates — competitive programming and databases.', 'hard']],
  []),

  buildTopic('disjoint-set', 'Disjoint Set (Union-Find)',
    `Tracks disjoint sets with union (merge) and find (which set) operations.

Path compression + union by rank → nearly O(1) amortized.

Used in Kruskal MST, connected components, network connectivity.`,
    'Union-Find; path compression; union by rank.',
    [['Union-Find', 'Data structure for dynamic connectivity of disjoint sets']],
    [['Optimizations?', 'Path compression flattens tree on find. Union by rank attaches smaller tree under larger.', 'hard']],
  [], { codeExamples: [{ title: 'Union-Find with path compression', code: `int parent[MAX];
int find(int x) {
    if (parent[x] != x)
        parent[x] = find(parent[x]); // path compression
    return parent[x];
}
void unite(int a, int b) {
    int pa = find(a), pb = find(b);
    if (pa != pb) parent[pa] = pb;
}`, explanation: 'find compresses path; unite merges two sets.' }] }),
]
