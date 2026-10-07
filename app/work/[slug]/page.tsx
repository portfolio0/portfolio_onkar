import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ALL_PROJECTS } from '@/lib/data/projects';
import { ProjectHero } from '@/components/project/ProjectHero';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = ALL_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} — Onkar Nanavare`,
    description: project.headline,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = ALL_PROJECTS.findIndex((p) => p.slug === slug);
  const project = ALL_PROJECTS[projectIndex];

  if (!project) {
    notFound();
  }

  const prevProject = projectIndex > 0 ? ALL_PROJECTS[projectIndex - 1] : ALL_PROJECTS[ALL_PROJECTS.length - 1];
  const nextProject = projectIndex < ALL_PROJECTS.length - 1 ? ALL_PROJECTS[projectIndex + 1] : ALL_PROJECTS[0];

  return (
    <div className="min-h-screen py-16 sm:py-24 px-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-20">
        {/* Project Header Banner */}
        <ProjectHero project={project} />

        {/* Section 1: Project Overview */}
        <section className="space-y-6 pt-4 border-t border-white/[0.08]">
          <div className="space-y-1">
            <span className="font-mono text-xs text-[#E05A38] uppercase tracking-wider block">
              OVERVIEW
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F6F3EC]">
              Project overview
            </h2>
          </div>

          <div className="space-y-4 font-sans text-base sm:text-lg text-[#9E9B91] leading-relaxed">
            {project.overviewParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* Section 2: What I built */}
        <section className="space-y-6 pt-12 border-t border-white/[0.08]">
          <div className="space-y-1">
            <span className="font-mono text-xs text-[#E05A38] uppercase tracking-wider block">
              CONTRIBUTION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F6F3EC]">
              {project.client ? 'My contribution' : 'What I built'}
            </h2>
          </div>

          <ul className="space-y-3 font-sans text-base text-[#F6F3EC]">
            {project.whatIBuilt.map((item, i) => (
              <li key={i} className="flex items-start space-x-3 bg-[#141311] border border-white/[0.06] p-4 rounded-lg">
                <span className="text-[#E05A38] font-bold text-lg leading-none mt-0.5">›</span>
                <span className="text-[#9E9B91] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 3: Technologies */}
        <section className="space-y-6 pt-12 border-t border-white/[0.08]">
          <div className="space-y-1">
            <span className="font-mono text-xs text-[#E05A38] uppercase tracking-wider block">
              STACK
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F6F3EC]">
              Technologies
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-[#141311] border border-white/[0.08] px-4 py-2 font-mono text-xs text-[#F6F3EC]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Section 4: What I learned */}
        <section className="space-y-6 pt-12 border-t border-white/[0.08]">
          <div className="space-y-1">
            <span className="font-mono text-xs text-[#E05A38] uppercase tracking-wider block">
              TAKEAWAYS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F6F3EC]">
              What I learned
            </h2>
          </div>

          <ul className="space-y-3 font-sans text-base text-[#9E9B91]">
            {project.whatILearned.map((item, i) => (
              <li key={i} className="flex items-start space-x-3">
                <span className="text-[#E05A38] font-mono mt-0.5">›</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 5: Links */}
        {(project.liveUrl || project.githubUrl) && (
          <section className="space-y-6 pt-12 border-t border-white/[0.08]">
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#E05A38] uppercase tracking-wider block">
                LINKS
              </span>
              <h2 className="font-serif text-3xl text-[#F6F3EC]">
                Explore this project
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 rounded-full bg-[#E05A38] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#F6F3EC] hover:bg-[#F06846] transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 rounded-full bg-[#141311] border border-white/[0.1] px-6 py-3 font-mono text-xs uppercase tracking-wider text-[#F6F3EC] hover:border-[#E05A38] transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </section>
        )}

        {/* Next / Prev Navigation */}
        <div className="pt-16 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href={`/work/${prevProject.slug}`}
              className="group flex flex-col justify-between rounded-xl bg-[#141311] border border-white/[0.08] p-6 transition-all hover:border-[#E05A38]"
            >
              <div className="flex items-center space-x-2 font-mono text-xs text-[#9E9B91] group-hover:text-[#E05A38] transition-colors">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>PREVIOUS PROJECT</span>
              </div>
              <span className="font-serif text-xl text-[#F6F3EC] mt-4 block">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col justify-between rounded-xl bg-[#141311] border border-white/[0.08] p-6 text-right transition-all hover:border-[#E05A38]"
            >
              <div className="flex items-center justify-end space-x-2 font-mono text-xs text-[#9E9B91] group-hover:text-[#E05A38] transition-colors">
                <span>NEXT PROJECT</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
              <span className="font-serif text-xl text-[#F6F3EC] mt-4 block">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
