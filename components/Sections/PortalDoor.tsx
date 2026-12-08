"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { KeyRound, ArrowDown, Code2, Layers } from "lucide-react";
import { useTheme } from "../Global/ThemeProvider";

export default function PortalDoor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const chamberScale = useTransform(scrollYProgress, [0, 0.48, 0.76, 0.95], [1, 1, 3.5, 9]);
  const chamberOpacity = useTransform(scrollYProgress, [0.76, 0.93], [1, 0]);

  const leftDoorRotate = useTransform(scrollYProgress, [0.1, 0.48], [0, -115]);
  const rightDoorRotate = useTransform(scrollYProgress, [0.1, 0.48], [0, 115]);

  const glowOpacity = useTransform(scrollYProgress, [0.12, 0.48, 0.75], [0.1, 0.9, 1]);
  const flashOpacity = useTransform(scrollYProgress, [0.7, 0.85, 0.98], [0, 0.92, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[220vh] bg-transparent select-none z-10"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden [perspective:1200px]">
        {/* Ambient Chamber Background */}
        <div
          className={`absolute inset-0 pointer-events-none transition-colors duration-500 ${
            isDark
              ? "bg-[#171717]"
              : "bg-gradient-to-b from-[#ffffff] via-[#f7f7fa] to-[#ffffff]"
          }`}
        />
        <div
          className={`absolute inset-0 bg-grid-pattern pointer-events-none transition-opacity duration-500 ${
            isDark ? "opacity-25" : "opacity-45"
          }`}
        />

        {/* Flash Transition Layer */}
        <motion.div
          style={{ opacity: flashOpacity, willChange: "opacity" }}
          className={`pointer-events-none absolute inset-0 z-50 ${
            isDark ? "bg-[#171717]" : "bg-white"
          }`}
        />

        {/* Scroll Instruction Cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute top-12 sm:top-14 z-30 flex flex-col items-center gap-2 pointer-events-none"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#171717]/15 dark:border-white/15 bg-[#171717] text-white text-[11px] font-mono font-bold tracking-widest uppercase shadow-lg">
            <KeyRound size={13} className="text-[#FFF21A] animate-pulse" />
            <span>SCROLL DOWN TO UNLOCK THE VAULT</span>
          </div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="mt-1 text-[#A66BFF]"
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>

        {/* 3D Zooming Chamber Stage */}
        <motion.div
          style={{
            scale: chamberScale,
            opacity: chamberOpacity,
            transformStyle: "preserve-3d",
            willChange: "transform, opacity",
          }}
          className="relative flex items-center justify-center w-[340px] xs:w-[420px] sm:w-[540px] md:w-[680px] h-[520px] sm:h-[620px] md:h-[720px] transform-gpu"
        >
          {/* Internal Radiant Room Glow */}
          <motion.div
            style={{ opacity: glowOpacity, willChange: "opacity" }}
            className="absolute inset-6 rounded-3xl pointer-events-none z-0 flex items-center justify-center overflow-hidden transform-gpu bg-[#171717]"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-95 transform-gpu"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,242,26,0.88) 0%, rgba(166,107,255,0.48) 40%, rgba(23,23,23,0.95) 78%)",
              }}
            />
            <div className="absolute inset-0 bg-grid-pattern scale-125 opacity-40" />

            <div className="relative z-10 flex flex-col items-center text-center p-6">
              <span className="font-mono text-xs uppercase tracking-[0.35em] font-black px-4 py-1.5 rounded-lg bg-[#FFF21A] text-[#171717] shadow-lg">
                STUDIO REALM UNLOCKED
              </span>
              <h4 className="mt-4 font-display font-black text-2xl sm:text-4xl tracking-tight text-white drop-shadow-md">
                GITHUB LAB &amp; LEETCODE VAULT
              </h4>
            </div>
          </motion.div>

          {/* Grand Portal Outer Arch Frame */}
          <div
            className={`absolute -inset-4 sm:-inset-6 rounded-[40px] sm:rounded-[48px] border-2 z-20 pointer-events-none flex flex-col justify-between p-4 sm:p-6 transform-gpu transition-all duration-300 ${
              isDark
                ? "border-white/20 bg-[#171717]/95 shadow-[0_0_60px_rgba(166,107,255,0.2)] text-white"
                : "border-[#171717]/15 bg-white/95 shadow-[0_25px_60px_-10px_rgba(23,23,23,0.12)] text-[#171717]"
            }`}
          >
            <div className="flex items-center justify-between border-b border-[#171717]/10 dark:border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full animate-pulse bg-[#A66BFF]" />
                <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-[#171717] dark:text-[#FFF21A]">
                  S KAUSHALL // ARCHIVE VAULT
                </span>
              </div>
              <span className="font-mono text-[9px] sm:text-[10px] tracking-wider px-2 py-0.5 rounded bg-[#FFF21A] text-[#171717] font-bold">
                [ SECURE ACCESS ]
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-[#171717]/10 dark:border-white/10 pt-3 font-mono text-[8px] sm:text-[9px] text-[#171717]/50 dark:text-white/45">
              <span>LATITUDE: 11.0168° N</span>
              <span>ENTRANCE LEVEL 01</span>
            </div>
          </div>

          {/* DOUBLE 3D CARBON MONOLITH DOORS */}
          <div className="relative z-10 w-full h-full flex rounded-[32px] overflow-hidden shadow-2xl">
            {/* LEFT DOOR */}
            <motion.div
              style={{
                rotateY: leftDoorRotate,
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                willChange: "transform",
              }}
              className="w-1/2 h-full border-y border-l border-r border-white/15 relative flex flex-col justify-between p-6 sm:p-8 overflow-hidden shadow-2xl transform-gpu bg-gradient-to-br from-[#232323] via-[#171717] to-[#111111] text-white"
            >
              <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#FFF21A]/85 to-transparent" />

              <div className="relative z-10">
                <div className="w-9 h-9 rounded-xl border border-[#A66BFF]/40 bg-[#A66BFF]/15 text-[#A66BFF] flex items-center justify-center">
                  <Code2 size={16} />
                </div>
                <div className="mt-4 font-mono text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-white/60">
                  SECTION A
                </div>
              </div>

              <div className="relative z-10 my-auto text-left">
                <div className="font-display font-black text-xl sm:text-3xl tracking-tight leading-none text-white">
                  OPEN
                </div>
                <div className="font-mono text-[10px] tracking-widest uppercase font-bold mt-1 text-[#FFF21A]">
                  SOURCE
                </div>
              </div>

              {/* Volt Yellow Door Handle */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2 sm:w-2.5 h-16 sm:h-20 rounded-md bg-[#FFF21A] shadow-[0_0_18px_rgba(255,242,26,0.75)]" />

              <div className="relative z-10 font-mono text-[8px] font-medium text-white/35">
                AUTH: KAUSHALL_2244
              </div>
            </motion.div>

            {/* RIGHT DOOR */}
            <motion.div
              style={{
                rotateY: rightDoorRotate,
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                willChange: "transform",
              }}
              className="w-1/2 h-full border-y border-r border-l border-white/15 relative flex flex-col justify-between p-6 sm:p-8 overflow-hidden shadow-2xl transform-gpu bg-gradient-to-bl from-[#232323] via-[#171717] to-[#111111] text-white"
            >
              <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#FFF21A]/85 to-transparent" />

              <div className="relative z-10 text-right flex justify-end">
                <div className="w-9 h-9 rounded-xl border border-[#A66BFF]/40 bg-[#A66BFF]/15 text-[#A66BFF] flex items-center justify-center">
                  <Layers size={16} />
                </div>
              </div>

              <div className="relative z-10 my-auto text-right">
                <div className="font-display font-black text-xl sm:text-3xl tracking-tight leading-none text-white">
                  STUDIO
                </div>
                <div className="font-mono text-[10px] tracking-widest uppercase font-bold mt-1 text-[#A66BFF]">
                  VAULT
                </div>
              </div>

              {/* Volt Yellow Door Handle */}
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 sm:w-2.5 h-16 sm:h-20 rounded-md bg-[#FFF21A] shadow-[0_0_18px_rgba(255,242,26,0.75)]" />

              <div className="relative z-10 text-right font-mono text-[8px] font-medium text-white/35">
                ACCESS: GRANTED // 2026
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
