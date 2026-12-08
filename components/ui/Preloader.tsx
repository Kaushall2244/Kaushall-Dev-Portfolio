"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });

  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const maskCircleRef = useRef<SVGCircleElement>(null);
  const rimCircleRef = useRef<SVGCircleElement>(null);

  const isHomePage = pathname === "/" || pathname === "";

  const startCenterOpening = useCallback(() => {
    const w = window.innerWidth || dimensions.width;
    const h = window.innerHeight || dimensions.height;
    const maxRadius = Math.hypot(w, h);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsFinished(true);
        document.body.style.overflow = "";
        onComplete?.();
      },
    });

    if (contentRef.current) {
      tl.to(contentRef.current, {
        scale: 0.75,
        opacity: 0,
        duration: 0.28,
        ease: "power2.in",
      });
    }

    const circleAnim = { r: 0 };
    tl.to(
      circleAnim,
      {
        r: maxRadius,
        duration: 0.8,
        ease: "power3.inOut",
        onUpdate: () => {
          if (maskCircleRef.current) {
            maskCircleRef.current.setAttribute("r", circleAnim.r.toString());
          }
          if (rimCircleRef.current) {
            rimCircleRef.current.setAttribute("r", circleAnim.r.toString());
            const progressRatio = circleAnim.r / maxRadius;
            const op = progressRatio > 0.6 ? (1 - progressRatio) / 0.4 : 1;
            rimCircleRef.current.setAttribute("opacity", op.toString());
          }
        },
      },
      "-=0.06"
    );
  }, [dimensions.width, dimensions.height, onComplete]);

  useEffect(() => {
    setMounted(true);
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    const originalOverflow = document.body.style.overflow;
    if (isHomePage) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("resize", updateDimensions);
      document.body.style.overflow = originalOverflow;
    };
  }, [isHomePage]);

  useEffect(() => {
    if (!mounted || !isHomePage) return;

    const counterObj = { val: 0 };
    const tween = gsap.to(counterObj, {
      val: 100,
      duration: 1.15,
      ease: "power2.inOut",
      onUpdate: () => {
        setProgress(Math.floor(counterObj.val));
      },
      onComplete: () => {
        startCenterOpening();
      },
    });

    return () => {
      tween.kill();
    };
  }, [mounted, isHomePage, startCenterOpening]);

  if (!isHomePage || isFinished) {
    return null;
  }

  const cx = dimensions.width / 2;
  const cy = dimensions.height / 2;

  return (
    <div
      ref={containerRef}
      aria-label="Loading portfolio experience"
      className="fixed inset-0 w-screen h-screen z-[999999] pointer-events-auto select-none overflow-hidden"
      style={{
        width: "100vw",
        height: "100dvh",
      }}
    >
      {/* Masked Carbon Dark Overlay (#171717) with Expanding Circular Iris */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        width="100%"
        height="100%"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        preserveAspectRatio="none"
      >
        <defs>
          <mask id="preloader-iris-mask">
            <rect width="100%" height="100%" fill="white" />
            <circle ref={maskCircleRef} cx={cx} cy={cy} r="0" fill="black" />
          </mask>
          <radialGradient id="preloader-aura" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#A66BFF" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#FFF21A" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#171717" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g mask="url(#preloader-iris-mask)">
          <rect width="100%" height="100%" fill="#171717" />
          <rect width="100%" height="100%" fill="url(#preloader-aura)" />
        </g>

        {/* Electric Volt Rim Ring */}
        <circle
          ref={rimCircleRef}
          cx={cx}
          cy={cy}
          r="0"
          fill="none"
          stroke="#FFF21A"
          strokeWidth="4"
          opacity="0"
        />
      </svg>

      {/* Center Content */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col justify-between items-center px-6 py-8 sm:py-10 z-10 pointer-events-none"
      >
        {/* Top Telemetry Strip */}
        <div className="w-full max-w-5xl flex justify-between items-center text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-white/55">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FFF21A] animate-pulse" />
            <span>PORTFOLIO // 2026</span>
          </div>
          <span className="text-[#A66BFF] font-bold">SYSTEM READY</span>
        </div>

        {/* Centered Monogram + Counter */}
        <div className="flex flex-col items-center justify-center my-auto">
          <div className="relative flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36">
            {/* Rotating Violet Dashed Orbit */}
            <svg
              className="absolute inset-0 w-full h-full animate-[spin_9s_linear_infinite]"
              viewBox="0 0 100 100"
              fill="none"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                stroke="#A66BFF"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                opacity="0.7"
              />
            </svg>

            {/* Counter-rotating Volt Corner Arcs */}
            <svg
              className="absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] animate-[spin_14s_linear_infinite_reverse]"
              viewBox="0 0 100 100"
              fill="none"
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="#FFF21A"
                strokeWidth="1.5"
                strokeDasharray="24 46"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>

            {/* Monogram Tile */}
            <div className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#FFF21A] flex items-center justify-center shadow-[0_0_40px_rgba(255,242,26,0.28)] border-2 border-white/15">
              <svg
                className="w-12 h-12 sm:w-14 sm:h-14"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M34 20L20 80H46L50 64H35L42 36H53L57 20H34Z" fill="#171717" />
                <path d="M60 38L77 38L63 80H47L60 38Z" fill="#171717" />
                <path d="M65 20L82 20L74 34H58L65 20Z" fill="#A66BFF" />
              </svg>
            </div>
          </div>

          {/* Numeric Progress + Dual-Color Track */}
          <div className="mt-7 flex flex-col items-center gap-3">
            <div className="flex items-baseline gap-1 font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
              <span>{String(progress).padStart(2, "0")}</span>
              <span className="text-sm sm:text-base font-mono text-[#FFF21A]">%</span>
            </div>

            <div className="w-44 h-1.5 bg-white/10 rounded-full overflow-hidden p-[1px]">
              <div
                className="h-full rounded-full transition-all duration-75 ease-out"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #A66BFF 0%, #FFF21A 100%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Identity Label */}
        <div className="pb-2 sm:pb-4 text-center flex flex-col items-center gap-1">
          <span className="font-mono font-bold text-xs sm:text-sm tracking-[0.42em] text-white uppercase">
            S KAUSHALL
          </span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
            Developer &amp; Interactive Creator
          </span>
        </div>
      </div>
    </div>
  );
}
