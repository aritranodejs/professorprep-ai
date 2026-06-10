import type { CodingProblem } from '@/types/content'

export const codingProblems: CodingProblem[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'easy',
    category: 'Arrays',
    statement: 'Given an array of integers nums and an integer target, return indices of the two numbers that add up to target. You may assume exactly one solution exists.',
    input: 'nums = [2, 7, 11, 15], target = 9',
    output: '[0, 1] because nums[0] + nums[1] = 2 + 7 = 9',
    explanation: 'Use a hash map to store each number and its index. For each element, check if (target - element) exists in the map.',
    solution: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (seen.count(complement))
            return {seen[complement], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    approaches: [
      { name: 'Brute Force', description: 'Check all pairs with nested loops', complexity: 'O(n²) time, O(1) space' },
      { name: 'Hash Map', description: 'Single pass with complement lookup', complexity: 'O(n) time, O(n) space' },
    ],
    tags: ['array', 'hash-map'],
  },
  {
    id: 'reverse-linked-list',
    title: 'Reverse Linked List',
    difficulty: 'easy',
    category: 'Linked List',
    statement: 'Given the head of a singly linked list, reverse the list and return the reversed list head.',
    input: 'head = [1, 2, 3, 4, 5]',
    output: '[5, 4, 3, 2, 1]',
    explanation: 'Iterate through list, reversing pointers one by one using three pointers: prev, curr, next.',
    solution: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr) {
        ListNode* next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    tags: ['linked-list', 'pointers'],
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'easy',
    category: 'Stack',
    statement: 'Given a string containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid. Open brackets must be closed by the same type in correct order.',
    input: 's = "()[]{}"',
    output: 'true',
    explanation: 'Use a stack. Push opening brackets. On closing bracket, check if top matches. Stack must be empty at end.',
    solution: `bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((c==')' && top!='(') || (c=='}' && top!='{') || (c==']' && top!='['))
                return false;
        }
    }
    return st.empty();
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    tags: ['stack', 'string'],
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    difficulty: 'easy',
    category: 'Searching',
    statement: 'Given a sorted array of integers and a target, return the index of target or -1 if not found.',
    input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
    output: '4',
    explanation: 'Classic binary search: compare target with middle element, eliminate half the search space each step.',
    solution: `int search(vector<int>& nums, int target) {
    int lo = 0, hi = nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    tags: ['binary-search', 'array'],
  },
  {
    id: 'lcs',
    title: 'Longest Common Subsequence',
    difficulty: 'medium',
    category: 'Dynamic Programming',
    statement: 'Given two strings text1 and text2, return the length of their longest common subsequence. A subsequence is formed by deleting some (or no) characters without changing order.',
    input: 'text1 = "abcde", text2 = "ace"',
    output: '3 (subsequence "ace")',
    explanation: 'DP table where dp[i][j] = LCS of first i chars of text1 and first j chars of text2. If chars match, dp[i][j] = 1 + dp[i-1][j-1]; else max of dp[i-1][j] and dp[i][j-1].',
    solution: `int longestCommonSubsequence(string text1, string text2) {
    int m = text1.size(), n = text2.size();
    vector<vector<int>> dp(m+1, vector<int>(n+1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (text1[i-1] == text2[j-1])
                dp[i][j] = 1 + dp[i-1][j-1];
            else
                dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
}`,
    timeComplexity: 'O(m × n)',
    spaceComplexity: 'O(m × n), can optimize to O(min(m,n))',
    tags: ['dynamic-programming', 'string'],
  },
  {
    id: 'merge-sort',
    title: 'Merge Sort Implementation',
    difficulty: 'medium',
    category: 'Sorting',
    statement: 'Implement merge sort to sort an array of integers in ascending order.',
    input: 'arr = [38, 27, 43, 3, 9, 82, 10]',
    output: '[3, 9, 10, 27, 38, 43, 82]',
    explanation: 'Divide array into halves recursively until size 1, then merge sorted halves. Classic divide-and-conquer.',
    solution: `void merge(vector<int>& arr, int l, int m, int r) {
    vector<int> left(arr.begin()+l, arr.begin()+m+1);
    vector<int> right(arr.begin()+m+1, arr.begin()+r+1);
    int i=0, j=0, k=l;
    while (i < left.size() && j < right.size())
        arr[k++] = (left[i] <= right[j]) ? left[i++] : right[j++];
    while (i < left.size()) arr[k++] = left[i++];
    while (j < right.size()) arr[k++] = right[j++];
}
void mergeSort(vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m+1, r);
    merge(arr, l, m, r);
}`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    tags: ['sorting', 'divide-and-conquer'],
  },
  {
    id: 'graph-bfs',
    title: 'BFS Traversal',
    difficulty: 'medium',
    category: 'Graphs',
    statement: 'Given adjacency list representation of an undirected graph and a starting vertex, return BFS traversal order.',
    input: 'Graph: 0-1, 0-2, 1-3, Start: 0',
    output: '[0, 1, 2, 3]',
    explanation: 'Use queue. Mark visited, enqueue start, dequeue and enqueue unvisited neighbors level by level.',
    solution: `vector<int> bfs(vector<vector<int>>& adj, int start) {
    int n = adj.size();
    vector<bool> visited(n, false);
    vector<int> result;
    queue<int> q;
    q.push(start);
    visited[start] = true;
    while (!q.empty()) {
        int node = q.front(); q.pop();
        result.push_back(node);
        for (int neighbor : adj[node])
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
    }
    return result;
}`,
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    tags: ['graph', 'bfs', 'queue'],
  },
  {
    id: 'dijkstra',
    title: 'Dijkstra Shortest Path',
    difficulty: 'hard',
    category: 'Graphs',
    statement: 'Given a weighted directed graph with non-negative edges and a source vertex, find shortest distances to all vertices.',
    input: 'Graph with edges and source node 0',
    output: 'Array of shortest distances from source',
    explanation: 'Greedy algorithm using priority queue (min-heap). Relax edges from vertex with minimum tentative distance.',
    solution: `vector<int> dijkstra(vector<vector<pair<int,int>>>& adj, int src) {
    int n = adj.size();
    vector<int> dist(n, INT_MAX);
    dist[src] = 0;
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u])
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
    }
    return dist;
}`,
    timeComplexity: 'O((V + E) log V) with binary heap',
    spaceComplexity: 'O(V)',
    tags: ['graph', 'shortest-path', 'greedy'],
  },
]
