"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../Global/ThemeProvider";
import Magnetic from "./Magnetic";

interface Spark {
  id: number;
  x: number;
  y: number;
  color: string;
}

export default function ThemeLever() {
  const { theme, toggleTheme } = useTheme();
  const [sparks, setSparks] = useState<Spark[]>([]);
  const isDark = theme === "dark";

  const triggerSparks = () => {
    const colors = ["#FFF21A", "#A66BFF", "#171717", "#FFFFFF"];
    const newSparks: Spark[] = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 48,
      y: (Math.random() - 0.5) * 48,
      color: colors[i % colors.length],
    }));
    setSparks(newSparks);
    setTimeout(() => setSparks([]), 500);
  };

  const handleToggle = () => {
    triggerSparks();
    toggleTheme();
  };

  return (
    <div className="fixed top-4 right-4 sm:top-5 sm:right-8 z-50 select-none pointer-events-auto">
      <Magnetic range={30} actionFactor={0.25}>
        <motion.button
          type="button"
          onClick={handleToggle}
          data-cursor-text="THEME"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`relative flex items-center w-[68px] h-9 sm:w-[76px] sm:h-10 p-1 rounded-full cursor-pointer transition-all duration-300 shadow-lg backdrop-blur-2xl border ${
            isDark
              ? "bg-[#171717]/95 border-[#FFF21A]/50 hover:border-[#FFF21A]"
              : "bg-white/95 border-[#171717]/15 hover:border-[#A66BFF]"
          }`}
          aria-label="Toggle Light and Dark Theme"
        >
          {/* Background Slot Icons (always stay cleanly inside left/right halves) */}
          <div className="relative z-10 flex items-center justify-between w-full h-full px-1.5 pointer-events-none">
            <div className="flex items-center justify-center w-6 h-6">
              <Sun
                size={13}
                className={`transition-opacity duration-200 ${
                  isDark ? "text-white/40 opacity-100" : "opacity-0"
                }`}
              />
            </div>
            <div className="flex items-center justify-center w-6 h-6">
              <Moon
                size={13}
                className={`transition-opacity duration-200 ${
                  isDark ? "opacity-0" : "text-[#171717]/40 opacity-100"
                }`}
              />
            </div>
          </div>

          {/* Gliding Tactile Thumb with Centered Active Icon */}
          <div
            className={`absolute inset-1 flex items-center pointer-events-none ${
              isDark ? "justify-end" : "justify-start"
            }`}
          >
            <motion.div
              layout
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 32,
                mass: 0.6,
              }}
              className={`relative z-20 h-full aspect-square rounded-full flex items-center justify-center shadow-md transition-colors duration-300 ${
                isDark
                  ? "bg-[#262626] border border-[#FFF21A]/60 text-[#FFF21A]"
                  : "bg-[#FFF21A] border border-[#171717]/20 text-[#171717]"
              }`}
            >
              {isDark ? <Moon size={13} strokeWidth={2.4} /> : <Sun size={13} strokeWidth={2.4} />}
            </motion.div>
          </div>

          {/* Micro Spark Burst FX */}
          <AnimatePresence>
            {sparks.map((spark) => (
              <motion.div
                key={spark.id}
                initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                animate={{
                  opacity: 0,
                  scale: 0,
                  x: spark.x,
                  y: spark.y,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="absolute pointer-events-none rounded-full w-1.5 h-1.5 z-30"
                style={{
                  backgroundColor: spark.color,
                  top: "50%",
                  left: "50%",
                }}
              />
            ))}
          </AnimatePresence>
        </motion.button>
      </Magnetic>
    </div>
  );
}
