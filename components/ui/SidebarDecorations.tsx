"use client";

export default function SidebarDecorations() {
  return (
    <div className="fixed inset-0 pointer-events-none z-30 hidden 2xl:block select-none">
      {/* Right Runway Guide */}
      <div className="absolute right-8 top-32 bottom-32 w-px bg-[#171717]/12 dark:bg-white/10 flex flex-col justify-between items-center">
        <span className="absolute -right-3 -top-6 text-[9px] font-mono tracking-wider text-[#171717]/45 dark:text-white/35 uppercase font-semibold">
          [TOP]
        </span>

        <div className="flex items-center gap-2 text-[9px] font-mono tracking-[0.25em] text-[#171717]/45 dark:text-white/35 transform rotate-90 origin-center whitespace-nowrap my-auto font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF]" />
          <span>KAUSHALL // PORTFOLIO</span>
        </div>

        <span className="absolute -right-3 -bottom-6 text-[9px] font-mono tracking-wider text-[#171717]/45 dark:text-white/35 uppercase font-semibold">
          [END]
        </span>
      </div>
    </div>
  );
}
