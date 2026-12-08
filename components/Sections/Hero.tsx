"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, Download, Cpu, Code2, Layers } from "lucide-react";
import MagneticWrapper from "../ui/Magnetic";
import InteractiveWord from "../ui/InteractiveWord";
import { useTheme } from "../Global/ThemeProvider";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="home"
      aria-label="Introduction and Developer Profile"
      className="relative min-h-[94vh] flex items-center pt-28 sm:pt-36 md:pt-40 pb-20 px-6 md:px-10 lg:px-20 border-b border-[#171717]/8 dark:border-white/8 bg-transparent overflow-hidden"
    >
      {/* Editorial Ambient Color Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] w-[420px] h-[420px] rounded-full bg-[#A66BFF]/14 dark:bg-[#A66BFF]/16 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[-6%] w-[360px] h-[360px] rounded-full bg-[#FFF21A]/25 dark:bg-[#FFF21A]/10 blur-[100px]"
      />

      {/* Structural subtle grid lines */}
      <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-[#171717]/6 dark:bg-white/6 z-20 pointer-events-none hidden md:block" />
      <div className="absolute right-4 sm:right-8 top-0 bottom-0 w-px bg-[#171717]/6 dark:bg-white/6 z-20 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start"
        >
          {/* Top Status Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl border border-[#171717]/12 dark:border-white/15 bg-white/90 dark:bg-[#1f1f1f]/90 backdrop-blur-xl shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A66BFF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#A66BFF]" />
              </span>
              <span className="font-mono text-xs text-[#171717] dark:text-white/90 font-bold tracking-wider uppercase">
                3rd-Year CSE Undergrad &amp; Developer
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#FFF21A] text-[#171717] font-mono text-[10px] font-black">
                2026
              </span>
            </div>
          </motion.div>

          {/* Signature Kinetic Hero Heading: DREAM. BUILD. PLAY. */}
          <motion.h1
            variants={itemVariants}
            className="font-black uppercase tracking-[-0.06em] leading-[0.84] flex flex-col items-start gap-1.5 select-none text-foreground z-10"
          >
            {/* DREAM. */}
            <div className="text-[44px] xs:text-[54px] sm:text-[80px] md:text-[110px] lg:text-[140px] xl:text-[160px] 2xl:text-[176px]">
              <MagneticWrapper range={60} actionFactor={0.15}>
                <InteractiveWord word="DREAM." />
              </MagneticWrapper>
            </div>

            {/* BUILD. with signature Volt Yellow tilted 'B' block */}
            <div className="text-[44px] xs:text-[54px] sm:text-[80px] md:text-[110px] lg:text-[140px] xl:text-[160px] 2xl:text-[176px] flex items-center">
              <MagneticWrapper range={60} actionFactor={0.15}>
                <div className="flex items-center">
                  <motion.span
                    whileHover={{
                      scale: 1.12,
                      rotate: -2,
                      y: -12,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 12,
                      mass: 0.1,
                    }}
                    className={`inline-flex items-center justify-center font-black -rotate-6 rounded-xl sm:rounded-2xl md:rounded-3xl px-2.5 sm:px-4 md:px-6 py-0 sm:py-1 mr-1.5 sm:mr-3 border-2 transition-transform duration-300 origin-bottom cursor-pointer bg-[#FFF21A] text-[#171717] ${
                      isDark
                        ? "border-white/40 shadow-[0_0_35px_rgba(255,242,26,0.45)]"
                        : "border-[#171717] shadow-[5px_5px_0px_#171717]"
                    }`}
                  >
                    B
                  </motion.span>
                  <InteractiveWord word="UILD." />
                </div>
              </MagneticWrapper>
            </div>

            {/* PLAY. in Electric Violet accent */}
            <div className="text-[44px] xs:text-[54px] sm:text-[80px] md:text-[110px] lg:text-[140px] xl:text-[160px] 2xl:text-[176px]">
              <MagneticWrapper range={60} actionFactor={0.15}>
                <InteractiveWord word="PLAY." isAccent />
              </MagneticWrapper>
            </div>
          </motion.h1>

          {/* Intro Narrative */}
          <motion.div variants={itemVariants} className="mt-8 sm:mt-10 max-w-2xl">
            <p className="text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed">
              Hi, I&apos;m{" "}
              <span className="inline-block px-2 py-0.5 rounded-md bg-[#FFF21A] text-[#171717] font-black border border-[#171717]/15">
                S Kaushall
              </span>
              . I build scalable software, native Android apps, modern web platforms, and interactive 3D experiences. Currently pursuing Computer Science &amp; Engineering in Coimbatore, India.
            </p>
          </motion.div>

          {/* Action CTAs */}
          <motion.div variants={itemVariants} className="mt-8 sm:mt-10 flex flex-wrap gap-4 items-center">
            <MagneticWrapper>
              <a
                href="#projects"
                className="group flex items-center gap-3 rounded-xl px-6 sm:px-7 py-3.5 font-bold transition-all duration-300 shadow-md bg-[#171717] text-white hover:bg-[#FFF21A] hover:text-[#171717] dark:bg-[#FFF21A] dark:text-[#171717] dark:hover:bg-[#A66BFF] dark:hover:text-white border border-[#171717] dark:border-[#FFF21A] text-sm"
              >
                <span>View Featured Projects</span>
                <span className="p-1 rounded-md bg-[#FFF21A] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#FFF21A] dark:bg-[#171717] dark:text-[#FFF21A] transition-colors">
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 rounded-xl border border-[#171717]/15 dark:border-white/15 bg-white dark:bg-[#1f1f1f] px-6 sm:px-7 py-3.5 text-foreground font-semibold transition-all duration-300 hover:border-[#A66BFF] hover:shadow-lg text-sm"
              >
                <span>Download Resume</span>
                <Download
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-0.5 text-[#A66BFF]"
                />
              </a>
            </MagneticWrapper>
          </motion.div>

          {/* 3-Color Showcase Discipline Strip */}
          <motion.div
            variants={itemVariants}
            className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 w-full border-t border-[#171717]/10 dark:border-white/10 pt-8 sm:pt-10"
          >
            {/* Card 1: Crisp White Surface */}
            <div className="p-6 rounded-2xl border border-[#171717]/12 dark:border-white/12 bg-white dark:bg-[#1f1f1f] shadow-sm hover:border-[#A66BFF] transition-colors">
              <div className="flex items-center gap-2.5 text-[#171717] dark:text-[#FFF21A] font-mono text-xs uppercase font-bold tracking-wider mb-2.5">
                <span className="p-1.5 rounded-lg bg-[#FFF21A] text-[#171717]">
                  <Cpu size={14} />
                </span>
                <span>Software &amp; Android</span>
              </div>
              <p className="text-foreground/75 text-sm leading-relaxed">
                Native Java apps in Android Studio, GPS location triggers, Room SQLite persistence, and Python tools.
              </p>
            </div>

            {/* Card 2: Signature Carbon #171717 Contrast Card */}
            <div className="p-6 rounded-2xl border border-[#171717] dark:border-white/15 bg-[#171717] text-white shadow-lg">
              <div className="flex items-center gap-2.5 text-[#FFF21A] font-mono text-xs uppercase font-bold tracking-wider mb-2.5">
                <span className="p-1.5 rounded-lg bg-[#FFF21A]/15 text-[#FFF21A] border border-[#FFF21A]/30">
                  <Code2 size={14} />
                </span>
                <span>Web &amp; eCommerce</span>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                Full-stack web applications with React, Next.js, TypeScript, Tailwind CSS, and WordPress deployments.
              </p>
            </div>

            {/* Card 3: Electric Violet #A66BFF Accent Card */}
            <div className="p-6 rounded-2xl border border-[#A66BFF]/35 bg-[#A66BFF]/10 dark:bg-[#A66BFF]/12 shadow-sm hover:border-[#A66BFF] transition-colors">
              <div className="flex items-center gap-2.5 text-[#6E34D9] dark:text-[#A66BFF] font-mono text-xs uppercase font-bold tracking-wider mb-2.5">
                <span className="p-1.5 rounded-lg bg-[#A66BFF] text-white">
                  <Layers size={14} />
                </span>
                <span>Game Dev &amp; 3D Media</span>
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed">
                Interactive gameplay in Unity &amp; Unreal Engine 5, Augmented Reality visualizers, and 3D assets in Blender.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
