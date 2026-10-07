'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Terminal } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

const WORK_TECH = [
  {
    category: 'Frontend',
    items: ['React.js', 'React Native', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'PHP', 'REST APIs'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'MongoDB'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite'],
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-6 sm:px-8 lg:px-12 border-t border-white/[0.08] bg-[#0C0B0A]">
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Section Header */}
        <div className="border-b border-white/[0.08] pb-12">
          <div className="flex items-center space-x-3 font-mono text-xs text-[#E05A38] mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
            <span className="uppercase tracking-widest">ABOUT ME</span>
          </div>
          <h2 className="font-serif fluid-display-1 font-normal text-[#F6F3EC] tracking-tight">
            A little about me
          </h2>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Column: Personal Story */}
          <div className="col-span-12 lg:col-span-7 space-y-6 font-sans text-base sm:text-lg text-[#9E9B91] leading-relaxed">
            <p>
              I&apos;m Onkar, a Full Stack Developer from Pune. I enjoy building web and mobile applications and learning by working on real projects.
            </p>
            <p>
              I have experience working with React, React Native, PHP, MySQL, Node.js, and MongoDB. As a Full Stack Developer at GharPey, I worked on real product features across the frontend, backend, database, admin panel, and mobile application.
            </p>
            <p>
              I&apos;m currently focused on improving my MERN stack skills and becoming a stronger full-stack developer.
            </p>

            {/* Currently Card */}
            <div className="mt-8 rounded-xl bg-[#141311] border border-white/[0.08] p-6 space-y-2">
              <div className="flex items-center space-x-2 font-mono text-xs text-[#E05A38] uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Currently</span>
              </div>
              <p className="font-sans text-sm text-[#F6F3EC] leading-relaxed">
                Learning and building with the MERN stack, while improving my skills in backend development, APIs, databases, and React Native.
              </p>
            </div>
          </div>

          {/* Right Column: What I work with */}
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <div className="rounded-xl bg-[#141311] border border-white/[0.08] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/[0.06] pb-4">
                <span className="font-mono text-xs text-[#E05A38] uppercase tracking-wider block">
                  STACK SUMMARY
                </span>
                <h3 className="font-serif text-2xl text-[#F6F3EC] mt-1">
                  What I work with
                </h3>
              </div>

              <div className="space-y-5">
                {WORK_TECH.map((group) => (
                  <div key={group.category} className="space-y-2">
                    <span className="font-mono text-xs text-[#6B6860] uppercase tracking-wider block">
                      {group.category}
                    </span>
                    <p className="font-sans text-sm text-[#F6F3EC]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <MagneticButton magneticRadius={40} magneticStrength={0.2}>
                  <Link
                    href="/about"
                    className="inline-flex items-center space-x-2 font-mono text-xs text-[#E05A38] hover:text-[#F06846] transition-colors"
                  >
                    <span>Read my full background & education</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
