"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function BackgroundParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <Particle key={i} index={i} />
      ))}
    </div>
  );
}

function Particle({ index }: { index: number }) {
  const [isMounted, setIsMounted] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setPos({ x: Math.random() * 100, y: Math.random() * 100 });
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="absolute" />;
  }

  const colorClass =
    index % 3 === 0
      ? "bg-[#A66BFF]/55"
      : index % 3 === 1
      ? "bg-[#FFF21A]/80 border border-[#171717]/40"
      : "bg-[#171717]/45 dark:bg-white/40";

  return (
    <motion.div
      className={`absolute w-1.5 h-1.5 rounded-full ${colorClass}`}
      initial={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      animate={{
        y: [0, Math.random() * 50 - 25, 0],
        x: [0, Math.random() * 50 - 25, 0],
        scale: [1, 1.4, 1],
      }}
      transition={{
        duration: 5 + Math.random() * 5,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}
