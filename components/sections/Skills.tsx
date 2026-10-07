'use client';

import React from 'react';
import { SKILLS_DATA } from '@/lib/data/skills';
import { TechMarquee } from '@/components/ui/TechMarquee';

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 px-6 sm:px-8 lg:px-12 border-t border-white/[0.08] bg-[#0C0B0A] overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-16 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center space-x-3 font-mono text-xs text-[#E05A38]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
              <span className="uppercase tracking-widest">WHAT I KNOW</span>
            </div>
            <h2 className="font-serif fluid-display-1 font-normal text-[#F6F3EC] tracking-tight">
              Skills
            </h2>
          </div>

          <p className="font-sans text-sm text-[#9E9B91] max-w-sm leading-relaxed">
            Technologies and tools I use to build web and mobile applications.
          </p>
        </div>

        {/* Tech Marquee Ticker */}
        <div className="my-10 border-y border-white/[0.08] py-4">
          <TechMarquee />
        </div>

        {/* Clean Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          {SKILLS_DATA.map((category) => (
            <div
              key={category.title}
              className="rounded-xl bg-[#141311] border border-white/[0.08] p-6 sm:p-8 space-y-6 transition-all hover:border-white/[0.15]"
            >
              <div className="border-b border-white/[0.06] pb-4">
                <h3 className="font-serif text-xl sm:text-2xl text-[#F6F3EC]">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-3 font-mono text-sm">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center space-x-2 text-[#9E9B91] hover:text-[#F6F3EC] transition-colors">
                    <span className="text-[#E05A38] text-xs">›</span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
