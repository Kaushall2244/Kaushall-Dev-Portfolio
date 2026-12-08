"use client";

import Link from "next/link";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Magnetic from "../ui/Magnetic";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "GitHub", href: "/#github" },
  { label: "LeetCode", href: "/#leetcode" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const { theme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDark = theme === "dark";

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const isCollapsed = isScrolled && !isHovered;

  return (
    <motion.nav
      aria-label="Primary Navigation"
      className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4 select-none pointer-events-none"
    >
      {/* Desktop & Mobile Floating Dock */}
      <motion.div
        layout
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        animate={{
          padding: isCollapsed ? "8px 14px" : "10px 16px",
          scale: isCollapsed ? 0.97 : 1,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className={`pointer-events-auto flex items-center justify-between md:justify-center gap-2 backdrop-blur-2xl rounded-2xl transition-all duration-300 border ${
          isDark
            ? "bg-[#171717]/92 border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
            : "bg-white/92 border-[#171717]/12 shadow-[0_14px_38px_rgba(23,23,23,0.08)]"
        }`}
      >
        {/* Brand Monogram */}
        <Link
          href="/#home"
          className="font-bold text-foreground tracking-tight px-1.5 whitespace-nowrap flex items-center gap-2 text-sm"
        >
          <span className="w-6 h-6 rounded-lg bg-[#171717] dark:bg-[#FFF21A] text-[#FFF21A] dark:text-[#171717] flex items-center justify-center font-display font-black text-xs shadow-sm">
            K
          </span>
          <span className="font-display font-black tracking-tight">KAUSHALL</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF]" />
        </Link>

        {/* Desktop Nav Links */}
        <motion.div
          animate={{
            opacity: isCollapsed ? 0 : 1,
            width: isCollapsed ? 0 : "auto",
          }}
          transition={{ duration: 0.28, ease: "easeInOut" }}
          style={{ overflow: isCollapsed ? "hidden" : "visible" }}
          className="hidden md:flex items-center gap-1 py-1"
        >
          {NAV_ITEMS.map((item) => (
            <Magnetic key={item.label} range={20} actionFactor={0.1}>
              <Link
                href={item.href}
                onMouseEnter={() => setHoveredLink(item.label)}
                onMouseLeave={() => setHoveredLink(null)}
                className={`relative inline-flex items-center justify-center px-3.5 py-2 text-xs lg:text-sm font-semibold transition-colors duration-200 z-10 whitespace-nowrap rounded-xl ${
                  hoveredLink === item.label
                    ? "text-[#171717]"
                    : isDark
                    ? "text-white/75 hover:text-white"
                    : "text-[#171717]/75 hover:text-[#171717]"
                }`}
              >
                {hoveredLink === item.label && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-[#FFF21A] shadow-sm"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10 leading-none">{item.label}</span>
              </Link>
            </Magnetic>
          ))}
        </motion.div>

        {/* Action CTA + Mobile Hamburger */}
        <div className="flex items-center gap-1.5">
          <Magnetic range={36} actionFactor={0.2}>
            <Link
              href="/#contact"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 whitespace-nowrap bg-[#171717] text-white hover:bg-[#A66BFF] hover:text-white dark:bg-[#FFF21A] dark:text-[#171717] dark:hover:bg-[#A66BFF] dark:hover:text-white shadow-sm"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight size={13} className="text-[#FFF21A] dark:text-[#171717]" />
            </Link>
          </Magnetic>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden p-2 rounded-xl border border-[#171717]/10 dark:border-white/15 bg-[#171717]/5 dark:bg-white/5 text-foreground hover:border-[#A66BFF] transition-colors"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className={`pointer-events-auto md:hidden mt-2 w-full max-w-xs rounded-2xl border p-3 backdrop-blur-2xl shadow-2xl ${
              isDark
                ? "bg-[#171717]/95 border-white/15"
                : "bg-white/95 border-[#171717]/12"
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-foreground/85 hover:bg-[#FFF21A] hover:text-[#171717] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={13} className="opacity-50" />
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#171717] text-[#FFF21A] dark:bg-[#FFF21A] dark:text-[#171717]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
