import { useState } from "react";

const chapters = [
  {
    id: 1,
    title: "Arrays & Strings",
    desc: "Master the foundation — contiguous memory, indexing, two pointers, and sliding windows.",
    icon: "📊",
    difficulty: "Easy",
    xp: 25,
    subtitle: "Master the foundation of all data structures",
    content: {
      whatIs: {
        title: "What is an Array?",
        body: "Imagine you have a <b>row of numbered partitions</b> — Partition 0, Partition 1, etc. Each can hold one element, and you can instantly access any location if you know its index. That's exactly what an array is!",
      },
      complexity: [
        { op: "Access by index", time: "O(1)", color: "#22c55e", why: "Direct jump via math calculation" },
        { op: "Search/Insert (unsorted)", time: "O(n)", color: "#f59e0b", why: "Must shift elements or search sequentially" },
        { op: "Insert at end (amortized)", time: "O(1)", color: "#22c55e", why: "Dynamic arrays double capacity" },
        { op: "Delete at index", time: "O(n)", color: "#f59e0b", why: "Must shift remaining elements left" },
      ],
      visualizerTitle: "Visualizer: Array Operations",
      visualizerData: [42, 17, 89, 3, 56, 71, 28],
      keyPatterns: [
        { name: "Two Pointers", desc: "Use left & right pointers moving inward to solve problems in O(n).", example: "Pair sum, reverse array" },
        { name: "Sliding Window", desc: "Maintain a window of elements and slide it across the array.", example: "Max subarray, longest substring" },
        { name: "Prefix Sum", desc: "Precompute cumulative sums for O(1) range queries.", example: "Range sum queries" },
      ],
    },
  },
  {
    id: 2,
    title: "Linked Lists",
    desc: "Navigate nodes and pointers — insertion, deletion, reversal, and cycle detection.",
    icon: "🔗",
    difficulty: "Easy",
    xp: 25,
    subtitle: "Navigate nodes and pointers efficiently",
    content: {
      whatIs: {
        title: "What is a Linked List?",
        body: "A <b>Linked List</b> is a sequence of nodes where each node holds data and a reference (pointer) to the next node. Unlike arrays, elements are not stored contiguously in memory — they're scattered and connected by pointers.",
      },
      complexity: [
        { op: "Access by index", time: "O(n)", color: "#f59e0b", why: "Must traverse from head" },
        { op: "Insert at head", time: "O(1)", color: "#22c55e", why: "Just update the head pointer" },
        { op: "Insert at tail", time: "O(n)", color: "#f59e0b", why: "Must traverse to find tail" },
        { op: "Delete a node", time: "O(1)", color: "#22c55e", why: "Update prev.next pointer (if node known)" },
      ],
      visualizerTitle: "Visualizer: Linked List Traversal",
      visualizerData: [10, 25, 38, 47, 62, 81],
      keyPatterns: [
        { name: "Fast & Slow Pointers", desc: "Two pointers at different speeds to detect cycles.", example: "Cycle detection, middle node" },
        { name: "Reversal", desc: "In-place reversal using prev, curr, next pointers.", example: "Reverse linked list, palindrome check" },
        { name: "Dummy Node", desc: "Use a sentinel head node to simplify edge cases.", example: "Merge sorted lists, remove nth node" },
      ],
    },
  },
  {
    id: 3,
    title: "Stacks & Queues",
    desc: "LIFO and FIFO — the workhorses behind parsing, BFS, and function calls.",
    icon: "📚",
    difficulty: "Easy",
    xp: 10,
    subtitle: "LIFO and FIFO — powerful linear structures",
    content: {
      whatIs: {
        title: "What are Stacks & Queues?",
        body: "A <b>Stack</b> follows Last-In-First-Out (LIFO) — like a stack of plates. A <b>Queue</b> follows First-In-First-Out (FIFO) — like a line at a store. Both are fundamental for many algorithms.",
      },
      complexity: [
        { op: "Stack Push/Pop", time: "O(1)", color: "#22c55e", why: "Operations only at the top" },
        { op: "Queue Enqueue/Dequeue", time: "O(1)", color: "#22c55e", why: "Operations at head or tail" },
        { op: "Peek (top/front)", time: "O(1)", color: "#22c55e", why: "Direct access without removal" },
        { op: "Search", time: "O(n)", color: "#f59e0b", why: "Must pop/dequeue to search" },
      ],
      visualizerTitle: "Visualizer: Stack & Queue",
      visualizerData: [5, 12, 30, 45, 60, 75],
      keyPatterns: [
        { name: "Monotonic Stack", desc: "Maintain a stack in increasing/decreasing order.", example: "Next greater element, histogram area" },
        { name: "BFS with Queue", desc: "Level-by-level traversal using a queue.", example: "Shortest path, level order traversal" },
        { name: "Balanced Parentheses", desc: "Use a stack to match opening/closing brackets.", example: "Valid parentheses, calculator" },
      ],
    },
  },
  {
    id: 4,
    title: "Hash Maps & Sets",
    desc: "O(1) lookups — hashing, collision handling, and frequency counting.",
    icon: "🗺️",
    difficulty: "Medium",
    xp: 25,
    subtitle: "O(1) lookups with hashing magic",
    content: {
      whatIs: {
        title: "What is a Hash Map?",
        body: "A <b>Hash Map</b> stores key-value pairs and uses a hash function to compute an index for each key. This gives near-constant time lookups, insertions, and deletions — the secret weapon of most interview solutions.",
      },
      complexity: [
        { op: "Get / Put", time: "O(1)", color: "#22c55e", why: "Hash function maps key to index directly" },
        { op: "Delete", time: "O(1)", color: "#22c55e", why: "Direct index access then remove" },
        { op: "Worst case (collision)", time: "O(n)", color: "#ef4444", why: "All keys hash to same bucket" },
        { op: "Iteration", time: "O(n)", color: "#f59e0b", why: "Must visit all buckets" },
      ],
      visualizerTitle: "Visualizer: Hash Buckets",
      visualizerData: [7, 14, 21, 28, 35, 42, 49],
      keyPatterns: [
        { name: "Frequency Count", desc: "Count occurrences of elements with a map.", example: "Two sum, anagram check" },
        { name: "Grouping", desc: "Group elements by a computed key.", example: "Group anagrams, word frequency" },
        { name: "Complement Lookup", desc: "Store what you need, look it up as you go.", example: "Two sum, subarray sum equals K" },
      ],
    },
  },
  {
    id: 5,
    title: "Trees",
    desc: "Binary search trees, traversals, balancing — the core of hierarchical data.",
    icon: "🌳",
    difficulty: "Medium",
    xp: 25,
    subtitle: "Hierarchical data at its finest",
    content: {
      whatIs: {
        title: "What is a Tree?",
        body: "A <b>Tree</b> is a hierarchical data structure with a root node and children nodes. A <b>Binary Search Tree (BST)</b> maintains the property that left child < parent < right child, enabling efficient search, insert, and delete.",
      },
      complexity: [
        { op: "BST Search/Insert/Delete", time: "O(h)", color: "#22c55e", why: "h = height, O(log n) balanced" },
        { op: "Inorder/Preorder/Postorder", time: "O(n)", color: "#f59e0b", why: "Visit every node once" },
        { op: "Level Order (BFS)", time: "O(n)", color: "#f59e0b", why: "Visit every node once" },
        { op: "Skewed tree operations", time: "O(n)", color: "#ef4444", why: "Degrades to linked list" },
      ],
      visualizerTitle: "Visualizer: Tree Traversal",
      visualizerData: [50, 30, 70, 20, 40, 60, 80],
      keyPatterns: [
        { name: "DFS Traversal", desc: "Recursively visit left, root, right (inorder).", example: "BST validation, kth smallest" },
        { name: "Level Order BFS", desc: "Use a queue to process nodes level by level.", example: "Max depth, right side view" },
        { name: "Path Problems", desc: "Track running sum or path as you recurse.", example: "Path sum, diameter of tree" },
      ],
    },
  },
  {
    id: 6,
    title: "Heaps & Priority Queues",
    desc: "Efficiently find min/max — heap property, heapify, and top-K problems.",
    icon: "⛰️",
    difficulty: "Medium",
    xp: 25,
    subtitle: "Always know the min or max in O(1)",
    content: {
      whatIs: {
        title: "What is a Heap?",
        body: "A <b>Heap</b> is a complete binary tree where the parent is always greater (max-heap) or smaller (min-heap) than its children. It's implemented as an array and powers the Priority Queue — always giving you the most important element first.",
      },
      complexity: [
        { op: "Get min/max", time: "O(1)", color: "#22c55e", why: "Root always holds extreme value" },
        { op: "Insert", time: "O(log n)", color: "#22c55e", why: "Bubble up to restore heap property" },
        { op: "Remove min/max", time: "O(log n)", color: "#22c55e", why: "Sink down after removing root" },
        { op: "Build heap from array", time: "O(n)", color: "#22c55e", why: "Heapify from bottom up" },
      ],
      visualizerTitle: "Visualizer: Min Heap",
      visualizerData: [1, 3, 6, 5, 9, 8, 7],
      keyPatterns: [
        { name: "Top K Elements", desc: "Use a min-heap of size K to find K largest.", example: "Kth largest, K frequent elements" },
        { name: "Merge K Sorted", desc: "Use a heap to always pick the smallest element.", example: "Merge K sorted lists/arrays" },
        { name: "Sliding Window Max", desc: "Use a max-heap with lazy deletion.", example: "Sliding window maximum" },
      ],
    },
  },
  {
    id: 7,
    title: "Sorting Algorithms",
    desc: "The grand showdown — bubble, selection, insertion, merge, quick, and heap sort.",
    icon: "📈",
    difficulty: "Hard",
    xp: 50,
    subtitle: "The grand algorithmic showdown",
    content: {
      whatIs: {
        title: "Why Learn Sorting?",
        body: "Sorting is foundational — nearly every complex algorithm either sorts data first or depends on sorted order. Understanding <b>comparison-based sorts</b> (O(n log n) lower bound) vs <b>non-comparison sorts</b> (O(n) possible) is essential for interviews.",
      },
      complexity: [
        { op: "Merge Sort", time: "O(n log n)", color: "#22c55e", why: "Stable, divide and conquer — always O(n log n)" },
        { op: "Quick Sort (avg)", time: "O(n log n)", color: "#22c55e", why: "Partition around pivot — fast in practice" },
        { op: "Quick Sort (worst)", time: "O(n²)", color: "#ef4444", why: "Already sorted array with bad pivot" },
        { op: "Heap Sort", time: "O(n log n)", color: "#22c55e", why: "Build heap, extract max n times" },
      ],
      visualizerTitle: "Visualizer: Merge Sort",
      visualizerData: [64, 34, 25, 12, 22, 11, 90],
      keyPatterns: [
        { name: "Divide & Conquer", desc: "Split, sort halves, merge — Merge Sort.", example: "Count inversions, merge K sorted" },
        { name: "Partition", desc: "Partition array around pivot — Quick Sort.", example: "Kth largest element (quick select)" },
        { name: "Custom Comparator", desc: "Sort by custom rules for interview problems.", example: "Sort by frequency, largest number" },
      ],
    },
  },
  {
    id: 8,
    title: "Graph Algorithms",
    desc: "Explore networks — BFS, DFS, shortest paths, cycles, and topological order.",
    icon: "🕸️",
    difficulty: "Hard",
    xp: 50,
    subtitle: "Conquer networks and relationships",
    content: {
      whatIs: {
        title: "What is a Graph?",
        body: "A <b>Graph</b> is a collection of nodes (vertices) and edges connecting them. Graphs can be directed/undirected, weighted/unweighted. They model real-world networks like social media, maps, and dependencies.",
      },
      complexity: [
        { op: "BFS / DFS", time: "O(V+E)", color: "#22c55e", why: "Visit each vertex and edge once" },
        { op: "Dijkstra's Shortest Path", time: "O((V+E) log V)", color: "#f59e0b", why: "Uses priority queue for greedy selection" },
        { op: "Topological Sort", time: "O(V+E)", color: "#22c55e", why: "DFS or Kahn's BFS-based algorithm" },
        { op: "Union Find", time: "O(α(n)) ≈ O(1)", color: "#22c55e", why: "Nearly constant with path compression" },
      ],
      visualizerTitle: "Visualizer: BFS Traversal",
      visualizerData: [1, 2, 3, 4, 5, 6],
      keyPatterns: [
        { name: "BFS for Shortest Path", desc: "Unweighted shortest path using a queue.", example: "Word ladder, 0-1 matrix" },
        { name: "DFS for Connectivity", desc: "Explore connected components recursively.", example: "Number of islands, clone graph" },
        { name: "Topological Sort", desc: "Order tasks respecting dependencies.", example: "Course schedule, alien dictionary" },
      ],
    },
  },
  {
    id: 9,
    title: "Dynamic Programming",
    desc: "Solve overlapping subproblems — memoization, tabulation, and famous DP patterns.",
    icon: "🧩",
    difficulty: "Hard",
    xp: 50,
    subtitle: "Break big problems into smaller ones",
    content: {
      whatIs: {
        title: "What is Dynamic Programming?",
        body: "<b>Dynamic Programming (DP)</b> solves problems by breaking them into overlapping subproblems and storing results to avoid recomputation. The two key properties: <b>optimal substructure</b> and <b>overlapping subproblems</b>.",
      },
      complexity: [
        { op: "1D DP (Fibonacci, Climb Stairs)", time: "O(n)", color: "#22c55e", why: "One state variable, linear scan" },
        { op: "2D DP (Grid, LCS)", time: "O(m×n)", color: "#f59e0b", why: "Two state variables, fill table" },
        { op: "Knapsack variants", time: "O(n×W)", color: "#f59e0b", why: "Items × capacity table" },
        { op: "Interval DP", time: "O(n³)", color: "#ef4444", why: "Try every possible split point" },
      ],
      visualizerTitle: "Visualizer: DP Table",
      visualizerData: [0, 1, 1, 2, 3, 5, 8],
      keyPatterns: [
        { name: "Top-Down (Memoization)", desc: "Recursion + cache. Add memo map to recursive solution.", example: "Fibonacci, longest palindrome" },
        { name: "Bottom-Up (Tabulation)", desc: "Fill a table iteratively from base cases.", example: "Coin change, edit distance" },
        { name: "State Compression", desc: "Identify what info you truly need at each step.", example: "House robber, stock buy/sell" },
      ],
    },
  },
  {
    id: 10,
    title: "Backtracking",
    desc: "Explore all possibilities — N-Queens, Sudoku, and permutation trees.",
    icon: "↩️",
    difficulty: "Hard",
    xp: 50,
    subtitle: "Explore all possibilities systematically",
    content: {
      whatIs: {
        title: "What is Backtracking?",
        body: "<b>Backtracking</b> is an algorithmic technique that builds solutions incrementally and abandons (backtracks) a solution as soon as it determines it cannot lead to a valid answer. It's essentially a pruned brute force — smarter exhaustive search.",
      },
      complexity: [
        { op: "Permutations", time: "O(n!)", color: "#ef4444", why: "n choices, then n-1, then n-2..." },
        { op: "Subsets", time: "O(2ⁿ)", color: "#ef4444", why: "Each element is either included or not" },
        { op: "N-Queens", time: "O(n!)", color: "#ef4444", why: "Place queen in n cols, prune bad placements" },
        { op: "With pruning", time: "Much faster", color: "#22c55e", why: "Prune branches early — huge speedup" },
      ],
      visualizerTitle: "Visualizer: Decision Tree",
      visualizerData: [1, 2, 3, 4, 5, 6],
      keyPatterns: [
        { name: "Choose/Explore/Unchoose", desc: "The 3-step template for all backtracking.", example: "Permutations, combinations, subsets" },
        { name: "Constraint Pruning", desc: "Check constraints before recursing deeper.", example: "N-Queens, Sudoku solver" },
        { name: "Deduplication", desc: "Sort + skip duplicates to avoid repeated subsets.", example: "Subsets II, combination sum II" },
      ],
    },
  },
  {
    id: 11,
    title: "Tries & Advanced Trees",
    desc: "Prefix trees, autocomplete, and segment trees for range queries.",
    icon: "🔤",
    difficulty: "Medium",
    xp: 50,
    subtitle: "Prefix trees and range-query powerhouses",
    content: {
      whatIs: {
        title: "What is a Trie?",
        body: "A <b>Trie</b> (prefix tree) is a tree where each node represents a character. Words are stored along root-to-leaf paths. Tries enable O(L) word insertion/search where L is the word length — far faster than hash maps for prefix-based queries.",
      },
      complexity: [
        { op: "Trie Insert/Search", time: "O(L)", color: "#22c55e", why: "L = length of word, traverse one node per char" },
        { op: "Prefix search (startsWith)", time: "O(L)", color: "#22c55e", why: "Same as search, stop at prefix end" },
        { op: "Segment Tree Query/Update", time: "O(log n)", color: "#22c55e", why: "Binary tree over array ranges" },
        { op: "Segment Tree Build", time: "O(n)", color: "#22c55e", why: "Build from leaves up" },
      ],
      visualizerTitle: "Visualizer: Trie Structure",
      visualizerData: [3, 6, 9, 12, 15, 18, 21],
      keyPatterns: [
        { name: "Autocomplete", desc: "Store words in trie, collect all words from a prefix node.", example: "Search suggestions, word filter" },
        { name: "Word Search", desc: "Use trie to prune DFS on a board.", example: "Word search II (Boggle)" },
        { name: "Range Queries", desc: "Segment tree for sum/min/max over ranges.", example: "Range sum query, lazy propagation" },
      ],
    },
  },
  {
    id: 12,
    title: "Company Interview Strategies",
    desc: "Master the meta-game — FAANG patterns, frameworks, and a 30-day study plan.",
    icon: "🎯",
    difficulty: "Easy",
    xp: 50,
    subtitle: "Master the meta-game and ace FAANG interviews",
    content: {
      whatIs: {
        title: "The Interview Meta-Game",
        body: "Technical interviews test more than coding — they test <b>communication, problem-solving approach, and culture fit</b>. Use the <b>UMPIRE framework</b>: Understand → Match → Plan → Implement → Review → Evaluate.",
      },
      complexity: [
        { op: "Clarify the problem", time: "2-3 min", color: "#22c55e", why: "Never assume — ask about edge cases" },
        { op: "Design brute force", time: "2-3 min", color: "#22c55e", why: "Show your thinking before optimizing" },
        { op: "Optimize solution", time: "10-15 min", color: "#f59e0b", why: "Discuss time/space tradeoffs aloud" },
        { op: "Code + test", time: "15-20 min", color: "#22c55e", why: "Write clean code with test cases" },
      ],
      visualizerTitle: "Visualizer: 30-Day Study Plan",
      visualizerData: [7, 14, 21, 28, 30, 30, 30],
      keyPatterns: [
        { name: "FAANG Patterns", desc: "Each company favors certain topics: Google = graphs, Meta = arrays.", example: "Research company-specific patterns" },
        { name: "Behavioral STAR", desc: "Situation, Task, Action, Result — structure your stories.", example: "Leadership, conflict, failure stories" },
        { name: "Time Management", desc: "Strict 45-min simulation with a timer. Practice daily.", example: "Mock interviews, LeetCode contests" },
      ],
    },
  },
  {
    id: 13,
    title: "Top 150 Must-Solve Patterns",
    desc: "The ultimate list of 150 LeetCode & interview questions with comprehensive Java solutions and complexity analysis.",
    icon: "🔥",
    difficulty: "Hard",
    xp: 150,
    subtitle: "The ultimate interview problem collection",
    content: {
      whatIs: {
        title: "The Top 150 Blueprint",
        body: "These <b>150 carefully curated problems</b> cover every pattern tested at top companies. Each problem is chosen because it represents a <b>pattern family</b> — master the pattern and you can solve dozens of variations.",
      },
      complexity: [
        { op: "Easy (50 problems)", time: "~30 min each", color: "#22c55e", why: "Foundation patterns — must be automatic" },
        { op: "Medium (80 problems)", time: "~45 min each", color: "#f59e0b", why: "Core interview difficulty — main focus" },
        { op: "Hard (20 problems)", time: "~60 min each", color: "#ef4444", why: "Stretch goals for senior roles" },
        { op: "Total practice time", time: "~120 hours", color: "#8b5cf6", why: "Invest this and you'll be interview-ready" },
      ],
      visualizerTitle: "Visualizer: Problem Distribution",
      visualizerData: [50, 80, 20, 150, 120, 75, 45],
      keyPatterns: [
        { name: "Sliding Window (10 Qs)", desc: "Fixed and variable window problems.", example: "Longest substring, min window" },
        { name: "Two Pointers (15 Qs)", desc: "Left-right convergence problems.", example: "3Sum, container with most water" },
        { name: "DP Patterns (30 Qs)", desc: "All major DP paradigms covered.", example: "Knapsack, LCS, LIS, grid DP" },
      ],
    },
  },
];

const DIFF_LIGHT = {
  Easy:   { bg: "#dcfce7", text: "#15803d" },
  Medium: { bg: "#fef3c7", text: "#92400e" },
  Hard:   { bg: "#fee2e2", text: "#991b1b" },
};
const DIFF_DARK = {
  Easy:   { bg: "#14532d", text: "#86efac" },
  Medium: { bg: "#451a03", text: "#fcd34d" },
  Hard:   { bg: "#450a0a", text: "#fca5a5" },
};

function DiffBadge({ difficulty, dark }) {
  const m = dark ? DIFF_DARK[difficulty] : DIFF_LIGHT[difficulty];
  return (
    <span style={{ background: m?.bg || "#e4e4e7", color: m?.text || "#52525b", borderRadius: 6, padding: "2px 10px", fontSize: 12, fontWeight: 600 }}>
      {difficulty}
    </span>
  );
}

// ── Chapter Detail View (matches screenshot) ──
function ChapterDetailView({ chapter, dark, completedChapters, toggleComplete, onBack }) {
  const [highlightedBar, setHighlightedBar] = useState(null);
  const [animatingOp, setAnimatingOp] = useState(null);

  const bg       = dark ? "#0f0f13" : "#f5f5fa";
  const cardBg   = dark ? "#1c1c24" : "#ffffff";
  const textMain = dark ? "#f1f1f5" : "#18181b";
  const textMuted= dark ? "#71717a" : "#71717a";
  const border   = dark ? "#2e2e3a" : "#e4e4e7";
  const done = completedChapters.has(chapter.id);

  const maxVal = Math.max(...chapter.content.visualizerData);

  return (
    <div style={{ flex: 1, overflowY: "auto", background: bg, display: "flex", flexDirection: "column" }}>
      {/* Sticky top nav */}
      <div style={{
        padding: "14px 32px", borderBottom: `1px solid ${border}`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: cardBg, position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontWeight: 700, fontSize: 17, color: textMain }}>
            {chapter.title}
          </span>
          <DiffBadge difficulty={chapter.difficulty} dark={dark} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={() => toggleComplete(chapter)}
            style={{
              padding: "8px 18px", borderRadius: 9, border: "none",
              background: done ? (dark ? "#14532d" : "#dcfce7") : "linear-gradient(135deg,#6366f1,#8b5cf6)",
              color: done ? "#22c55e" : "#fff",
              fontWeight: 700, fontSize: 13.5, cursor: "pointer", transition: "all 0.2s",
            }}>
            {done ? "✓ Completed" : "Mark Complete"}
          </button>
          <button onClick={onBack}
            style={{ background: dark ? "#27272f" : "#f4f4f5", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, color: textMuted, cursor: "pointer", fontWeight: 600 }}>
            ← Back
          </button>
        </div>
      </div>

      {/* Chapter Header */}
      <div style={{ padding: "36px 32px 8px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 8 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 16,
            background: "linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 32, flexShrink: 0, boxShadow: "0 4px 16px rgba(99,102,241,0.25)",
          }}>
            {chapter.icon}
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 30, fontWeight: 800, color: textMain, letterSpacing: -0.5 }}>
              Chapter {chapter.id}: {chapter.title}
            </h1>
            <p style={{ margin: "6px 0 0", color: textMuted, fontSize: 15 }}>{chapter.subtitle}</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16, marginBottom: 4 }}>
          <DiffBadge difficulty={chapter.difficulty} dark={dark} />
          <span style={{ background: dark ? "#1e1b4b" : "#ede9fe", color: "#8b5cf6", borderRadius: 6, padding: "2px 10px", fontSize: 12, fontWeight: 600 }}>+{chapter.xp} XP</span>
        </div>
      </div>

      <div style={{ padding: "16px 32px 48px", display: "flex", flexDirection: "column", gap: 20, maxWidth: 1000, width: "100%", boxSizing: "border-box" }}>

        {/* What Is Section */}
        <div style={{ background: cardBg, borderRadius: 14, border: `1px solid ${border}`, padding: "24px 28px" }}>
          <h2 style={{ margin: "0 0 14px", fontSize: 17, fontWeight: 700, color: textMain, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>📦</span> {chapter.content.whatIs.title}
          </h2>
          <p style={{ margin: 0, color: textMuted, fontSize: 15, lineHeight: 1.75 }}
            dangerouslySetInnerHTML={{ __html: chapter.content.whatIs.body }} />
        </div>

        {/* Time Complexity Table */}
        <div style={{ background: cardBg, borderRadius: 14, border: `1px solid ${border}`, padding: "24px 28px" }}>
          <h2 style={{ margin: "0 0 18px", fontSize: 17, fontWeight: 700, color: textMain, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>⏱️</span> Time Complexity Summary
          </h2>
          <div style={{ borderRadius: 10, overflow: "hidden", border: `1px solid ${border}` }}>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 120px 1fr",
              background: dark ? "#27272f" : "#f9f9fb",
              padding: "10px 20px", borderBottom: `1px solid ${border}`,
            }}>
              <span style={{ fontWeight: 700, fontSize: 13, color: textMuted }}>Operation</span>
              <span style={{ fontWeight: 700, fontSize: 13, color: textMuted }}>Time</span>
              <span style={{ fontWeight: 700, fontSize: 13, color: textMuted }}>Why?</span>
            </div>
            {chapter.content.complexity.map((row, i) => (
              <div key={i}
                onClick={() => setAnimatingOp(i === animatingOp ? null : i)}
                style={{
                  display: "grid", gridTemplateColumns: "1fr 120px 1fr",
                  padding: "13px 20px",
                  borderBottom: i < chapter.content.complexity.length - 1 ? `1px solid ${border}` : "none",
                  background: animatingOp === i ? (dark ? "#27272f" : "#f5f3ff") : "transparent",
                  cursor: "pointer", transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { if (animatingOp !== i) e.currentTarget.style.background = dark ? "#1e1e28" : "#fafafa"; }}
                onMouseLeave={(e) => { if (animatingOp !== i) e.currentTarget.style.background = "transparent"; }}>
                <span style={{ fontSize: 14, color: textMain, fontWeight: 500 }}>{row.op}</span>
                <span style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  background: row.color + "22", color: row.color,
                  borderRadius: 6, padding: "3px 10px", fontSize: 12.5, fontWeight: 700, width: "fit-content",
                }}>
                  {row.time}
                </span>
                <span style={{ fontSize: 13.5, color: textMuted }}>{row.why}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visualizer */}
        <div style={{ background: cardBg, borderRadius: 14, border: `1px solid ${border}`, padding: "24px 28px" }}>
          <h2 style={{ margin: "0 0 20px", fontSize: 17, fontWeight: 700, color: textMain, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>🔧</span> {chapter.content.visualizerTitle}
          </h2>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 120, padding: "0 8px" }}>
            {chapter.content.visualizerData.map((val, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}
                onMouseEnter={() => setHighlightedBar(i)}
                onMouseLeave={() => setHighlightedBar(null)}
                onClick={() => setHighlightedBar(i === highlightedBar ? null : i)}>
                <span style={{
                  fontSize: 11.5, fontWeight: 700, color: highlightedBar === i ? "#6366f1" : textMuted,
                  transition: "color 0.15s",
                }}>{val}</span>
                <div style={{
                  width: "100%", borderRadius: "5px 5px 0 0",
                  height: `${(val / maxVal) * 80}px`,
                  background: highlightedBar === i
                    ? "linear-gradient(180deg,#6366f1,#8b5cf6)"
                    : (dark ? "#2e2e3a" : "#e4e4e7"),
                  transition: "all 0.2s ease",
                  transform: highlightedBar === i ? "scaleY(1.05)" : "scaleY(1)",
                  transformOrigin: "bottom",
                  boxShadow: highlightedBar === i ? "0 0 12px rgba(99,102,241,0.35)" : "none",
                }} />
              </div>
            ))}
          </div>
          <p style={{ margin: "14px 0 0", color: textMuted, fontSize: 12.5 }}>
            💡 Hover or click a bar to highlight it. Each bar represents an element in the data structure.
          </p>
        </div>

        {/* Key Patterns */}
        <div style={{ background: cardBg, borderRadius: 14, border: `1px solid ${border}`, padding: "24px 28px" }}>
          <h2 style={{ margin: "0 0 18px", fontSize: 17, fontWeight: 700, color: textMain, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>🔑</span> Key Patterns to Master
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {chapter.content.keyPatterns.map((p, i) => (
              <div key={i} style={{
                borderRadius: 10, border: `1px solid ${border}`,
                padding: "16px 18px",
                background: dark ? "#16161e" : "#fafafa",
                display: "flex", gap: 14, alignItems: "flex-start",
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                  background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontWeight: 800, fontSize: 14,
                }}>
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14.5, color: textMain, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ color: textMuted, fontSize: 13.5, lineHeight: 1.6, marginBottom: 6 }}>{p.desc}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#8b5cf6", background: dark ? "#1e1b4b" : "#ede9fe", borderRadius: 4, padding: "2px 8px" }}>
                      EXAMPLES
                    </span>
                    <span style={{ fontSize: 12.5, color: textMuted }}>{p.example}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Complete CTA */}
        <div style={{
          background: done
            ? (dark ? "#14532d22" : "#f0fdf4")
            : "linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%)",
          borderRadius: 14,
          border: done ? `1px solid #22c55e` : "none",
          padding: "28px 32px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 16,
        }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: done ? "#22c55e" : "#fff", marginBottom: 4 }}>
              {done ? "✓ Chapter Completed!" : `Complete this chapter for +${chapter.xp} XP`}
            </div>
            <div style={{ color: done ? (dark ? "#86efac" : "#15803d") : "rgba(255,255,255,0.75)", fontSize: 14 }}>
              {done ? "Great work! Move on to the next chapter." : "Mark it done when you feel confident with the material."}
            </div>
          </div>
          <button
            onClick={() => toggleComplete(chapter)}
            style={{
              padding: "12px 28px", borderRadius: 10, border: done ? "2px solid #22c55e" : "2px solid rgba(255,255,255,0.3)",
              background: done ? "transparent" : "rgba(255,255,255,0.15)",
              color: done ? "#22c55e" : "#fff",
              fontWeight: 700, fontSize: 15, cursor: "pointer", backdropFilter: "blur(4px)",
              transition: "all 0.2s",
            }}>
            {done ? "✕ Unmark" : "✓ Mark as Complete"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default function DSAMasteryDashboard() {
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filter, setFilter] = useState("All");
  const [activeChapter, setActiveChapter] = useState(null);    // for modal (old)
  const [openChapter, setOpenChapter] = useState(null);         // for full detail view
  const [completedChapters, setCompletedChapters] = useState(new Set());
  const [interviewMode, setInterviewMode] = useState(false);
  const [toast, setToast] = useState(null);

  const totalXP = [...completedChapters].reduce((sum, id) => {
    const ch = chapters.find((c) => c.id === id);
    return sum + (ch?.xp || 0);
  }, 0);
  const maxXP = 435;
  const progressPct = Math.min((totalXP / maxXP) * 100, 100);
  const level = Math.floor(totalXP / 100) + 1;

  const filteredChapters =
    filter === "All" ? chapters : chapters.filter((ch) => ch.difficulty === filter);

  const bg       = dark ? "#0f0f13" : "#f5f5fa";
  const cardBg   = dark ? "#1c1c24" : "#ffffff";
  const sideBg   = dark ? "#16161e" : "#ffffff";
  const textMain = dark ? "#f1f1f5" : "#18181b";
  const textMuted= dark ? "#71717a" : "#71717a";
  const border   = dark ? "#2e2e3a" : "#e4e4e7";
  const inputBg  = dark ? "#27272f" : "#f4f4f5";

  const showToast = (msg, color = "#6366f1") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 2500);
  };

  const toggleComplete = (ch) => {
    const next = new Set(completedChapters);
    if (next.has(ch.id)) {
      next.delete(ch.id);
      showToast(`Ch.${ch.id} marked incomplete`, "#71717a");
    } else {
      next.add(ch.id);
      showToast(`+${ch.xp} XP earned! Ch.${ch.id} complete 🎉`, "#22c55e");
    }
    setCompletedChapters(next);
  };

  const handleSidebarClick = (ch) => {
    setOpenChapter(ch);
    setActiveChapter(null);
  };

  // If a chapter is open in detail view, show it
  if (openChapter) {
    return (
      <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: dark ? "#0f0f13" : "#f5f5fa", color: dark ? "#f1f1f5" : "#18181b", overflow: "hidden", position: "relative" }}>
        {toast && (
          <div style={{
            position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)",
            background: toast.color, color: "#fff", padding: "10px 24px", borderRadius: 10,
            fontWeight: 600, fontSize: 14, zIndex: 9999,
            boxShadow: "0 4px 20px rgba(0,0,0,0.18)", whiteSpace: "nowrap",
          }}>
            {toast.msg}
          </div>
        )}

        {/* Sidebar in detail view */}
        <aside style={{
          width: sidebarOpen ? 268 : 0, minWidth: sidebarOpen ? 268 : 0,
          background: sideBg, borderRight: `1px solid ${border}`,
          display: "flex", flexDirection: "column",
          transition: "all 0.25s cubic-bezier(.4,0,.2,1)", overflow: "hidden",
        }}>
          <div style={{ padding: "18px 20px 14px", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 17, flexShrink: 0 }}>D</div>
            <span style={{ fontWeight: 700, fontSize: 17 }}>
              <span style={{ color: textMain }}>DSA </span>
              <span style={{ color: "#8b5cf6" }}>Mastery</span>
            </span>
          </div>
          <div style={{ padding: "12px 16px 4px" }}>
            <button onClick={() => setOpenChapter(null)}
              style={{ background: inputBg, border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: textMain, cursor: "pointer", width: "100%", textAlign: "left" }}>
              ← Back to Tracks
            </button>
          </div>
          <div style={{ padding: "12px 20px 6px", fontSize: 13 }}>🔥 1 day streak</div>
          <div style={{ padding: "0 20px 14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
              <span style={{ color: textMuted }}>Level {level}</span>
              <span style={{ color: "#8b5cf6", fontWeight: 700 }}>{totalXP} / {maxXP} XP</span>
            </div>
            <div style={{ height: 6, background: dark ? "#2e2e3a" : "#e4e4e7", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ width: `${progressPct}%`, height: "100%", background: "linear-gradient(90deg,#6366f1,#8b5cf6)", borderRadius: 99, transition: "width 0.5s ease" }} />
            </div>
          </div>
          <div style={{ padding: "0 12px", flex: 1, overflowY: "auto" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: textMuted, letterSpacing: 1, padding: "0 8px 8px" }}>CHAPTERS</div>
            {chapters.map((ch) => {
              const done = completedChapters.has(ch.id);
              const active = openChapter?.id === ch.id;
              return (
                <div key={ch.id} onClick={() => setOpenChapter(ch)}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "9px 10px", borderRadius: 8, cursor: "pointer", fontSize: 13.5, marginBottom: 2,
                    background: active ? (dark ? "#2e2e3a" : "#ede9fe") : "transparent",
                    color: active ? "#6366f1" : textMain, fontWeight: active ? 600 : 400, transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = dark ? "#27272f" : "#f4f4f5"; }}
                  onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                  <span>{ch.icon} {ch.title}</span>
                  <span style={{
                    width: 9, height: 9, borderRadius: "50%", flexShrink: 0,
                    background: done ? "#22c55e" : "transparent",
                    border: done ? "2px solid #22c55e" : `2px solid ${border}`,
                    display: "inline-block", transition: "all 0.2s",
                  }} />
                </div>
              );
            })}
          </div>
          <div style={{ padding: "12px 20px", fontSize: 12, color: textMuted, borderTop: `1px solid ${border}` }}>
            {completedChapters.size} / 13 chapters done
          </div>
        </aside>

        <ChapterDetailView
          chapter={openChapter}
          dark={dark}
          completedChapters={completedChapters}
          toggleComplete={toggleComplete}
          onBack={() => setOpenChapter(null)}
        />

        {/* Dark mode toggle overlay */}
        <button
          onClick={() => { setDark(!dark); showToast(dark ? "Light mode ☀️" : "Dark mode 🌙", "#6366f1"); }}
          style={{
            position: "fixed", top: 14, right: 14, zIndex: 200,
            background: inputBg, border: "none", borderRadius: 8, width: 36, height: 36,
            fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
          {dark ? "☀️" : "🌙"}
        </button>

        <style>{`
          @keyframes toastIn {
            from { opacity: 0; transform: translateX(-50%) translateY(10px); }
            to   { opacity: 1; transform: translateX(-50%) translateY(0); }
          }
          ::-webkit-scrollbar { width: 5px; }
          ::-webkit-scrollbar-track { background: transparent; }
          ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.25); border-radius: 99px; }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: bg, color: textMain, overflow: "hidden", position: "relative" }}>

      {toast && (
        <div style={{
          position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)",
          background: toast.color, color: "#fff", padding: "10px 24px", borderRadius: 10,
          fontWeight: 600, fontSize: 14, zIndex: 9999,
          boxShadow: "0 4px 20px rgba(0,0,0,0.18)", whiteSpace: "nowrap",
          animation: "toastIn 0.2s ease",
        }}>
          {toast.msg}
        </div>
      )}

      {/* Modal (kept for grid card clicks) */}
      {activeChapter && (
        <div onClick={() => setActiveChapter(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div onClick={(e) => e.stopPropagation()}
            style={{ background: cardBg, borderRadius: 18, padding: "36px 32px", maxWidth: 480, width: "90%", boxShadow: "0 8px 48px rgba(0,0,0,0.22)", position: "relative" }}>
            <button onClick={() => setActiveChapter(null)}
              style={{ position: "absolute", top: 16, right: 18, background: "none", border: "none", fontSize: 20, cursor: "pointer", color: textMuted }}>
              ✕
            </button>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{activeChapter.icon}</div>
            <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 800, color: textMain }}>
              Ch.{activeChapter.id} — {activeChapter.title}
            </h2>
            <div style={{ marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <DiffBadge difficulty={activeChapter.difficulty} dark={dark} />
              <span style={{ color: "#8b5cf6", fontWeight: 700, fontSize: 13 }}>+{activeChapter.xp} XP</span>
            </div>
            <p style={{ color: textMuted, fontSize: 15, lineHeight: 1.7, margin: "0 0 24px" }}>{activeChapter.desc}</p>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => { setOpenChapter(activeChapter); setActiveChapter(null); }}
                style={{
                  flex: 1, padding: "11px 0", borderRadius: 10, border: "none",
                  background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
                  color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer",
                }}>
                📖 Open Chapter
              </button>
              <button
                onClick={() => { toggleComplete(activeChapter); setActiveChapter(null); }}
                style={{
                  flex: 1, padding: "11px 0", borderRadius: 10, border: "none",
                  background: completedChapters.has(activeChapter.id) ? (dark ? "#450a0a" : "#fee2e2") : (dark ? "#14532d" : "#dcfce7"),
                  color: completedChapters.has(activeChapter.id) ? "#f87171" : "#22c55e",
                  fontWeight: 700, fontSize: 14, cursor: "pointer",
                }}>
                {completedChapters.has(activeChapter.id) ? "✕ Unmark" : "✓ Complete"}
              </button>
              <button onClick={() => setActiveChapter(null)}
                style={{ padding: "11px 20px", borderRadius: 10, border: `1.5px solid ${border}`, background: "none", color: textMuted, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? 268 : 0, minWidth: sidebarOpen ? 268 : 0,
        background: sideBg, borderRight: `1px solid ${border}`,
        display: "flex", flexDirection: "column",
        transition: "all 0.25s cubic-bezier(.4,0,.2,1)", overflow: "hidden",
      }}>
        <div style={{ padding: "18px 20px 14px", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 17, flexShrink: 0 }}>D</div>
          <span style={{ fontWeight: 700, fontSize: 17 }}>
            <span style={{ color: textMain }}>DSA </span>
            <span style={{ color: "#8b5cf6" }}>Mastery</span>
          </span>
        </div>
        <div style={{ padding: "12px 16px 4px" }}>
          <button onClick={() => showToast("Navigate back to Tracks")}
            style={{ background: inputBg, border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: textMain, cursor: "pointer", width: "100%", textAlign: "left" }}>
            ← Back to Tracks
          </button>
        </div>
        <div style={{ padding: "12px 20px 6px", fontSize: 13 }}>🔥 1 day streak</div>
        <div style={{ padding: "0 20px 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
            <span style={{ color: textMuted }}>Level {level}</span>
            <span style={{ color: "#8b5cf6", fontWeight: 700 }}>{totalXP} / {maxXP} XP</span>
          </div>
          <div style={{ height: 6, background: dark ? "#2e2e3a" : "#e4e4e7", borderRadius: 99, overflow: "hidden" }}>
            <div style={{ width: `${progressPct}%`, height: "100%", background: "linear-gradient(90deg,#6366f1,#8b5cf6)", borderRadius: 99, transition: "width 0.5s ease" }} />
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 16px 14px" }}>
          {["All", "Easy", "Medium", "Hard"].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding: "5px 14px", borderRadius: 20, border: "none",
                background: filter === f ? "#6366f1" : inputBg,
                color: filter === f ? "#fff" : textMuted,
                fontWeight: filter === f ? 700 : 400, cursor: "pointer", fontSize: 13, transition: "all 0.15s",
              }}>
              {f}
            </button>
          ))}
        </div>
        <div style={{ padding: "0 12px", flex: 1, overflowY: "auto" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: textMuted, letterSpacing: 1, padding: "0 8px 8px" }}>CHAPTERS</div>
          {chapters.map((ch) => {
            const done = completedChapters.has(ch.id);
            const active = openChapter?.id === ch.id;
            return (
              <div key={ch.id} onClick={() => handleSidebarClick(ch)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "9px 10px", borderRadius: 8, cursor: "pointer", fontSize: 13.5, marginBottom: 2,
                  background: active ? (dark ? "#2e2e3a" : "#ede9fe") : "transparent",
                  color: active ? "#6366f1" : textMain, fontWeight: active ? 600 : 400, transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = dark ? "#27272f" : "#f4f4f5"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                <span>{ch.icon} {ch.title}</span>
                <span style={{
                  width: 9, height: 9, borderRadius: "50%", flexShrink: 0,
                  background: done ? "#22c55e" : "transparent",
                  border: done ? "2px solid #22c55e" : `2px solid ${border}`,
                  display: "inline-block", transition: "all 0.2s",
                }} />
              </div>
            );
          })}
        </div>
        <div style={{ padding: "12px 20px", fontSize: 12, color: textMuted, borderTop: `1px solid ${border}` }}>
          {completedChapters.size} / 13 chapters done
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{
          padding: "14px 32px", borderBottom: `1px solid ${border}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: cardBg, position: "sticky", top: 0, zIndex: 100,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} title="Toggle Sidebar"
              style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: textMuted, padding: 4, borderRadius: 6, lineHeight: 1 }}>
              ☰
            </button>
            <span style={{ fontWeight: 700, fontSize: 17 }}>DSA Mastery</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              onClick={() => { setInterviewMode(!interviewMode); showToast(interviewMode ? "Interview Mode OFF" : "Interview Mode ON 🎯", interviewMode ? "#71717a" : "#ef4444"); }}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                background: interviewMode ? (dark ? "#450a0a" : "#fef2f2") : "none",
                border: `1.5px solid ${interviewMode ? "#ef4444" : border}`,
                borderRadius: 8, padding: "6px 14px", fontSize: 13, fontWeight: 600, color: "#ef4444", cursor: "pointer", transition: "all 0.2s",
              }}>
              🎯 Interview Mode{interviewMode ? " ON" : ""}
            </button>
            <button
              onClick={() => { setDark(!dark); showToast(dark ? "Light mode ☀️" : "Dark mode 🌙", "#6366f1"); }}
              style={{ background: inputBg, border: "none", borderRadius: 8, width: 36, height: 36, fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.2s" }}>
              {dark ? "☀️" : "🌙"}
            </button>
          </div>
        </div>

        <div style={{ textAlign: "center", padding: "48px 32px 28px" }}>
          <h1 style={{ fontSize: 40, fontWeight: 800, margin: 0, background: "linear-gradient(90deg,#6366f1,#8b5cf6,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: -1, lineHeight: 1.2 }}>
            Welcome to DSA Mastery
          </h1>
          <p style={{ color: textMuted, fontSize: 16, marginTop: 14, maxWidth: 640, margin: "14px auto 0", lineHeight: 1.6 }}>
            Master Data Structures & Algorithms through interactive visualizations, step-by-step animations, and real-world interview strategies.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, padding: "0 32px 28px", maxWidth: 1100, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
          {[
            { icon: "📊", title: "13 Chapters", sub: "From arrays to top 150 patterns" },
            { icon: "🎬", title: "Live Animations", sub: "See algorithms step-by-step" },
            { icon: "🎯", title: "FAANG Ready", sub: "Company-specific interview tips" },
          ].map((f) => (
            <div key={f.title}
              style={{ background: cardBg, borderRadius: 14, border: `1px solid ${border}`, padding: "28px 20px", textAlign: "center", transition: "box-shadow 0.15s", cursor: "default" }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 20px rgba(99,102,241,0.10)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}>
              <div style={{ fontSize: 34, marginBottom: 10 }}>{f.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{f.title}</div>
              <div style={{ color: textMuted, fontSize: 13.5 }}>{f.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ padding: "0 32px 24px", maxWidth: 1100, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
          <div style={{ background: cardBg, borderRadius: 14, border: `1px solid ${border}`, padding: "24px 28px" }}>
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 16 }}>Your Progress</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ flex: 1, height: 8, background: dark ? "#2e2e3a" : "#e4e4e7", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ width: `${progressPct}%`, height: "100%", background: "linear-gradient(90deg,#6366f1,#8b5cf6)", borderRadius: 99, transition: "width 0.5s ease" }} />
              </div>
              <span style={{ color: "#8b5cf6", fontWeight: 700, minWidth: 52 }}>{totalXP} XP</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12, color: textMuted, fontSize: 13.5 }}>
              <span style={{ color: "#22c55e" }}>✅</span> {completedChapters.size} / 13 chapters completed
            </div>
          </div>
        </div>

        {filter !== "All" && (
          <div style={{ padding: "0 32px 10px", maxWidth: 1100, margin: "0 auto", width: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: textMuted, fontSize: 13 }}>
              Showing <strong style={{ color: textMain }}>{filteredChapters.length}</strong> {filter} chapters
            </span>
            <button onClick={() => setFilter("All")}
              style={{ background: "none", border: "none", color: "#6366f1", fontSize: 13, cursor: "pointer", fontWeight: 600, padding: 0 }}>
              Clear ✕
            </button>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, padding: "0 32px 48px", maxWidth: 1100, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
          {filteredChapters.map((ch) => {
            const done = completedChapters.has(ch.id);
            const dimmed = interviewMode && ch.difficulty === "Easy";
            return (
              <div id={`chapter-card-${ch.id}`} key={ch.id}
                onClick={() => setActiveChapter(ch)}
                style={{
                  background: cardBg, borderRadius: 14,
                  border: `1.5px solid ${done ? "#22c55e" : border}`,
                  padding: "20px 20px 18px", cursor: "pointer",
                  transition: "box-shadow 0.15s, transform 0.15s, border-color 0.2s",
                  position: "relative", opacity: dimmed ? 0.45 : 1,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 4px 24px rgba(99,102,241,0.12)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}>
                {done && (
                  <div style={{ position: "absolute", top: 12, right: 14, background: "#22c55e", color: "#fff", borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 700 }}>
                    ✓ Done
                  </div>
                )}
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ fontSize: 30, lineHeight: 1, minWidth: 38 }}>{ch.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Ch.{ch.id} — {ch.title}</div>
                    <div style={{ color: textMuted, fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>{ch.desc}</div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <DiffBadge difficulty={ch.difficulty} dark={dark} />
                      <span style={{ color: "#8b5cf6", fontSize: 12.5, fontWeight: 700 }}>+{ch.xp} XP</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <style>{`
        @keyframes toastIn {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.25); border-radius: 99px; }
        b { color: inherit; }
      `}</style>
    </div>
  );
}