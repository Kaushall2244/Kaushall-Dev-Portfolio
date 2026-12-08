"use client";

import { motion } from "framer-motion";
import { useTheme } from "../Global/ThemeProvider";

interface InteractiveWordProps {
  word: string;
  isAccent?: boolean;
}

export default function InteractiveWord({ word, isAccent = false }: InteractiveWordProps) {
  const letters = word.split("");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const defaultColor = isDark ? "#ffffff" : "#171717";
  const accentColor = isDark ? "#FFF21A" : "#A66BFF";
  const hoverColor = isAccent ? (isDark ? "#A66BFF" : "#171717") : isDark ? "#FFF21A" : "#A66BFF";
  const glowRgb = isAccent ? (isDark ? "166, 107, 255" : "255, 242, 26") : isDark ? "255, 242, 26" : "166, 107, 255";

  return (
    <span className="inline-block select-none">
      {letters.map((letter, idx) => (
        <motion.span
          key={idx}
          className="inline-block origin-bottom font-black transition-colors duration-200"
          style={{
            display: "inline-block",
            color: isAccent ? accentColor : defaultColor,
          }}
          whileHover={{
            y: -18,
            scale: 1.14,
            rotate: idx % 2 === 0 ? 5 : -5,
            color: hoverColor,
            textShadow: `0 6px 24px rgba(${glowRgb}, 0.45)`,
          }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 14,
            mass: 0.1,
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
}
