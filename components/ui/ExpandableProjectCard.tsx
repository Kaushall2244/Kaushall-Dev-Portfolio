/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, X } from "lucide-react";

export interface ExpandableProjectItem {
  id: string;
  imageSrc: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  year: string;
  role: string;
  status: string;
  story: string;
  features: string[];
  tech: string[];
  github: string;
  demo: string;
}

interface ExpandableProjectCardProps {
  project: ExpandableProjectItem;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  interactiveWidget?: React.ReactNode;
  featuredSpan?: string;
}

export default function ExpandableProjectCard({
  project,
  isOpen,
  onOpen,
  onClose,
  interactiveWidget,
  featuredSpan = "",
}: ExpandableProjectCardProps) {
  const layoutId = `expandable-event-card-${project.id}`;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Collapsed Grid Card (Watermelon UI Expandable Event Card Pattern) */}
      <motion.div
        layoutId={layoutId}
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        data-cursor-text="EXPAND"
        className={`cursor-pointer overflow-hidden rounded-2xl bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 hover:border-[#A66BFF] dark:hover:border-[#FFF21A] transition-colors group shadow-[0_10px_30px_rgba(23,23,23,0.06)] hover:shadow-[0_22px_48px_rgba(23,23,23,0.12)] flex flex-col ${featuredSpan}`}
      >
        <motion.div
          layoutId={`image-container-${layoutId}`}
          className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#f5f5f7] dark:bg-[#171717] border-b border-[#171717]/8 dark:border-white/10"
        >
          <motion.img
            layoutId={`image-${layoutId}`}
            src={project.imageSrc}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Top Floating Status & Year Pills */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider bg-[#171717]/90 text-[#FFF21A] border border-white/15 backdrop-blur-md">
              {project.category}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold bg-white/95 text-[#171717] border border-[#171717]/15 shadow-sm">
              {project.year}
            </span>
          </div>
        </motion.div>

        <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E34D9] dark:text-[#A66BFF]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF]" />
                {project.status}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#171717]/55 dark:text-white/55 group-hover:text-[#171717] dark:group-hover:text-[#FFF21A] transition-colors">
                <span>Expand</span>
                <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <motion.h3
              layoutId={`title-${layoutId}`}
              className="text-lg sm:text-xl font-display font-black tracking-tight text-[#171717] dark:text-white mb-1.5"
            >
              {project.title}
            </motion.h3>

            <motion.p
              layoutId={`desc-${layoutId}`}
              className="text-[#171717]/65 dark:text-white/65 text-xs sm:text-sm leading-relaxed line-clamp-2"
            >
              {project.description}
            </motion.p>
          </div>

          <div className="pt-3 border-t border-[#171717]/8 dark:border-white/10 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold bg-[#f5f5f7] dark:bg-white/5 text-[#171717]/80 dark:text-white/80 border border-[#171717]/8 dark:border-white/10"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="px-2 py-1 rounded-md text-[10px] font-mono font-bold bg-[#FFF21A] text-[#171717]">
                +{project.tech.length - 3}
              </span>
            )}
          </div>
        </div>
      </motion.div>

      {/* Full-Screen Expandable Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-white/80 dark:bg-[#171717]/85 backdrop-blur-md"
            />

            <motion.div
              layoutId={layoutId}
              className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#1f1f1f] rounded-2xl overflow-hidden border border-[#171717]/15 dark:border-white/15 z-10 flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center bg-[#171717]/85 hover:bg-[#FFF21A] text-white hover:text-[#171717] rounded-full border border-white/20 transition-colors backdrop-blur-sm shadow-md"
              >
                <X size={16} />
              </button>

              <motion.div
                layoutId={`image-container-${layoutId}`}
                className="relative h-56 sm:h-72 w-full overflow-hidden shrink-0 bg-[#171717] border-b border-[#171717]/10 dark:border-white/10"
              >
                <motion.img
                  layoutId={`image-${layoutId}`}
                  src={project.imageSrc}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-[#FFF21A] text-[#171717]">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-[#A66BFF]/15 text-[#6E34D9] dark:text-[#A66BFF] border border-[#A66BFF]/30">
                    {project.status}
                  </span>
                  <span className="font-mono text-xs text-[#171717]/50 dark:text-white/50">
                    {"// "}
                    {project.year}
                  </span>
                </div>

                <motion.h3
                  layoutId={`title-${layoutId}`}
                  className="text-2xl sm:text-3xl font-display font-black tracking-tight text-[#171717] dark:text-white mb-2"
                >
                  {project.title}
                </motion.h3>

                <motion.p
                  layoutId={`desc-${layoutId}`}
                  className="text-[#6E34D9] dark:text-[#A66BFF] text-xs font-mono font-bold tracking-wider uppercase mb-6"
                >
                  {project.subtitle} &bull; {project.role}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  transition={{ type: "spring", duration: 0.35, bounce: 0, delay: 0.08 }}
                  className="text-[#171717]/80 dark:text-white/80 text-sm leading-relaxed space-y-6"
                >
                  <p>{project.story}</p>

                  {interactiveWidget && <div>{interactiveWidget}</div>}

                  <div>
                    <h4 className="text-[#171717] dark:text-white font-mono text-xs uppercase tracking-wider font-bold mb-3">
                      Key Engineering Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {project.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#171717]/75 dark:text-white/75"
                        >
                          <CheckCircle2 size={15} className="text-[#A66BFF] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[#171717] dark:text-white font-mono text-xs uppercase tracking-wider font-bold mb-3">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#f5f5f7] dark:bg-white/5 text-[#171717] dark:text-white/90 border border-[#171717]/10 dark:border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#171717]/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold border border-[#171717]/15 dark:border-white/15 bg-white dark:bg-[#171717] text-[#171717] dark:text-white hover:border-[#A66BFF] transition-all"
                      >
                        <Github size={14} className="text-[#A66BFF]" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold bg-[#FFF21A] text-[#171717] hover:bg-[#171717] hover:text-[#FFF21A] border border-[#171717]/15 transition-all shadow-sm"
                      >
                        <span>Live Preview</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
