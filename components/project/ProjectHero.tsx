'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { Project } from '@/types/project';
import { MagneticButton } from '@/components/ui/MagneticButton';

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <div className="border-b border-white/[0.08] pb-12 space-y-10">
      {/* Top Breadcrumb & Actions */}
      <div className="flex items-center justify-between font-mono text-xs text-[#9E9B91]">
        <Link
          href="/work"
          className="flex items-center space-x-2 text-[#9E9B91] hover:text-[#E05A38] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO ALL PROJECTS</span>
        </Link>

        <div className="flex items-center space-x-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-[#9E9B91] hover:text-[#F6F3EC] transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GITHUB</span>
            </a>
          )}
          {project.liveUrl && (
            <MagneticButton magneticRadius={40} magneticStrength={0.2}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 rounded-full bg-[#E05A38] text-[#F6F3EC] px-4 py-1.5 font-medium hover:bg-[#F06846] transition-colors"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </MagneticButton>
          )}
        </div>
      </div>

      {/* Main Title & Headline */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3 font-mono text-xs text-[#E05A38]">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.accentColor }} />
          <span>{project.year}</span>
          <span className="text-white/20">—</span>
          <span className="text-[#9E9B91] uppercase">{project.category}</span>
        </div>

        <h1 className="font-serif fluid-hero font-normal text-[#F6F3EC] leading-[0.96] tracking-tight max-w-5xl">
          {project.title}
        </h1>

        <p className="font-sans text-xl sm:text-2xl font-light text-[#9E9B91] max-w-3xl leading-relaxed">
          {project.headline}
        </p>
      </div>

      {/* Project Metadata Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/[0.08] font-mono text-xs">
        <div>
          <span className="block text-[#6B6860] uppercase tracking-wider">Role</span>
          <span className="text-[#F6F3EC] mt-1.5 block font-medium">{project.role}</span>
        </div>
        <div>
          <span className="block text-[#6B6860] uppercase tracking-wider">Type</span>
          <span className="text-[#F6F3EC] mt-1.5 block font-medium">{project.client || 'Personal Project'}</span>
        </div>
        <div>
          <span className="block text-[#6B6860] uppercase tracking-wider">Duration</span>
          <span className="text-[#F6F3EC] mt-1.5 block font-medium">{project.timeline}</span>
        </div>
        <div>
          <span className="block text-[#6B6860] uppercase tracking-wider">Main Tech</span>
          <span className="text-[#E05A38] mt-1.5 block font-medium">{project.tags.slice(0, 3).join(' · ')}</span>
        </div>
      </div>
    </div>
  );
}
