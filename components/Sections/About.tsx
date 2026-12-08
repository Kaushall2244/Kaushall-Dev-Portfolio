"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, GraduationCap, ArrowRight, Laptop, Gamepad2, Video, Server } from "lucide-react";
import MagneticWrapper from "../ui/Magnetic";
import TextReveal from "../ui/TextReveal";

const skillCategories = [
  {
    title: "Software & Mobile",
    icon: Laptop,
    accent: "bg-[#FFF21A] text-[#171717]",
    skills: ["Java", "Python", "Android Studio", "SQLite / Room", "REST APIs"],
  },
  {
    title: "Web & CMS",
    icon: Server,
    accent: "bg-[#171717] text-[#FFF21A] dark:bg-white dark:text-[#171717]",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "WordPress"],
  },
  {
    title: "Game Dev & AR",
    icon: Gamepad2,
    accent: "bg-[#A66BFF] text-white",
    skills: ["Unity", "Unreal Engine 5", "C#", "AR Foundation", "Spatial Detection"],
  },
  {
    title: "3D & Post-Production",
    icon: Video,
    accent: "bg-[#171717] text-[#A66BFF] dark:bg-[#A66BFF]/20 dark:text-[#A66BFF]",
    skills: ["Blender (3D Modeling)", "PBR Texturing", "Adobe Premiere Pro", "DaVinci Resolve"],
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-label="About S Kaushall"
      className="relative overflow-hidden bg-transparent py-28 md:py-36 px-6 md:px-10 lg:px-20 border-t border-[#171717]/8 dark:border-white/8"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Section Header */}
        <div className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#A66BFF]" />
            <span className="font-mono text-xs uppercase tracking-[0.32em] font-bold text-[#171717] dark:text-[#FFF21A] bg-[#FFF21A] dark:bg-white/10 px-2.5 py-1 rounded">
              01 // ABOUT ME
            </span>
          </motion.div>

          <div className="mt-5 max-w-3xl">
            <TextReveal
              text="Computer Science student dedicated to building robust software, web systems, and interactive media."
              variant="h2"
              className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight tracking-tight"
            />
          </div>
        </div>

        {/* 2-Column Clean Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="rounded-2xl border border-[#171717]/12 dark:border-white/15 bg-white dark:bg-[#1f1f1f] overflow-hidden shadow-[0_18px_45px_rgba(23,23,23,0.08)]">
              <div className="p-5 pb-0">
                <div className="relative h-80 w-full rounded-xl overflow-hidden border border-[#171717]/10 dark:border-white/10 bg-[#f5f5f7] dark:bg-[#171717]">
                  <Image
                    src="/Images/profile.png"
                    alt="S Kaushall"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-[#171717]/10 dark:border-white/10 pb-3">
                  <span className="font-display font-black text-xl text-foreground">S Kaushall</span>
                  <span className="font-mono text-[10px] font-black px-2.5 py-1 rounded-md bg-[#FFF21A] text-[#171717] border border-[#171717]/15">
                    OPEN FOR ROLES
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-foreground/80 font-mono">
                  <GraduationCap size={15} className="text-[#A66BFF] shrink-0" />
                  <span>3rd Year B.E. Computer Science &amp; Engineering</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-foreground/80 font-mono">
                  <MapPin size={15} className="text-[#A66BFF] shrink-0" />
                  <span>Coimbatore, Tamil Nadu, India</span>
                </div>
              </div>

              {/* Carbon Strip Footer */}
              <div className="bg-[#171717] text-white px-6 py-4 grid grid-cols-3 gap-2 text-center border-t border-white/10">
                <div>
                  <div className="font-display font-black text-lg text-[#FFF21A]">16+</div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-white/60">GitHub Repos</div>
                </div>
                <div className="border-x border-white/10">
                  <div className="font-display font-black text-lg text-[#A66BFF]">246+</div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-white/60">LeetCode</div>
                </div>
                <div>
                  <div className="font-display font-black text-lg text-white">5+</div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-white/60">Core Builds</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Disciplines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4 text-base sm:text-lg text-foreground/80 leading-relaxed">
              <p>
                I am a 3rd-year Computer Science and Engineering undergraduate with a strong foundation in core software engineering, object-oriented programming, and full-stack web development.
              </p>
              <p>
                My projects range from building native Android apps with Java and location-aware geofencing to deploying production WordPress eCommerce platforms and engineering assistive computer vision tools in Python.
              </p>
              <p>
                Alongside software development, I build immersive game worlds in Unity and Unreal Engine 5, create 3D assets in Blender, and handle professional video post-production in Adobe Premiere Pro and DaVinci Resolve.
              </p>
            </div>

            <div className="mt-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCategories.map((cat) => {
                const IconComponent = cat.icon;
                return (
                  <div
                    key={cat.title}
                    className="p-5 rounded-2xl border border-[#171717]/10 dark:border-white/12 bg-white dark:bg-[#1f1f1f] shadow-sm hover:border-[#A66BFF] transition-all duration-300"
                  >
                    <div className="flex items-center gap-2.5 font-mono text-xs uppercase font-bold tracking-wider mb-3.5 text-foreground">
                      <span className={`p-1.5 rounded-lg ${cat.accent}`}>
                        <IconComponent size={14} />
                      </span>
                      <span>{cat.title}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#f5f5f7] dark:bg-white/5 border border-[#171717]/8 dark:border-white/10 text-foreground/85"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center gap-4">
              <MagneticWrapper>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-xs sm:text-sm font-bold bg-[#FFF21A] text-[#171717] hover:bg-[#171717] hover:text-[#FFF21A] border border-[#171717]/15 transition-all duration-300 shadow-sm"
                >
                  <span>Get in Touch</span>
                  <ArrowRight size={15} />
                </a>
              </MagneticWrapper>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
