"use client";

import { useState } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { Sparkles, CheckCircle2, Circle } from "lucide-react";
import TextReveal from "../ui/TextReveal";
import ExpandableProjectCard, { ExpandableProjectItem } from "../ui/ExpandableProjectCard";

const CATEGORIES = ["All", "Mobile & Android", "AI & Vision", "Web & WordPress", "Game Dev & AR"];

const PROJECTS_DATA: ExpandableProjectItem[] = [
  {
    id: "dayflow",
    imageSrc: "/Images/projects/dayflow.svg",
    title: "DayFlow Android App",
    subtitle: "Location-Based Habit Tracker",
    description:
      "Context-aware habit tracking that automatically prompts your routines based on physical locations like the library, gym, or study desk.",
    category: "Mobile & Android",
    year: "2026",
    role: "Android Developer",
    status: "Active Project",
    story:
      "Traditional habit trackers rely on static time-based notifications that are easily dismissed. DayFlow solves this by tying habits to physical context using Android geofencing, triggering actionable reminders when and where they matter most.",
    features: [
      "Geofencing boundary detection for contextual habit prompts",
      "Dynamic habit streak tracking and visual progress statistics",
      "Customizable radius triggers for locations (Gym, Campus, Home, Library)",
      "Clean, responsive native Android UI designed for rapid daily check-ins",
    ],
    tech: ["Android Studio", "Java", "Location Services", "Geofencing API", "SQLite / Room"],
    github: "https://github.com/Kaushall2244/DayFlow",
    demo: "https://github.com/Kaushall2244/DayFlow",
  },
  {
    id: "visionmate",
    imageSrc: "/Images/projects/visionmate.svg",
    title: "VisionMate AI",
    subtitle: "Blind Object Detection & Assistive App",
    description:
      "Empowering visually impaired users through real-time computer vision obstacle detection and instant spoken audio guidance.",
    category: "AI & Vision",
    year: "2026",
    role: "AI & Software Developer",
    status: "Active Prototype",
    story:
      "Created to make independent navigation accessible and safe. The system processes visual camera frames locally at high speed, converting obstacle detections into intuitive spoken auditory cues.",
    features: [
      "Real-time multi-object detection and spatial proximity tracking",
      "Instant spoken audio cues announcing detected objects and distance",
      "Lightweight edge deployment model optimized for mobile hardware",
      "Accessibility-focused interface with clear audio feedback",
    ],
    tech: ["Python", "Computer Vision", "Object Detection", "Text-to-Speech (TTS)", "Mobile Integration"],
    github: "https://github.com/Kaushall2244/Virtual-ADAS-Co-Pilot",
    demo: "https://github.com/Kaushall2244/Virtual-ADAS-Co-Pilot",
  },
  {
    id: "srijaiagency",
    imageSrc: "/Images/projects/srijaiagency.svg",
    title: "SriJaiAgency Store",
    subtitle: "eCommerce Website (WordPress)",
    description:
      "Full-featured commercial eCommerce storefront tailored for business growth with custom product catalog and online checkout.",
    category: "Web & WordPress",
    year: "2025",
    role: "WordPress & Web Developer",
    status: "Live Production",
    story:
      "Designed and deployed as a live commercial storefront for SriJaiAgency. The platform delivers a smooth shopping experience, fast loading speeds, and seamless order management.",
    features: [
      "Full WooCommerce product catalog with categorization and search",
      "Responsive mobile-first eCommerce UI customized for the brand",
      "Secure payment gateway integration and order processing",
      "SEO optimized architecture and fast caching configurations",
    ],
    tech: ["WordPress", "WooCommerce", "HTML", "CSS", "JavaScript", "PHP / MySQL"],
    github: "https://github.com/Kaushall2244",
    demo: "https://srijaiagency.in",
  },
  {
    id: "ar-furniture",
    imageSrc: "/Images/projects/ar-furniture.svg",
    title: "AR Furniture App",
    subtitle: "Augmented Reality Space Visualizer (Unity)",
    description:
      "Visualizing 3D furniture models directly in your physical room at true 1:1 scale with surface plane detection.",
    category: "Game Dev & AR",
    year: "2026",
    role: "AR & Unity Developer",
    status: "Under Development",
    story:
      "Buying furniture without knowing how it fits in a room leads to guesswork. This AR app lets users drop 3D furniture models onto the floor at true 1:1 scale, rotate them, inspect PBR textures, and verify dimensions in real time.",
    features: [
      "Real-time horizontal plane detection for realistic floor placement",
      "Accurate 1:1 real-world physical scale rendering of 3D models",
      "Interactive touch gesture controls: drag, rotate, and swap materials",
      "Environmental lighting estimation for realistic shadows and reflections",
    ],
    tech: ["Unity", "AR Foundation", "C#", "Blender (3D Modeling)", "PBR Textures"],
    github: "https://github.com/Kaushall2244/AR-Furniture-App",
    demo: "https://github.com/Kaushall2244/AR-Furniture-App",
  },
  {
    id: "tracksphere",
    imageSrc: "/Images/projects/tracksphere.svg",
    title: "TrackSphere",
    subtitle: "Real-Time Location Tracker",
    description:
      "High-accuracy live transport tracking and coordinate telemetry system with smart geofence boundary alerts.",
    category: "Mobile & Android",
    year: "2025",
    role: "Software Developer",
    status: "Production Ready",
    story:
      "Built to address the problem of tracking transport and mobile assets with pinpoint precision. The platform logs coordinate waypoints, estimates arrival times, and delivers real-time spatial updates.",
    features: [
      "Live coordinate streaming and positional telemetry updates",
      "Route waypoint history with speed and heading analytics",
      "Smart geofencing with proximity notifications",
      "High performance backend designed for low-latency updates",
    ],
    tech: ["Java", "Python", "GPS Telemetry", "Mapping APIs", "Sockets / REST"],
    github: "https://github.com/Kaushall2244/TrackSphere-Location-Tracker",
    demo: "https://github.com/Kaushall2244/TrackSphere-Location-Tracker",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

  // Interactive DayFlow geofence widget shown inside DayFlow's expanded modal
  const [tasks, setTasks] = useState([
    { id: 1, location: "Campus Library", text: "Read 2 chapters of Operating Systems", done: true },
    { id: 2, location: "Campus Gym", text: "30 min cardio and core workout", done: true },
    { id: 3, location: "Study Desk", text: "Code DayFlow geofence listener", done: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  const renderWidget = (id: string) => {
    if (id !== "dayflow") return undefined;

    return (
      <div className="p-4 sm:p-5 rounded-xl border border-[#171717]/12 dark:border-white/12 bg-[#f7f7f9] dark:bg-[#171717]">
        <div className="flex items-center justify-between mb-3 text-xs font-mono border-b border-[#171717]/10 dark:border-white/10 pb-2">
          <span className="font-bold flex items-center gap-1.5 text-[#171717] dark:text-[#FFF21A]">
            <Sparkles size={13} className="text-[#A66BFF]" />
            INTERACTIVE GEOFENCE PREVIEW
          </span>
          <span className="text-[#171717]/60 dark:text-white/60">
            {tasks.filter((t) => t.done).length}/{tasks.length} Done
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`flex items-center justify-between p-2.5 rounded-lg border transition-all cursor-pointer ${
                task.done
                  ? "bg-[#FFF21A]/35 dark:bg-[#FFF21A]/15 border-[#171717]/20 dark:border-[#FFF21A]/40 text-[#171717] dark:text-white"
                  : "bg-white dark:bg-white/5 border-[#171717]/10 dark:border-white/10 text-[#171717]/75 dark:text-white/75"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {task.done ? (
                  <CheckCircle2 size={16} className="text-[#171717] dark:text-[#FFF21A]" />
                ) : (
                  <Circle size={16} className="text-[#A66BFF]" />
                )}
                <span className={`text-xs font-medium ${task.done ? "line-through opacity-75" : ""}`}>
                  {task.text}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#171717]/55 dark:text-white/55 hidden sm:inline">
                {task.location}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="projects"
      aria-label="Featured Projects and Portfolio Works"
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
                03 // FEATURED PROJECTS
              </span>
            </motion.div>

            <div className="mt-5 max-w-2xl">
              <TextReveal
                text="Crafting impactful apps across mobile, web, AI, and augmented reality."
                variant="h2"
                className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight text-foreground"
              />
            </div>

            <p className="mt-3 text-sm text-foreground/65 font-mono">
              Click any project card to expand the full interactive case study.
            </p>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-1.5 glass-card p-1.5 rounded-2xl self-start md:self-auto">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  data-cursor-text="FILTER"
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 ${
                    active
                      ? "bg-[#171717] text-[#FFF21A] dark:bg-[#FFF21A] dark:text-[#171717] shadow-sm"
                      : "text-foreground/65 hover:text-foreground hover:bg-[#171717]/5 dark:hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Expandable Project Cards Grid */}
        <LayoutGroup id="featured-projects-grid">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-stretch">
            {filteredProjects.map((project, index) => {
              // Give the first 2 cards on All view a 3-column half-split and remaining 3 cards a 2-column trio on lg screens
              const spanClass =
                activeCategory === "All"
                  ? index < 2
                    ? "lg:col-span-3"
                    : "lg:col-span-2"
                  : "lg:col-span-3";

              return (
                <ExpandableProjectCard
                  key={project.id}
                  project={project}
                  isOpen={openProjectId === project.id}
                  onOpen={() => setOpenProjectId(project.id)}
                  onClose={() => setOpenProjectId(null)}
                  interactiveWidget={renderWidget(project.id)}
                  featuredSpan={spanClass}
                />
              );
            })}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}
