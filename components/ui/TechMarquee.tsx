'use client';

import React from 'react';
import { TECH_MARQUEE_ITEMS, MarqueeSkillItem } from '@/lib/data/skills';
import { TechLogo } from '@/components/ui/TechLogo';

interface TechMarqueeProps {
  className?: string;
  speed?: 'normal' | 'fast' | 'slow';
  reverse?: boolean;
}

export function TechMarquee({ className = '', reverse = false }: TechMarqueeProps) {
  const items = TECH_MARQUEE_ITEMS;
  // Duplicate 4 times to ensure seamless infinite looping on ultra-wide screens
  const marqueeList = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`group relative overflow-hidden py-4 select-none [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] ${className}`}
    >
      <div
        className={`flex w-max space-x-4 group-hover:[animation-play-state:paused] ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
        style={{
          animationDuration: '40s',
        }}
      >
        {marqueeList.map((tech: MarqueeSkillItem, idx: number) => (
          <div
            key={`${tech.name}-${idx}`}
            className="flex items-center space-x-3 rounded-full bg-[#141311]/90 border border-white/[0.08] px-4 py-2 transition-all duration-300 hover:border-white/[0.25] hover:bg-[#1C1B18] hover:scale-105 shadow-sm group/item"
          >
            <div className="flex h-5 w-5 items-center justify-center shrink-0">
              <TechLogo name={tech.name} size={16} className="h-4 w-4" />
            </div>

            <span className="font-mono text-xs font-medium tracking-wide text-[#F6F3EC] group-hover/item:text-[#E05A38] transition-colors whitespace-nowrap">
              {tech.name}
            </span>

            <span className="hidden sm:inline-block rounded-full bg-[#0C0B0A] border border-white/[0.06] px-2 py-0.5 font-mono text-[9px] text-[#6B6860] uppercase tracking-wider whitespace-nowrap">
              {tech.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
