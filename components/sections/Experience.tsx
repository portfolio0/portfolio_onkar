'use client';

import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const EXPERIENCE_DATA = [
  {
    role: 'Full Stack Developer',
    company: 'GharPey',
    location: 'Pune',
    period: 'Jan 2026 — Jul 2026',
    description:
      'As a Full Stack Developer at GharPey, I worked on a society-based grocery platform across web, backend, database, admin, and mobile features.',
    bullets: [
      'Built and updated frontend and mobile screens.',
      'Developed PHP REST APIs.',
      'Worked with MySQL database tables and queries.',
      'Worked on product catalog, cart, checkout, and order functionality.',
      'Worked on admin features for products, shops, orders, and users.',
      'Fixed bugs and implemented new features based on real requirements.',
    ],
    technologies: ['PHP', 'MySQL', 'React Native', 'JavaScript', 'REST APIs', 'HTML', 'CSS'],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 px-6 sm:px-8 lg:px-12 border-t border-white/[0.08] bg-[#0C0B0A]">
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Section Header */}
        <div className="border-b border-white/[0.08] pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-3 font-mono text-xs text-[#E05A38]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
              <span className="uppercase tracking-widest">WHERE I HAVE WORKED</span>
            </div>
            <h2 className="font-serif fluid-display-1 font-normal text-[#F6F3EC] tracking-tight">
              Experience
            </h2>
          </div>
          <p className="font-sans text-sm text-[#9E9B91] max-w-md leading-relaxed">
            Hands-on product development and full-stack engineering experience.
          </p>
        </div>

        {/* Experience List */}
        <div className="space-y-8">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#141311] border border-white/[0.08] p-8 sm:p-12 space-y-8 transition-all hover:border-white/[0.15]"
            >
              {/* Header Info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1C1B18] text-[#E05A38] border border-white/[0.08]">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#F6F3EC]">
                      {exp.role}
                    </h3>
                  </div>
                  <div className="flex items-center space-x-4 font-mono text-xs text-[#9E9B91]">
                    <span className="text-[#F6F3EC] font-medium">{exp.company}</span>
                    <span className="text-white/20">·</span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3 text-[#E05A38]" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 font-mono text-xs text-[#E05A38] bg-[#1C1B18] px-4 py-2 rounded-full border border-white/[0.06] self-start md:self-auto">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="font-sans text-base text-[#9E9B91] leading-relaxed max-w-3xl">
                {exp.description}
              </p>

              {/* Bullets */}
              <div className="space-y-3">
                <span className="font-mono text-xs text-[#6B6860] uppercase tracking-wider block">
                  Key Contributions:
                </span>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 font-sans text-sm text-[#F6F3EC]">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <span className="text-[#E05A38] font-bold text-base leading-none mt-0.5">›</span>
                      <span className="text-[#9E9B91] leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-6 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[#6B6860] mr-2">TECH:</span>
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-[#1C1B18] px-3 py-1 font-mono text-xs text-[#F6F3EC] border border-white/[0.06]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
