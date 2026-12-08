"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  ExternalLink,
  Code2,
  Trophy,
  Flame,
  CheckCircle2,
  Zap,
  Target,
  BrainCircuit,
  Search,
} from "lucide-react";
import TextReveal from "../ui/TextReveal";
import MagneticWrapper from "../ui/Magnetic";

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalQuestions: number;
  ranking: string;
  acceptanceRate: string;
  reputation: number;
}

const LEETCODE_STATS: LeetCodeStats = {
  totalSolved: 246,
  easySolved: 154,
  mediumSolved: 72,
  hardSolved: 20,
  totalQuestions: 3200,
  ranking: "741,922",
  acceptanceRate: "68.4%",
  reputation: 2,
};

const ALGO_DOMAINS = [
  {
    title: "Arrays & Two Pointers",
    desc: "Sliding window, prefix sums, binary search in sorted spaces",
    solved: "80+ Solved",
    icon: Target,
    tag: "Fundamentals",
  },
  {
    title: "Trees & Graph Algorithms",
    desc: "DFS, BFS, Dijkstra, tree traversals, topological sort",
    solved: "45+ Solved",
    icon: BrainCircuit,
    tag: "Core Structure",
  },
  {
    title: "Dynamic Programming",
    desc: "Memoization, tabulation, state transitions, knapsack variations",
    solved: "35+ Solved",
    icon: Zap,
    tag: "Advanced",
  },
  {
    title: "Stacks, Queues & HashMaps",
    desc: "Monotonic stacks, LRU Cache designs, collision handling",
    solved: "55+ Solved",
    icon: Code2,
    tag: "High Efficiency",
  },
];

const CURATED_SOLUTIONS = [
  {
    title: "Two Sum & 3Sum Patterns",
    difficulty: "Medium",
    badgeClass: "bg-[#FFF21A] text-[#171717] border-[#171717]/15",
    category: "Arrays / Two Pointers",
    complexity: "O(n log n) Time • O(1) Space",
    summary: "Optimized duplicate pruning and two-pointer convergence to avoid brute force combinatorial search.",
    url: "https://leetcode.com/u/Kauhsall/",
  },
  {
    title: "LRU Cache Architecture",
    difficulty: "Medium",
    badgeClass: "bg-[#FFF21A] text-[#171717] border-[#171717]/15",
    category: "Linked List / Hash Table",
    complexity: "O(1) Get • O(1) Put",
    summary: "Doubly linked list paired with hash table for constant-time eviction and node recency elevation.",
    url: "https://leetcode.com/u/Kauhsall/",
  },
  {
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    badgeClass: "bg-[#FFF21A] text-[#171717] border-[#171717]/15",
    category: "BFS / Queue",
    complexity: "O(n) Time • O(w) Space",
    summary: "Breadth-first search queue tracking horizontal level boundaries for hierarchical spatial serialization.",
    url: "https://leetcode.com/u/Kauhsall/",
  },
  {
    title: "Valid Parentheses & Monotonic Stack",
    difficulty: "Easy",
    badgeClass: "bg-[#A66BFF]/18 text-[#6E34D9] dark:text-[#A66BFF] border-[#A66BFF]/35",
    category: "Stack / String",
    complexity: "O(n) Time • O(n) Space",
    summary: "LIFO bracket validation evaluating open/close parity with instant mismatch early-exit.",
    url: "https://leetcode.com/u/Kauhsall/",
  },
  {
    title: "Trapping Rain Water",
    difficulty: "Hard",
    badgeClass: "bg-[#171717] text-white border-[#171717] dark:bg-white dark:text-[#171717]",
    category: "Two Pointers / DP",
    complexity: "O(n) Time • O(1) Space",
    summary: "Dual left/right boundary pointers dynamically caching peak elevations without auxiliary memory.",
    url: "https://leetcode.com/u/Kauhsall/",
  },
  {
    title: "Merge Intervals & Overlap Resolution",
    difficulty: "Medium",
    badgeClass: "bg-[#FFF21A] text-[#171717] border-[#171717]/15",
    category: "Sorting / Intervals",
    complexity: "O(n log n) Time • O(1) Space",
    summary: "Greedy chronological sweep coalescing colliding coordinate spans into discrete segments.",
    url: "https://leetcode.com/u/Kauhsall/",
  },
];

export default function LeetCodeShowcase() {
  const [activeDifficulty, setActiveDifficulty] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const easyPercentage = Math.round((LEETCODE_STATS.easySolved / LEETCODE_STATS.totalSolved) * 100);
  const mediumPercentage = Math.round((LEETCODE_STATS.mediumSolved / LEETCODE_STATS.totalSolved) * 100);
  const hardPercentage = 100 - easyPercentage - mediumPercentage;

  const filteredSolutions = CURATED_SOLUTIONS.filter((sol) => {
    const matchesDiff = activeDifficulty === "All" || sol.difficulty === activeDifficulty;
    const matchesSearch =
      sol.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sol.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sol.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiff && matchesSearch;
  });

  return (
    <section
      id="leetcode"
      aria-label="LeetCode Profile & Algorithms"
      className="relative overflow-hidden py-28 md:py-40 px-6 md:px-10 lg:px-20 bg-transparent border-t border-[#171717]/8 dark:border-white/8"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#A66BFF]" />
              <span className="font-mono text-xs uppercase tracking-[0.32em] font-bold text-[#171717] dark:text-[#FFF21A] bg-[#FFF21A] dark:bg-white/10 px-2.5 py-1 rounded">
                05 // ALGORITHMIC PRACTICE &amp; LEETCODE
              </span>
            </motion.div>

            <div className="mt-5 max-w-3xl">
              <TextReveal
                text="Data structures, algorithmic efficiency, and problem-solving patterns."
                variant="h2"
                className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight text-foreground"
              />
            </div>
          </div>

          <MagneticWrapper>
            <a
              href="https://leetcode.com/u/Kauhsall/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-[#171717] dark:border-white/15 bg-[#171717] text-white hover:bg-[#A66BFF] hover:border-[#A66BFF] transition-all duration-300 shadow-sm self-start md:self-auto group"
            >
              <div className="w-5 h-5 flex items-center justify-center font-black rounded bg-[#FFF21A] text-[#171717] text-xs font-mono">
                L
              </div>
              <span className="font-mono text-xs font-bold tracking-wider">@Kauhsall</span>
              <ExternalLink size={14} className="opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </MagneticWrapper>
        </div>

        {/* Carbon #171717 Primary Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[30px] p-8 sm:p-12 mb-12 bg-[#171717] text-white border border-[#171717] dark:border-white/15 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#A66BFF]/18 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#FFF21A]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2.5 rounded-xl bg-[#FFF21A] text-[#171717]">
                  <Trophy size={20} />
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-[#FFF21A] font-bold">
                  GLOBAL LEETCODE STATS
                </span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-display font-black text-6xl sm:text-7xl md:text-8xl text-[#FFF21A] tracking-tight">
                  {LEETCODE_STATS.totalSolved}
                </span>
                <span className="text-lg sm:text-xl font-mono text-white/60 font-bold">
                  / Problems Solved
                </span>
              </div>

              <p className="mt-3 text-sm text-white/75 leading-relaxed max-w-sm">
                Actively practicing algorithmic patterns, time-space trade-offs, and clean computational logic.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 pt-6 border-t border-white/12">
                <div>
                  <div className="text-[11px] font-mono text-white/50 uppercase">Global Ranking</div>
                  <div className="text-lg font-black font-mono text-white mt-0.5">
                    #{LEETCODE_STATS.ranking}
                  </div>
                </div>
                <div className="w-px h-8 bg-white/12" />
                <div>
                  <div className="text-[11px] font-mono text-white/50 uppercase">Acceptance</div>
                  <div className="text-lg font-black font-mono text-[#A66BFF] mt-0.5">
                    {LEETCODE_STATS.acceptanceRate}
                  </div>
                </div>
                <div className="w-px h-8 bg-white/12" />
                <div>
                  <div className="text-[11px] font-mono text-white/50 uppercase">Practice</div>
                  <div className="text-lg font-black font-mono text-[#FFF21A] mt-0.5 flex items-center gap-1">
                    <Flame size={17} />
                    <span>Consistent</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-white/75 mb-2.5">
                  <span className="font-bold">Difficulty Spectrum</span>
                  <span>
                    {easyPercentage}% Easy &bull; {mediumPercentage}% Med &bull; {hardPercentage}% Hard
                  </span>
                </div>
                <div className="w-full h-4 rounded-full overflow-hidden flex bg-white/10 p-0.5">
                  <div
                    style={{ width: `${easyPercentage}%` }}
                    className="h-full rounded-l-full bg-[#A66BFF] transition-all duration-700"
                    title={`Easy: ${LEETCODE_STATS.easySolved}`}
                  />
                  <div
                    style={{ width: `${mediumPercentage}%` }}
                    className="h-full bg-[#FFF21A] transition-all duration-700"
                    title={`Medium: ${LEETCODE_STATS.mediumSolved}`}
                  />
                  <div
                    style={{ width: `${hardPercentage}%` }}
                    className="h-full rounded-r-full bg-white transition-all duration-700"
                    title={`Hard: ${LEETCODE_STATS.hardSolved}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                <div className="p-5 rounded-2xl border border-[#A66BFF]/35 bg-[#A66BFF]/12">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#A66BFF]">EASY</span>
                    <span className="w-2 h-2 rounded-full bg-[#A66BFF]" />
                  </div>
                  <div className="mt-4 font-black font-display text-4xl text-white">
                    {LEETCODE_STATS.easySolved}
                  </div>
                  <div className="mt-1 text-xs font-mono text-white/60">
                    Base data structures &amp; syntax
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-[#FFF21A]/40 bg-[#FFF21A]/12">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#FFF21A]">MEDIUM</span>
                    <span className="w-2 h-2 rounded-full bg-[#FFF21A]" />
                  </div>
                  <div className="mt-4 font-black font-display text-4xl text-white">
                    {LEETCODE_STATS.mediumSolved}
                  </div>
                  <div className="mt-1 text-xs font-mono text-white/60">
                    Trees, graphs &amp; memoization
                  </div>
                </div>

                <div className="p-5 rounded-2xl border border-white/25 bg-white/8">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-white">HARD</span>
                    <span className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <div className="mt-4 font-black font-display text-4xl text-white">
                    {LEETCODE_STATS.hardSolved}
                  </div>
                  <div className="mt-1 text-xs font-mono text-white/60">
                    Complex DP &amp; dual-boundary
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Algorithm Mastery Domains Grid */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <Code2 size={18} className="text-[#A66BFF]" />
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-[#171717] dark:text-[#FFF21A] font-bold">
              Core Algorithmic Competencies
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ALGO_DOMAINS.map((domain, i) => {
              const Icon = domain.icon;
              return (
                <motion.div
                  key={domain.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 rounded-2xl p-6 flex flex-col justify-between hover:border-[#A66BFF] dark:hover:border-[#FFF21A] hover:-translate-y-1 transition-all duration-300 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-xl bg-[#FFF21A] text-[#171717]">
                        <Icon size={18} />
                      </div>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-md border border-[#A66BFF]/30 bg-[#A66BFF]/10 font-bold text-[#6E34D9] dark:text-[#A66BFF]">
                        {domain.tag}
                      </span>
                    </div>

                    <h4 className="mt-4 text-base font-bold text-foreground">{domain.title}</h4>
                    <p className="mt-2 text-xs text-foreground/70 leading-relaxed">{domain.desc}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#171717]/8 dark:border-white/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-foreground/50">Progress:</span>
                    <span className="font-bold text-[#171717] dark:text-[#FFF21A]">{domain.solved}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Highlighted Algorithmic Solutions */}
        <div className="bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 rounded-[28px] p-7 sm:p-10 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#171717]/10 dark:border-white/10">
            <div>
              <h3 className="font-display font-black text-2xl text-foreground">
                Highlighted Algorithmic Solutions
              </h3>
              <p className="font-mono text-xs text-foreground/60 mt-1">
                Representative problem walkthroughs featuring optimal runtime and spatial bounds
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/45 pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Filter algorithms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-2 rounded-xl text-xs font-mono border border-[#171717]/12 dark:border-white/12 bg-[#f5f5f7] dark:bg-[#171717] text-foreground placeholder:text-foreground/45 focus:outline-none focus:border-[#A66BFF] w-44 sm:w-52"
                />
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl border border-[#171717]/12 dark:border-white/12 bg-[#f5f5f7] dark:bg-[#171717]">
                {["All", "Easy", "Medium", "Hard"].map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setActiveDifficulty(diff)}
                    className={`px-3 py-1 rounded-lg font-mono text-[11px] font-bold transition-all ${
                      activeDifficulty === diff
                        ? "bg-[#FFF21A] text-[#171717] shadow-sm"
                        : "text-foreground/65 hover:text-foreground"
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSolutions.map((sol, index) => (
              <motion.div
                key={sol.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="rounded-2xl border border-[#171717]/10 dark:border-white/10 bg-[#f7f7f9] dark:bg-[#171717] p-6 flex flex-col justify-between hover:border-[#A66BFF] transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold border ${sol.badgeClass}`}>
                      {sol.difficulty}
                    </span>
                    <span className="text-[10px] font-mono text-foreground/55">{sol.category}</span>
                  </div>

                  <h4 className="text-base font-bold text-foreground group-hover:text-[#6E34D9] dark:group-hover:text-[#FFF21A] transition-colors">
                    {sol.title}
                  </h4>

                  <p className="mt-2 text-xs text-foreground/75 leading-relaxed">{sol.summary}</p>

                  <div className="mt-4 inline-block font-mono text-[10px] px-2.5 py-1 rounded-md bg-white dark:bg-white/5 border border-[#171717]/10 dark:border-white/10 text-foreground/85 font-semibold">
                    {sol.complexity}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#171717]/10 dark:border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#6E34D9] dark:text-[#A66BFF] flex items-center gap-1 font-bold">
                    <CheckCircle2 size={12} /> Accepted
                  </span>

                  <a
                    href={sol.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#171717] dark:text-[#FFF21A] hover:underline font-bold"
                  >
                    <span>View Profile</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredSolutions.length === 0 && (
            <div className="py-12 text-center text-foreground/55 font-mono text-xs">
              No algorithmic patterns match &quot;{searchQuery}&quot; under &quot;{activeDifficulty}&quot;.
            </div>
          )}

          <div className="mt-10 pt-6 border-t border-[#171717]/10 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="font-mono text-xs text-foreground/65">
              Want to review real-time submissions, code discussions, and algorithm contests?
            </span>

            <MagneticWrapper>
              <a
                href="https://leetcode.com/u/Kauhsall/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-[#171717] text-[#FFF21A] hover:bg-[#A66BFF] hover:text-white dark:bg-[#FFF21A] dark:text-[#171717] dark:hover:bg-[#A66BFF] dark:hover:text-white transition-all shadow-sm"
              >
                <span>Visit LeetCode Profile</span>
                <ExternalLink size={14} />
              </a>
            </MagneticWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
