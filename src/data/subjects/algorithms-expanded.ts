import { buildTopic } from '../build-topic'
import type { Topic } from '@/types/content'

export const algorithmsTopics: Topic[] = [
  buildTopic('complexity', 'Complexity Analysis',
    `Big-O describes upper bound of growth rate. Common order: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2^n).

Omega Ω — lower bound. Theta Θ — tight bound.
Amortized: average cost over sequence (e.g., dynamic array push).`,
    'Big-O growth rates; amortized analysis.',
    [['Big-O', 'Upper bound on time/space growth as input size increases']],
    [['O(log n) example?', 'Binary search halves search space each step.', 'easy'],
     ['O(n log n) example?', 'Merge sort, heap sort — optimal comparison sorts.', 'easy']],
  [], { comparisonTable: { headers: ['Notation', 'Meaning'], rows: [['O(1)', 'Constant'], ['O(log n)', 'Logarithmic'], ['O(n)', 'Linear'], ['O(n²)', 'Quadratic']] } }),

  buildTopic('searching', 'Searching Algorithms',
    `Linear search: check each element O(n).
Binary search: sorted array, compare mid, eliminate half O(log n).
Jump search: block jumps O(√n). Interpolation: estimate position O(log log n) uniform data.`,
    'Linear O(n); binary O(log n) on sorted array.',
    [['Binary Search', 'Divide sorted array; compare with middle element']],
    [['Binary search precondition?', 'Array must be sorted in ascending/descending order.', 'easy']],
  [], { codeExamples: [{ title: 'Binary search', code: `int binarySearch(int arr[], int n, int key) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == key) return mid;
        if (arr[mid] < key) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`, explanation: 'mid = lo + (hi-lo)/2 avoids integer overflow.' }] }),

  buildTopic('sorting', 'Sorting Algorithms',
    `O(n²): Bubble, Selection, Insertion — simple, small n.
O(n log n): Merge (stable, O(n) space), Quick (in-place avg), Heap.
Stability: equal elements keep relative order (Merge yes, Quick no).`,
    'Merge Quick Heap comparison; stable vs in-place.',
    [['Stable Sort', 'Preserves relative order of equal elements']],
    [['Merge vs Quick?', 'Merge: stable, guaranteed O(n log n), needs extra space. Quick: in-place, faster average, worst O(n²).', 'medium']],
  [], { codeExamples: [{ title: 'Merge sort merge step', code: `void merge(int a[], int l, int m, int r) {
    // Copy halves, merge two sorted arrays into a[l..r]
    int n1 = m-l+1, n2 = r-m;
    int L[n1], R[n2];
    // ... copy, then merge comparing L[i] and R[j]
}`, explanation: 'Divide array, sort halves, merge — O(n log n).' }] }),

  buildTopic('recursion', 'Recursion',
    `Function calls itself with smaller subproblem. Requires base case to stop.

Stack overflow if too deep. Tail recursion: recursive call is last operation — can be optimized to iteration.

Used in tree traversal, factorial, Fibonacci, backtracking.`,
    'Base case + recursive case; stack overflow risk.',
    [['Recursion', 'Technique where function solves problem by calling itself']],
    [['Tail recursion?', 'Recursive call is final operation — compiler can reuse stack frame (iteration equivalent).', 'medium']],
  [], { codeExamples: [{ title: 'Factorial recursive', code: `int fact(int n) {
    if (n <= 1) return 1;      // base case
    return n * fact(n - 1);    // recursive case
}`, explanation: 'Base case n<=1 stops recursion.' }] }),

  buildTopic('greedy', 'Greedy Algorithms',
    `Make locally optimal choice at each step hoping for global optimum.

Works when greedy choice property and optimal substructure hold.

Examples: activity selection, Huffman coding, Dijkstra, Prim/Kruskal MST.`,
    'Local optimal choices; activity selection; Dijkstra.',
    [['Greedy Algorithm', 'Builds solution by choosing best option at each step']],
    [['When greedy fails?', '0/1 knapsack (fractional works). Coin change with arbitrary denominations.', 'medium']],
  [], { codeExamples: [{ title: 'Activity selection (greedy)', code: `// Sort by finish time
// Pick first activity, then next non-overlapping
// Greedy: always pick activity ending earliest`, explanation: 'Earliest finish time maximizes remaining slots.' }] }),

  buildTopic('divide-conquer', 'Divide and Conquer',
    `Three steps: Divide into subproblems, Conquer recursively, Combine results.

Examples: merge sort, quicksort, binary search, Strassen matrix multiply, closest pair of points.`,
    'Divide, solve recursively, combine.',
    [['Divide and Conquer', 'Break problem into smaller subproblems, solve, merge']],
    [['Examples?', 'Merge sort, binary search, FFT, Karatsuba multiplication.', 'easy']],
  []),

  buildTopic('dynamic-programming', 'Dynamic Programming',
    `Optimal substructure + overlapping subproblems.

Memoization: top-down with cache.
Tabulation: bottom-up table fill.

Classic: 0/1 knapsack, LCS, LIS, edit distance, coin change.`,
    'Memoization vs tabulation; knapsack, LCS.',
    [['Dynamic Programming', 'Solve by storing results of overlapping subproblems']],
    [['DP two conditions?', 'Optimal substructure (optimal solution from subproblem solutions) and overlapping subproblems.', 'medium']],
  [], { codeExamples: [{ title: 'Fibonacci tabulation', code: `int fib(int n) {
    if (n <= 1) return n;
    int dp[n+1];
    dp[0]=0; dp[1]=1;
    for (int i=2; i<=n; i++)
        dp[i] = dp[i-1] + dp[i-2];
    return dp[n];
}`, explanation: 'Bottom-up avoids exponential recursion.' },
  { title: '0/1 Knapsack DP', code: `// dp[i][w] = max value using first i items, capacity w
// dp[i][w] = max(dp[i-1][w],
//   dp[i-1][w-wt[i]] + val[i]) if wt[i] <= w`, explanation: 'Take or skip each item — classic DP table.' }] }),

  buildTopic('backtracking', 'Backtracking',
    `Systematic trial: choose, explore, undo if dead end.

Examples: N-Queens, Sudoku solver, permutations, subset sum, rat in maze.

Pruning invalid paths early saves time.`,
    'Try, explore, undo; N-Queens, Sudoku.',
    [['Backtracking', 'Build solution incrementally and abandon paths that fail constraints']],
    [['Backtracking vs DFS?', 'Backtracking explicitly undoes choices (backtracks); DFS is traversal framework.', 'medium']],
  [], { codeExamples: [{ title: 'Generate permutations', code: `void permute(int arr[], int l, int r) {
    if (l == r) { print(arr); return; }
    for (int i = l; i <= r; i++) {
        swap(arr[l], arr[i]);
        permute(arr, l+1, r);  // choose
        swap(arr[l], arr[i]);  // undo (backtrack)
    }
}`, explanation: 'Swap to fix position, recurse, swap back.' }] }),

  buildTopic('graph-algorithms', 'Graph Algorithms',
    `BFS: queue, shortest path unweighted, level order.
DFS: stack/recursion, cycle detect, topological sort.
Topological sort: DAG ordering — course prerequisites.
Dijkstra: shortest path non-negative weights.`,
    'BFS, DFS, topological sort, Dijkstra.',
    [['Topological Sort', 'Linear ordering of DAG vertices respecting edges']],
    [['Dijkstra requirement?', 'Non-negative edge weights. Use Bellman-Ford for negative edges.', 'medium']],
  [], { codeExamples: [{ title: 'Topological sort (Kahn BFS)', code: `// 1. Compute in-degree of all nodes
// 2. Queue nodes with in-degree 0
// 3. Dequeue, add to result, reduce neighbor in-degree
// 4. Enqueue neighbors reaching in-degree 0`, explanation: 'Processes nodes with no unresolved dependencies.' }] }),

  buildTopic('shortest-path', 'Shortest Path',
    `Dijkstra: greedy, O((V+E) log V) with priority queue, non-negative edges.
Bellman-Ford: handles negative edges, detects negative cycle O(VE).
Floyd-Warshall: all pairs O(V³).`,
    'Dijkstra, Bellman-Ford, Floyd-Warshall.',
    [['Dijkstra', 'Single-source shortest path for non-negative weights']],
    [['Negative edges?', 'Bellman-Ford, not Dijkstra.', 'medium']],
  []),

  buildTopic('mst', 'Minimum Spanning Tree',
    `MST: minimum total weight tree connecting all vertices.

Prim: grow tree from vertex, add min edge to tree O(E log V).
Kruskal: sort edges, add if no cycle (Union-Find) O(E log E).

Cut property: min weight edge crossing any cut is in some MST.`,
    'Prim and Kruskal MST algorithms.',
    [['MST', 'Spanning tree with minimum sum of edge weights']],
    [['Prim vs Kruskal?', 'Prim good for dense graphs. Kruskal good for sparse — sort edges + Union-Find.', 'medium']],
  [], { codeExamples: [{ title: 'Kruskal outline', code: `// Sort edges by weight ascending
// For each edge (u,v,w):
//   if find(u) != find(v):
//     unite(u, v); add w to total
// Stop when V-1 edges added`, explanation: 'Union-Find detects cycles.' }] }),
]
