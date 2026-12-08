"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "../Global/ThemeProvider";

export default function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let dpr = 1;
    let isVisible = true;

    const mouse = {
      x: -2000,
      y: -2000,
      radius: 180,
      radiusSq: 180 * 180,
      active: false,
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      baseRadius: number;
      variant: "yellow" | "violet" | "dark";
      alpha: number;

      constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.22;
        this.vy = (Math.random() - 0.5) * 0.22;
        this.baseRadius = Math.random() * 1.5 + 2.2;
        this.radius = this.baseRadius;
        const roll = Math.random();
        if (roll < 0.48) {
          this.variant = "violet";
        } else if (roll < 0.84) {
          this.variant = "yellow";
        } else {
          this.variant = "dark";
        }
        this.alpha = isDark ? Math.random() * 0.25 + 0.55 : Math.random() * 0.18 + 0.72;
      }

      update(width: number, height: number) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) {
          this.x = 0;
          this.vx *= -1;
        } else if (this.x > width) {
          this.x = width;
          this.vx *= -1;
        }

        if (this.y < 0) {
          this.y = 0;
          this.vy *= -1;
        } else if (this.y > height) {
          this.y = height;
          this.vy *= -1;
        }

        if (mouse.active) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouse.radiusSq && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / mouse.radius) * 0.012;
            this.vx += (dx / dist) * force;
            this.vy += (dy / dist) * force;
            this.radius = this.baseRadius * 1.25;
          } else {
            this.radius = this.baseRadius;
          }
        } else {
          this.radius = this.baseRadius;
        }

        const maxSpeed = 0.55;
        const currentSpeed = Math.hypot(this.vx, this.vy);
        if (currentSpeed > maxSpeed) {
          this.vx = (this.vx / currentSpeed) * maxSpeed;
          this.vy = (this.vy / currentSpeed) * maxSpeed;
        }

        this.vx *= 0.96;
        this.vy *= 0.96;

        if (currentSpeed < 0.08) {
          this.vx += (Math.random() - 0.5) * 0.03;
          this.vy += (Math.random() - 0.5) * 0.03;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        const fillColor =
          this.variant === "violet"
            ? "#A66BFF"
            : this.variant === "yellow"
            ? "#FFF21A"
            : isDark
            ? "#FFFFFF"
            : "#171717";

        // Soft theme halo
        context.beginPath();
        context.arc(this.x, this.y, this.radius * 2.2, 0, Math.PI * 2);
        context.globalAlpha = this.variant === "yellow" && !isDark ? 0.35 : this.alpha * 0.2;
        context.fillStyle = this.variant === "dark" && !isDark ? "#A66BFF" : fillColor;
        context.fill();

        // Sharp core dot
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.globalAlpha = this.alpha;
        context.fillStyle = fillColor;
        context.fill();

        // Crisp #171717 micro-ring around Volt Yellow nodes on white canvas so they pop cleanly
        if (this.variant === "yellow" && !isDark) {
          context.globalAlpha = 0.75;
          context.lineWidth = 0.9;
          context.strokeStyle = "#171717";
          context.stroke();
        }
      }
    }

    const init = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      const count = width < 768 ? 14 : 24;
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(width, height));
      }
    };

    const handleResize = () => init();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -2000;
      mouse.y = -2000;
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    init();

    const maxDist = 145;
    const maxDistSq = maxDist * maxDist;

    const animate = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      const width = window.innerWidth;
      const height = window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update(width, height);
        particles[i].draw(ctx);
      }

      ctx.lineWidth = 0.9;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDist) * (isDark ? 0.28 : 0.24);

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            if (p1.variant === "yellow" || p2.variant === "yellow") {
              ctx.strokeStyle = isDark
                ? `rgba(255, 242, 26, ${alpha})`
                : `rgba(166, 107, 255, ${alpha * 1.05})`;
            } else {
              ctx.strokeStyle = `rgba(166, 107, 255, ${alpha * 1.1})`;
            }

            ctx.stroke();
          }
        }

        if (mouse.active) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouse.radiusSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / mouse.radius) * (isDark ? 0.38 : 0.32);

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle =
              p1.variant === "yellow" && isDark
                ? `rgba(255, 242, 26, ${alpha})`
                : `rgba(166, 107, 255, ${alpha})`;
            ctx.lineWidth = 1.05;
            ctx.stroke();
            ctx.lineWidth = 0.9;
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
