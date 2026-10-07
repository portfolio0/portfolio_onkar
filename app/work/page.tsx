'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ALL_PROJECTS } from '@/lib/data/projects';
import { ProjectCard } from '@/components/project/ProjectCard';
import { Search, Filter } from 'lucide-react';

const CATEGORIES = [
  { id: 'All', label: 'All Projects' },
  { id: 'Full Stack', label: 'Full Stack & MERN' },
  { id: 'Frontend', label: 'Frontend & React' },
];

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = ALL_PROJECTS.filter((p) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      p.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(selectedCategory.toLowerCase()));
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen py-16 sm:py-24 px-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="border-b border-white/[0.08] pb-16 space-y-6">
          <div className="flex items-center space-x-3 font-mono text-xs text-[#E05A38]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
            <span className="uppercase tracking-widest">WHAT I HAVE BUILT</span>
          </div>

          <h1 className="font-serif fluid-hero font-normal text-[#F6F3EC] leading-[0.96] tracking-tight">
            Projects
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#9E9B91] max-w-2xl leading-relaxed">
            A few things I&apos;ve built while working on real products and learning new technologies.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/[0.08]">
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[#6B6860] mr-2 flex items-center space-x-1.5">
              <Filter className="h-3.5 w-3.5" />
              <span>FILTER:</span>
            </span>
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all ${
                    isActive
                      ? 'bg-[#F6F3EC] text-[#0C0B0A] font-semibold'
                      : 'bg-[#141311] text-[#9E9B91] hover:text-[#F6F3EC] border border-white/[0.06]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[260px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#6B6860]" />
            <input
              type="text"
              placeholder="Search by tech or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full bg-[#141311] border border-white/[0.08] pl-10 pr-4 py-2 text-xs font-mono text-[#F6F3EC] placeholder-[#6B6860] focus:border-[#E05A38] focus:outline-none"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-12 gap-8 lg:gap-10 pt-12">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={idx}
                featuredLayout={false}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
