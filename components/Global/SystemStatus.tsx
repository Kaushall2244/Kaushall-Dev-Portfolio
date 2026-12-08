"use client";

import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

export default function SystemStatus() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className={`fixed bottom-0 left-0 right-0 z-30 flex justify-between items-center px-4 sm:px-6 py-1.5 sm:py-2 backdrop-blur-2xl border-t select-none transition-colors duration-300 ${
        isDark
          ? "bg-[#171717]/92 border-white/10 text-white/80"
          : "bg-white/92 border-[#171717]/10 text-[#171717]"
      }`}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full animate-pulse bg-[#A66BFF] ring-2 ring-[#FFF21A]/70" />
          <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider font-bold truncate max-w-[210px] sm:max-w-none">
            Status: Open for Software &amp; Web Engineering Roles
          </span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-4">
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#171717]/55 dark:text-white/55 font-medium">
          Focused on: Android, Next.js, Java, Unity
        </span>
      </div>

      <div className="hidden xs:flex items-center gap-2 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider font-semibold">
        <span className="px-2 py-0.5 rounded bg-[#FFF21A] text-[#171717] font-bold">
          Coimbatore, India
        </span>
      </div>
    </motion.div>
  );
}
