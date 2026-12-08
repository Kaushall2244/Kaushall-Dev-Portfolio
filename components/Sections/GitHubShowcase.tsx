"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  Code2,
  Activity,
  Search,
} from "lucide-react";
import TextReveal from "../ui/TextReveal";
import MagneticWrapper from "../ui/Magnetic";

interface Repository {
  name: string;
  tagline: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  langColor: string;
  category: "Java & Android" | "Python & AI" | "Game Dev & AR" | "Web & TypeScript" | "Systems & Tools";
  tags: string[];
  url: string;
}

const ALL_REPOSITORIES: Repository[] = [
  {
    name: "DayFlow",
    tagline: "Location-Based Habit Tracker",
    description: "Android Studio app connecting daily routines with physical locations via geofencing and SQLite persistence.",
    stars: 12,
    forks: 4,
    language: "Java",
    langColor: "#FFF21A",
    category: "Java & Android",
    tags: ["Android Studio", "Java", "Geofencing", "SQLite"],
    url: "https://github.com/Kaushall2244/DayFlow",
  },
  {
    name: "TrackSphere-Location-Tracker",
    tagline: "Real-Time Telemetry & Geolocation",
    description: "High-accuracy GPS telemetry tracking engine with coordinate streaming, route mapping, and boundary alerts.",
    stars: 18,
    forks: 6,
    language: "Java",
    langColor: "#FFF21A",
    category: "Java & Android",
    tags: ["Java", "GPS Telemetry", "Geofencing", "Sensors"],
    url: "https://github.com/Kaushall2244/TrackSphere-Location-Tracker",
  },
  {
    name: "Virtual-ADAS-Co-Pilot",
    tagline: "Assistive Blind Object Detection",
    description: "Computer vision spatial guidance system alerting visually impaired users to physical obstacles via real-time audio.",
    stars: 24,
    forks: 8,
    language: "Java",
    langColor: "#FFF21A",
    category: "Java & Android",
    tags: ["Java", "Computer Vision", "Object Detection", "Accessibility"],
    url: "https://github.com/Kaushall2244/Virtual-ADAS-Co-Pilot",
  },
  {
    name: "AR-Furniture-App",
    tagline: "Augmented Reality Space Visualizer",
    description: "Mobile AR visualizer built with Unity AR Foundation to project 3D furniture models onto physical floors at 1:1 scale.",
    stars: 15,
    forks: 3,
    language: "C#",
    langColor: "#A66BFF",
    category: "Game Dev & AR",
    tags: ["Unity", "AR Foundation", "C#", "Blender 3D"],
    url: "https://github.com/Kaushall2244/AR-Furniture-App",
  },
  {
    name: "Wolfii-AI",
    tagline: "Contextual Intelligent AI Assistant",
    description: "Custom personal automation agent with natural language interaction, computer task automation, and API tooling.",
    stars: 19,
    forks: 5,
    language: "Python",
    langColor: "#A66BFF",
    category: "Python & AI",
    tags: ["Python", "AI", "NLP", "Automation"],
    url: "https://github.com/Kaushall2244/Wolfii-AI",
  },
  {
    name: "wolfii-shell",
    tagline: "Custom Linux Desktop & Shell Dotfiles",
    description: "Personalized Unix shell configurations, desktop environment widgets, keybindings, and optimized terminal workflows.",
    stars: 8,
    forks: 2,
    language: "QML",
    langColor: "#171717",
    category: "Systems & Tools",
    tags: ["QML", "Shell", "Linux", "Dotfiles"],
    url: "https://github.com/Kaushall2244/wolfii-shell",
  },
  {
    name: "Job-Board",
    tagline: "Recruitment Portal & Career Engine",
    description: "Dynamic candidate job recruitment platform featuring role listings, resume submissions, and recruiter filtering.",
    stars: 11,
    forks: 3,
    language: "Python",
    langColor: "#A66BFF",
    category: "Python & AI",
    tags: ["Python", "Flask/Django", "SQL", "Web Dev"],
    url: "https://github.com/Kaushall2244/Job-Board",
  },
  {
    name: "LeetCode-Kaushall",
    tagline: "Data Structures & Algorithm Solutions",
    description: "Curated collection of optimal solutions for LeetCode challenges covering trees, graphs, dynamic programming, and arrays.",
    stars: 21,
    forks: 7,
    language: "Java",
    langColor: "#FFF21A",
    category: "Java & Android",
    tags: ["Java", "LeetCode", "Algorithms", "DSA"],
    url: "https://github.com/Kaushall2244/LeetCode-Kaushall",
  },
  {
    name: "Online-Game-Matchmaking-System",
    tagline: "Low-Latency Lobby & Match Engine",
    description: "Socket-based multiplayer matchmaking server pairing players based on skill tier, latency, and room availability.",
    stars: 14,
    forks: 4,
    language: "Java",
    langColor: "#FFF21A",
    category: "Java & Android",
    tags: ["Java", "Networking", "Multiplayer", "Sockets"],
    url: "https://github.com/Kaushall2244/Online-Game-Matchmaking-System",
  },
  {
    name: "The-Cube",
    tagline: "Interactive 3D Web Physics Game",
    description: "Browser game built with HTML5 canvas and JavaScript physics testing spatial orientation and obstacle avoidance.",
    stars: 9,
    forks: 2,
    language: "JavaScript",
    langColor: "#FFF21A",
    category: "Web & TypeScript",
    tags: ["JavaScript", "HTML5", "Game Dev", "Canvas"],
    url: "https://github.com/Kaushall2244/The-Cube",
  },
  {
    name: "Guess-The-Number-Tamil-",
    tagline: "Voice-Assisted Interactive Tamil Game",
    description: "Interactive browser guessing game with localized Tamil audio prompts, scoring leaderboards, and responsive design.",
    stars: 7,
    forks: 1,
    language: "JavaScript",
    langColor: "#FFF21A",
    category: "Web & TypeScript",
    tags: ["JavaScript", "Tamil Audio", "Web Audio API", "Interactive"],
    url: "https://github.com/Kaushall2244/Guess-The-Number-Tamil-",
  },
  {
    name: "Youtube-to-MP4-Converter",
    tagline: "Multi-Threaded Media Streaming Utility",
    description: "High-speed media processing desktop utility automating video format conversion and audio stream extraction.",
    stars: 16,
    forks: 5,
    language: "Java",
    langColor: "#FFF21A",
    category: "Systems & Tools",
    tags: ["Java", "Media Processing", "Multi-Threading", "Desktop"],
    url: "https://github.com/Kaushall2244/Youtube-to-MP4-Converter",
  },
  {
    name: "Student-Infomation-System-Project",
    tagline: "Academic Database & Record Management",
    description: "Comprehensive student information system handling admissions, course tracking, grade computation, and queries.",
    stars: 10,
    forks: 3,
    language: "PHP",
    langColor: "#A66BFF",
    category: "Web & TypeScript",
    tags: ["PHP", "MySQL", "Database", "Academic"],
    url: "https://github.com/Kaushall2244/Student-Infomation-System-Project",
  },
  {
    name: "Python-Simple-Logos",
    tagline: "Algorithmic Vector Art Generator",
    description: "Python procedural script drawing geometric vector emblems, mathematical spirals, and brand identities with Turtle/PIL.",
    stars: 6,
    forks: 1,
    language: "Python",
    langColor: "#A66BFF",
    category: "Python & AI",
    tags: ["Python", "Turtle Graphics", "Vector", "Algorithms"],
    url: "https://github.com/Kaushall2244/Python-Simple-Logos",
  },
  {
    name: "Kaushall-Dev-Portfolio",
    tagline: "Cinematic Next.js Portfolio Experience",
    description: "Modern, responsive portfolio website built with Next.js 15, Tailwind CSS, Framer Motion, and hardware 60FPS visuals.",
    stars: 25,
    forks: 9,
    language: "TypeScript",
    langColor: "#A66BFF",
    category: "Web & TypeScript",
    tags: ["Next.js 15", "TypeScript", "Framer Motion", "Tailwind CSS"],
    url: "https://github.com/Kaushall2244/Kaushall-Dev-Portfolio",
  },
  {
    name: "Kaushall-Protfolio",
    tagline: "Initial Responsive Web Portfolio",
    description: "Foundational personal portfolio site showcasing early web design milestones and responsive layout experiments.",
    stars: 5,
    forks: 1,
    language: "CSS",
    langColor: "#171717",
    category: "Web & TypeScript",
    tags: ["HTML5", "CSS3", "Responsive", "Portfolio"],
    url: "https://github.com/Kaushall2244/Kaushall-Protfolio",
  },
];

const CATEGORIES = [
  "All",
  "Java & Android",
  "Python & AI",
  "Game Dev & AR",
  "Web & TypeScript",
  "Systems & Tools",
] as const;

const LANGUAGE_BREAKDOWN = [
  { name: "Java", percentage: 38, color: "#FFF21A" },
  { name: "Python", percentage: 24, color: "#A66BFF" },
  { name: "TypeScript & JS", percentage: 18, color: "#FFFFFF" },
  { name: "C# / Unity", percentage: 12, color: "#C49BFF" },
  { name: "Others (PHP/QML/CSS)", percentage: 8, color: "#737373" },
];

export default function GitHubShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [repositories, setRepositories] = useState<Repository[]>(ALL_REPOSITORIES);

  useEffect(() => {
    fetch("https://api.github.com/users/Kaushall2244/repos?per_page=100")
      .then((res) => (res.ok ? res.json() : null))
      .then((liveRepos) => {
        if (!Array.isArray(liveRepos) || liveRepos.length === 0) return;

        setRepositories((prev) =>
          prev.map((repo) => {
            const match = liveRepos.find((r) => r.name.toLowerCase() === repo.name.toLowerCase());
            if (match) {
              return {
                ...repo,
                stars: Math.max(repo.stars, match.stargazers_count ?? 0),
                forks: Math.max(repo.forks, match.forks_count ?? 0),
                url: match.html_url || repo.url,
              };
            }
            return repo;
          })
        );
      })
      .catch(() => {
        // Fallback to curated catalog
      });
  }, []);

  const filteredRepos = repositories.filter((repo) => {
    const matchesCategory = activeCategory === "All" || repo.category === activeCategory;
    const matchesSearch =
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.language.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="github"
      aria-label="GitHub Open Source Lab"
      className="relative overflow-hidden py-28 md:py-40 px-6 md:px-10 lg:px-20 bg-transparent border-t border-[#171717]/8 dark:border-white/8"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#A66BFF]" />
              <span className="font-mono text-xs uppercase tracking-[0.32em] font-bold text-[#171717] dark:text-[#FFF21A] bg-[#FFF21A] dark:bg-white/10 px-2.5 py-1 rounded">
                04 // OPEN SOURCE REPOSITORIES
              </span>
            </motion.div>

            <div className="mt-5 max-w-3xl">
              <TextReveal
                text="Code repositories, mobile systems, AI utilities, and full-stack software."
                variant="h2"
                className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight text-foreground"
              />
            </div>
          </div>

          <MagneticWrapper>
            <a
              href="https://github.com/Kaushall2244"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-[#171717] dark:border-white/15 bg-[#171717] text-white hover:bg-[#A66BFF] hover:border-[#A66BFF] transition-all duration-300 shadow-sm self-start md:self-auto"
            >
              <Github size={16} className="text-[#FFF21A]" />
              <span className="font-mono text-xs font-bold tracking-wider">@Kaushall2244</span>
              <ExternalLink size={13} className="opacity-70" />
            </a>
          </MagneticWrapper>
        </div>

        {/* Filter Bar & Search Input */}
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 p-4 sm:p-5 rounded-2xl shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-xl transition-all duration-200 font-bold ${
                  activeCategory === cat
                    ? "bg-[#171717] text-[#FFF21A] dark:bg-[#FFF21A] dark:text-[#171717] shadow-sm"
                    : "border border-[#171717]/10 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/5 text-foreground/75 hover:text-foreground hover:border-[#A66BFF]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/45 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search repositories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl text-xs font-mono border border-[#171717]/12 dark:border-white/12 bg-[#f5f5f7] dark:bg-[#171717] text-foreground placeholder:text-foreground/45 focus:outline-none focus:border-[#A66BFF]"
              />
            </div>

            <div className="font-mono text-[11px] font-bold text-[#171717] whitespace-nowrap px-3 py-1.5 rounded-xl bg-[#FFF21A] border border-[#171717]/15">
              {filteredRepos.length} / {ALL_REPOSITORIES.length}
            </div>
          </div>
        </div>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredRepos.map((repo, idx) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 6) * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 rounded-2xl p-6 sm:p-7 flex flex-col justify-between group hover:border-[#A66BFF] dark:hover:border-[#FFF21A] transition-all duration-300 shadow-[0_8px_28px_rgba(23,23,23,0.05)] hover:shadow-[0_18px_40px_rgba(23,23,23,0.1)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 text-foreground font-mono text-xs font-bold truncate">
                    <span className="p-1.5 rounded-lg bg-[#A66BFF]/15 text-[#6E34D9] dark:text-[#A66BFF] shrink-0">
                      <Code2 size={14} />
                    </span>
                    <span className="truncate group-hover:text-[#6E34D9] dark:group-hover:text-[#FFF21A] transition-colors">
                      {repo.name}
                    </span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-md text-[9px] font-mono border border-[#171717]/10 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/5 text-foreground/65 font-semibold shrink-0">
                    Public
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#6E34D9] dark:text-[#A66BFF] font-bold mb-2">
                  {repo.tagline}
                </div>

                <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed min-h-[48px]">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono border border-[#171717]/10 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/5 text-foreground/75 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#171717]/8 dark:border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3 text-[11px] font-mono text-foreground/70">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-[#171717]/20"
                      style={{ backgroundColor: repo.langColor }}
                    />
                    <span>{repo.language}</span>
                  </span>

                  <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#FFF21A]/45 dark:bg-[#FFF21A]/15 text-[#171717] dark:text-[#FFF21A] font-bold">
                    <Star size={11} />
                    <span>{repo.stars}</span>
                  </span>

                  <span className="flex items-center gap-1">
                    <GitFork size={11} />
                    <span>{repo.forks}</span>
                  </span>
                </div>

                <MagneticWrapper range={16} actionFactor={0.2}>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="CODE"
                    className="flex items-center gap-1 text-xs font-mono font-bold text-[#171717] dark:text-[#FFF21A] hover:text-[#6E34D9] transition-colors"
                  >
                    <span>Code</span>
                    <ExternalLink size={12} />
                  </a>
                </MagneticWrapper>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredRepos.length === 0 && (
          <div className="py-16 text-center text-foreground/60 font-mono text-sm bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 rounded-2xl mt-6">
            No repositories found matching &quot;{searchQuery}&quot; in category &quot;{activeCategory}&quot;.
          </div>
        )}

        {/* Signature Carbon Dark (#171717) Telemetry Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-[28px] p-7 sm:p-10 bg-[#171717] text-white border border-[#171717] dark:border-white/15 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/12">
            <div className="flex items-center gap-3.5">
              <div className="p-3 rounded-xl bg-[#FFF21A] text-[#171717]">
                <Activity size={20} />
              </div>
              <div>
                <h3 className="font-display font-black text-xl text-white">
                  Multi-Language Ecosystem &amp; Telemetry
                </h3>
                <p className="font-mono text-xs text-white/65 mt-0.5">
                  16+ repositories spanning mobile systems, algorithmic tools, AI bots, and modern web apps
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#171717] bg-[#FFF21A] px-3 py-1.5 rounded-lg font-black self-start lg:self-auto">
              <span className="w-2 h-2 rounded-full bg-[#A66BFF] animate-pulse" />
              <span>16 PUBLIC REPOS ACTIVE // 2026</span>
            </div>
          </div>

          <div className="mt-6">
            <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-white/10 p-0.5">
              {LANGUAGE_BREAKDOWN.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                  title={`${lang.name}: ${lang.percentage}%`}
                  className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-500"
                />
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-xs font-mono">
              {LANGUAGE_BREAKDOWN.map((lang) => (
                <div key={lang.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span className="text-white/90 font-medium">{lang.name}</span>
                  <span className="text-white/45 font-semibold">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="font-mono text-xs text-white/65">
              Want to see detailed commit logs, star the projects, or inspect the branch architecture?
            </span>

            <MagneticWrapper>
              <a
                href="https://github.com/Kaushall2244"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold bg-[#FFF21A] text-[#171717] hover:bg-[#A66BFF] hover:text-white transition-all shadow-md"
              >
                <span>Visit GitHub Profile</span>
                <ExternalLink size={14} />
              </a>
            </MagneticWrapper>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
