'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '@/types/project';
import { cn } from '@/lib/utils';
import { EASINGS } from '@/lib/animations/easings';

interface ProjectCardProps {
  project: Project;
  index: number;
  featuredLayout?: boolean;
}

export function ProjectCard({ project, index, featuredLayout = true }: ProjectCardProps) {
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: EASINGS.expoOut }}
      className={cn(
        'group relative flex flex-col justify-between overflow-hidden rounded-lg bg-[#141311] border border-white/[0.08] transition-all duration-500 hover:border-white/[0.2]',
        featuredLayout ? project.gridSpan || 'col-span-12' : 'col-span-12 md:col-span-6'
      )}
    >
      <Link
        href={`/work/${project.slug}`}
        prefetch={true}
        data-cursor="view"
        data-cursor-text="VIEW"
        className="flex flex-col h-full p-6 sm:p-8 lg:p-10"
      >
        {/* Top Card Metadata */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-6 mb-8 font-mono text-xs text-[#9E9B91]">
          <div className="flex items-center space-x-3">
            <span className="text-[#E05A38] font-bold">{formattedIndex}</span>
            <span className="text-white/20">/</span>
            <span className="uppercase tracking-widest">{project.category}</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="hidden sm:inline-block text-[#6B6860]">{project.timeline}</span>
            <span className="rounded bg-[#1C1B18] px-2.5 py-1 text-[#F6F3EC] border border-white/[0.06]">
              {project.year}
            </span>
          </div>
        </div>

        {/* Middle Visual Preview Area */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-[#0E0D0B] border border-white/[0.06] mb-8">
          <div className="relative h-full w-full grayscale contrast-[1.08] transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.02]">
            <div 
              className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8"
              style={{
                background: `radial-gradient(circle at 75% 20%, ${project.accentColor}25 0%, transparent 65%), #0F0E0C`,
              }}
            >
              {/* Top badge */}
              <div className="flex items-center justify-between font-mono text-[10px] text-[#9E9B91]">
                <div className="flex items-center space-x-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accentColor }} />
                  <span>PROJECT</span>
                </div>
                <span>{project.role.split('&')[0]}</span>
              </div>

              {/* Center Architecture Teaser */}
              <div className="space-y-3 py-4">
                <span className="font-serif text-2xl sm:text-3xl font-light text-[#F6F3EC] tracking-tight block max-w-md">
                  {project.title}
                </span>
                <p className="font-mono text-xs text-[#9E9B91] max-w-sm line-clamp-2">
                  {project.tagline}
                </p>
              </div>

              {/* Bottom Tech Pill Row */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                {project.tags.slice(0, 4).map((tech, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-2 rounded bg-[#141311]/80 backdrop-blur-sm border border-white/[0.06] px-2.5 py-1 text-[11px] font-mono text-[#F6F3EC]"
                  >
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hover Action Badge overlay */}
          <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F3EC] text-[#0C0B0A] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        {/* Bottom Headline & Tags */}
        <div className="mt-auto space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F6F3EC] group-hover:text-[#E05A38] transition-colors">
              {project.headline}
            </h3>
          </div>

          <p className="font-sans text-sm text-[#9E9B91] leading-relaxed line-clamp-2">
            {project.overview}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] text-[#9E9B91] bg-[#1C1B18] px-2.5 py-1 rounded border border-white/[0.04]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
