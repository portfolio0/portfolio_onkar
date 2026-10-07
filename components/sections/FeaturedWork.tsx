'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Code2 } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/lib/data/projects';
import { ProjectCard } from '@/components/project/ProjectCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function FeaturedWork() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 px-6 sm:px-8 lg:px-12 border-t border-white/[0.08] bg-[#0C0B0A]">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-16 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center space-x-3 font-mono text-xs text-[#E05A38]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
              <span className="uppercase tracking-widest">WHAT I HAVE BUILT</span>
            </div>
            <h2 className="font-serif fluid-display-1 font-normal text-[#F6F3EC] tracking-tight">
              Projects
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end space-y-4">
            <p className="font-sans text-sm text-[#9E9B91] max-w-sm leading-relaxed">
              A few things I&apos;ve built while working on real products and learning new technologies.
            </p>
            <MagneticButton magneticRadius={50} magneticStrength={0.25}>
              <Link
                href="/work"
                className="inline-flex items-center space-x-2 font-mono text-xs font-medium uppercase tracking-wider text-[#F6F3EC] hover:text-[#E05A38] transition-colors"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-12 gap-8 lg:gap-10 pt-16">
          {FEATURED_PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              featuredLayout={true}
            />
          ))}
        </div>

        {/* Bottom Link */}
        <div className="mt-16 text-center">
          <Link
            href="/work"
            className="inline-flex items-center space-x-2 font-mono text-xs text-[#9E9B91] hover:text-[#E05A38] transition-colors"
          >
            <span>See full project archive & more practice projects</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
