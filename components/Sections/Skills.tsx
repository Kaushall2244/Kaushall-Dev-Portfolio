"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import TextReveal from "../ui/TextReveal";
import { useTheme } from "../Global/ThemeProvider";

export interface Skill {
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  tech: string[];
  featured?: boolean;
}

const skills: Skill[] = [
  {
    title: "Web & CMS Development",
    subtitle: "Responsive & Scalable Websites",
    description:
      "Crafting modern, accessible web interfaces and customized eCommerce storefronts using clean HTML, CSS, JavaScript, Next.js, and WordPress.",
    tag: "WEB & CMS",
    tech: ["HTML", "CSS", "JavaScript", "Next.js", "WordPress"],
    featured: false,
  },
  {
    title: "Software & Mobile Development",
    subtitle: "Native Apps & Core Logic",
    description:
      "Building robust mobile applications in Android Studio with location-based triggers, backed by structured object-oriented Java and Python scripts.",
    tag: "SOFTWARE & MOBILE",
    tech: ["Java", "Python", "Android Studio", "Geofencing APIs", "Algorithms"],
    featured: true,
  },
  {
    title: "Game Dev & Augmented Reality",
    subtitle: "Interactive Worlds & Spatial Computing",
    description:
      "Creating engaging game mechanics and real-world augmented reality visualizers with Unity, Unreal Engine 5, and AR technologies.",
    tag: "GAME DEV & AR",
    tech: ["Unity", "Unreal Engine 5", "AR Foundation", "C# / Blueprints", "Game Physics"],
    featured: true,
  },
  {
    title: "3D Modeling & Creative Editing",
    subtitle: "Cinematic Visuals & Motion",
    description:
      "Sculpting 3D models and environments in Blender, paired with high-impact color grading and professional post-production video editing.",
    tag: "3D & EDITING",
    tech: ["Blender", "Premiere Pro", "DaVinci Resolve", "3D Modeling", "Video Editing"],
    featured: false,
  },
];

function SkillCard({ index, skill }: { index: number; skill: Skill }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: -400, y: -400 });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const isDarkCard = skill.featured;
  const glowColor = isDarkCard
    ? "rgba(255, 242, 26, 0.14)"
    : isDark
    ? "rgba(166, 107, 255, 0.18)"
    : "rgba(166, 107, 255, 0.14)";

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMouse({ x: -400, y: -400 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
      className={`group relative overflow-hidden rounded-[28px] p-8 md:p-10 flex flex-col h-full transition-all duration-300 border ${
        isDarkCard
          ? "bg-[#171717] text-white border-[#171717] dark:border-white/15 shadow-[0_22px_55px_rgba(23,23,23,0.22)] hover:border-[#FFF21A]"
          : "bg-white dark:bg-[#1f1f1f] text-[#171717] dark:text-white border-[#171717]/12 dark:border-white/12 shadow-[0_14px_38px_rgba(23,23,23,0.06)] hover:border-[#A66BFF]"
      }`}
    >
      {/* Interactive mouse spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        animate={{
          background: `radial-gradient(280px circle at ${mouse.x}px ${mouse.y}px, ${glowColor}, transparent 75%)`,
        }}
        transition={{ duration: 0.08 }}
      />

      {/* Subtle grid inside card */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.04] z-0 pointer-events-none" />

      {/* Header Panel */}
      <div className="relative z-10 flex items-center justify-between mb-8">
        <span
          className={`font-mono text-xs uppercase tracking-widest rounded-xl px-3.5 py-1.5 font-black ${
            isDarkCard
              ? "bg-[#FFF21A] text-[#171717]"
              : "bg-[#171717] text-[#FFF21A] dark:bg-[#FFF21A] dark:text-[#171717]"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-md border ${
            isDarkCard
              ? "bg-[#A66BFF]/20 text-[#A66BFF] border-[#A66BFF]/40"
              : "bg-[#A66BFF]/12 text-[#6E34D9] dark:text-[#A66BFF] border-[#A66BFF]/30"
          }`}
        >
          {"// "}
          {skill.tag}
        </span>
      </div>

      {/* Body Content */}
      <div className="relative z-10 flex-grow">
        <h3
          className={`font-display font-black text-2xl md:text-3xl transition-colors duration-300 ${
            isDarkCard
              ? "text-white group-hover:text-[#FFF21A]"
              : "text-[#171717] dark:text-white group-hover:text-[#6E34D9] dark:group-hover:text-[#FFF21A]"
          }`}
        >
          {skill.title}
        </h3>
        <p
          className={`font-mono text-[11px] uppercase tracking-widest mt-1.5 font-bold ${
            isDarkCard ? "text-[#A66BFF]" : "text-[#6E34D9] dark:text-[#A66BFF]"
          }`}
        >
          {skill.subtitle}
        </p>
        <p
          className={`text-sm leading-relaxed mt-5 ${
            isDarkCard ? "text-white/75" : "text-[#171717]/75 dark:text-white/75"
          }`}
        >
          {skill.description}
        </p>
      </div>

      {/* Tech Tags */}
      <div
        className={`relative z-10 mt-8 pt-6 border-t flex flex-wrap gap-2 ${
          isDarkCard ? "border-white/12" : "border-[#171717]/10 dark:border-white/10"
        }`}
      >
        {skill.tech.map((tech) => (
          <motion.span
            key={tech}
            whileHover={{ y: -2, scale: 1.04 }}
            className={`font-mono text-[11px] rounded-lg px-3 py-1.5 transition-all duration-200 font-semibold border ${
              isDarkCard
                ? "bg-white/8 border-white/12 text-white/90 hover:border-[#FFF21A] hover:text-[#FFF21A]"
                : "bg-[#f5f5f7] dark:bg-white/5 border-[#171717]/10 dark:border-white/10 text-[#171717]/85 dark:text-white/85 hover:border-[#A66BFF]"
            }`}
          >
            {tech}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills and Superpowers"
      className="relative overflow-hidden py-28 md:py-36 px-6 md:px-10 lg:px-20 bg-transparent border-t border-[#171717]/8 dark:border-white/8"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Indicator Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-[#A66BFF]" />
          <span className="font-mono text-xs uppercase tracking-[0.32em] font-bold text-[#171717] dark:text-[#FFF21A] bg-[#FFF21A] dark:bg-white/10 px-2.5 py-1 rounded">
            02 // TECHNICAL TOOLKIT
          </span>
        </motion.div>

        <div className="mt-5 max-w-5xl">
          <TextReveal
            text="Core tools, frameworks, and technical stacks applied across projects."
            variant="h2"
            className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground leading-tight tracking-tight"
          />
        </div>

        {/* Dual Accent Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 160 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-8 h-1 rounded-full"
          style={{ background: "linear-gradient(90deg, #171717 0%, #A66BFF 55%, #FFF21A 100%)" }}
        />

        {/* Skill Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          {skills.map((skill, index) => (
            <SkillCard key={skill.title} index={index} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
