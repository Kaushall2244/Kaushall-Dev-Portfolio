"use client";

import { motion, Variants, AnimatePresence } from "framer-motion";
import { useState, FormEvent } from "react";
import { Send, Mail, ArrowRight, MessageSquare, Linkedin, Github } from "lucide-react";
import TextReveal from "../ui/TextReveal";
import Magnetic from "../ui/Magnetic";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 900));

    setIsSubmitting(false);
    setIsSent(true);
    setFormState({ name: "", email: "", message: "" });

    setTimeout(() => setIsSent(false), 4000);
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Collaboration"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-16 py-28 md:py-36 overflow-hidden bg-transparent border-t border-[#171717]/8 dark:border-white/8"
    >
      {/* Structural vertical guides */}
      <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-[#171717]/6 dark:bg-white/6 z-20 pointer-events-none hidden md:block" />
      <div className="absolute right-4 sm:right-8 top-0 bottom-0 w-px bg-[#171717]/6 dark:bg-white/6 z-20 pointer-events-none hidden md:block" />

      <div className="max-w-5xl w-full flex flex-col gap-14 relative z-10">
        {/* Header Panel */}
        <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#171717]/10 dark:border-white/10 pb-8">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-[#A66BFF]" />
              <span className="text-xs uppercase tracking-[0.28em] font-mono font-bold text-[#171717] dark:text-[#FFF21A] bg-[#FFF21A] dark:bg-white/10 px-2.5 py-1 rounded">
                06 // CONTACT &amp; COLLABORATION
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight text-foreground flex flex-col md:flex-row flex-wrap gap-x-4">
              <TextReveal text="Have a project in mind?" variant="h2" delayOffset={0.1} />
              <TextReveal text="Let's build together." className="text-[#A66BFF]" delayOffset={0.25} />
            </h2>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] text-[#171717] dark:text-white uppercase tracking-wider px-3.5 py-2 rounded-xl border border-[#171717]/12 dark:border-white/12 bg-white dark:bg-[#1f1f1f] font-bold shadow-sm">
            <MessageSquare size={13} className="text-[#A66BFF]" />
            <span>Open for Opportunities</span>
          </div>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Reach Out */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-7"
          >
            <motion.div variants={itemVariants}>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#6E34D9] dark:text-[#A66BFF] mb-3 font-bold">
                [ DIRECT REACH OUT ]
              </h3>
              <p className="text-sm text-foreground/75 leading-relaxed">
                Have an exciting project, collaborative idea, or just want to chat about web, software, game dev, or 3D? Reach out directly or drop a message below.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-4">
              <a
                href="mailto:githeshkaushall@gmail.com"
                data-cursor-text="EMAIL"
                className="group flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 hover:border-[#A66BFF] dark:hover:border-[#FFF21A] hover:translate-x-1.5 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#FFF21A] text-[#171717]">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] text-[#6E34D9] dark:text-[#A66BFF] uppercase tracking-widest font-bold">
                      Email
                    </span>
                    <span className="text-sm text-foreground font-mono font-medium">
                      githeshkaushall@gmail.com
                    </span>
                  </div>
                </div>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 text-[#A66BFF] transition-all duration-300" />
              </a>

              <a
                href="https://www.linkedin.com/in/kaushall22/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="LINKEDIN"
                className="group flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 hover:border-[#A66BFF] dark:hover:border-[#FFF21A] hover:translate-x-1.5 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#171717] text-[#FFF21A] dark:bg-white/10 dark:text-[#FFF21A]">
                    <Linkedin size={16} />
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] text-[#6E34D9] dark:text-[#A66BFF] uppercase tracking-widest font-bold">
                      LinkedIn
                    </span>
                    <span className="text-sm text-foreground font-mono font-medium">
                      linkedin.com/in/kaushall22
                    </span>
                  </div>
                </div>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 text-[#A66BFF] transition-all duration-300" />
              </a>

              <a
                href="https://github.com/Kaushall2244"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="GITHUB"
                className="group flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 hover:border-[#A66BFF] dark:hover:border-[#FFF21A] hover:translate-x-1.5 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[#A66BFF] text-white">
                    <Github size={16} />
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] text-[#6E34D9] dark:text-[#A66BFF] uppercase tracking-widest font-bold">
                      GitHub
                    </span>
                    <span className="text-sm text-foreground font-mono font-medium">
                      github.com/Kaushall2244
                    </span>
                  </div>
                </div>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 text-[#A66BFF] transition-all duration-300" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.2 }}
            className="lg:col-span-7 bg-white dark:bg-[#1f1f1f] border border-[#171717]/12 dark:border-white/12 p-8 md:p-10 rounded-[28px] relative overflow-hidden shadow-lg"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 relative z-10">
              {/* Name */}
              <div className="relative group flex flex-col gap-2 p-4 rounded-2xl bg-[#f7f7f9] dark:bg-[#171717] border border-[#171717]/10 dark:border-white/10 focus-within:border-[#A66BFF] transition-all duration-200">
                <label
                  className={`font-mono text-[10px] uppercase tracking-wider font-bold transition-colors duration-200 ${
                    focusedField === "name" ? "text-[#6E34D9] dark:text-[#FFF21A]" : "text-foreground/55"
                  }`}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your name"
                  className="bg-transparent text-sm text-foreground placeholder:text-foreground/35 py-1 outline-hidden"
                />
                <motion.div
                  initial={false}
                  animate={{ scaleX: focusedField === "name" ? 1 : 0 }}
                  className="absolute bottom-0 left-4 right-4 h-[2px] origin-left pointer-events-none bg-[#A66BFF]"
                />
              </div>

              {/* Email */}
              <div className="relative group flex flex-col gap-2 p-4 rounded-2xl bg-[#f7f7f9] dark:bg-[#171717] border border-[#171717]/10 dark:border-white/10 focus-within:border-[#A66BFF] transition-all duration-200">
                <label
                  className={`font-mono text-[10px] uppercase tracking-wider font-bold transition-colors duration-200 ${
                    focusedField === "email" ? "text-[#6E34D9] dark:text-[#FFF21A]" : "text-foreground/55"
                  }`}
                >
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="name@domain.com"
                  className="bg-transparent text-sm text-foreground placeholder:text-foreground/35 py-1 outline-hidden"
                />
                <motion.div
                  initial={false}
                  animate={{ scaleX: focusedField === "email" ? 1 : 0 }}
                  className="absolute bottom-0 left-4 right-4 h-[2px] origin-left pointer-events-none bg-[#A66BFF]"
                />
              </div>

              {/* Message */}
              <div className="relative group flex flex-col gap-2 p-4 rounded-2xl bg-[#f7f7f9] dark:bg-[#171717] border border-[#171717]/10 dark:border-white/10 focus-within:border-[#A66BFF] transition-all duration-200">
                <label
                  className={`font-mono text-[10px] uppercase tracking-wider font-bold transition-colors duration-200 ${
                    focusedField === "message" ? "text-[#6E34D9] dark:text-[#FFF21A]" : "text-foreground/55"
                  }`}
                >
                  Your Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Tell me about your project, idea, or just say hello..."
                  className="bg-transparent text-sm text-foreground placeholder:text-foreground/35 py-1 outline-hidden resize-none"
                />
                <motion.div
                  initial={false}
                  animate={{ scaleX: focusedField === "message" ? 1 : 0 }}
                  className="absolute bottom-0 left-4 right-4 h-[2px] origin-left pointer-events-none bg-[#A66BFF]"
                />
              </div>

              {/* Submit Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="text-[11px] font-mono text-foreground/55">
                  <AnimatePresence mode="wait">
                    {isSubmitting ? (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-[#6E34D9] dark:text-[#A66BFF] animate-pulse font-bold"
                      >
                        Sending your message...
                      </motion.span>
                    ) : isSent ? (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-[#171717] dark:text-[#FFF21A] bg-[#FFF21A] dark:bg-[#A66BFF]/20 px-2.5 py-1 rounded font-bold"
                      >
                        Message sent successfully. Thank you for reaching out.
                      </motion.span>
                    ) : (
                      <span>Replies typically sent within 24 hours.</span>
                    )}
                  </AnimatePresence>
                </div>

                <Magnetic range={30} actionFactor={0.25}>
                  <button
                    type="submit"
                    disabled={isSubmitting || isSent}
                    className="flex items-center gap-2 font-mono text-xs font-bold px-7 py-3.5 rounded-xl hover:scale-[1.02] active:scale-98 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none shadow-md bg-[#171717] text-white hover:bg-[#FFF21A] hover:text-[#171717] dark:bg-[#FFF21A] dark:text-[#171717] dark:hover:bg-[#A66BFF] dark:hover:text-white border border-[#171717]/15"
                  >
                    <span>Send Message</span>
                    <Send size={13} className={isSubmitting ? "animate-ping" : ""} />
                  </button>
                </Magnetic>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
