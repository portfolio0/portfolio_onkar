'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowDownRight, FileDown, Github, Linkedin, Sparkles, MapPin } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ProfilePortrait } from '@/components/ui/ProfilePortrait';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useMousePosition } from '@/hooks/useMousePosition';
import { animateHeroEntrance } from './Hero.gsap';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { normalizedX, normalizedY } = useMousePosition();

  useEffect(() => {
    const cleanup = animateHeroEntrance(containerRef.current, {
      prefersReducedMotion,
    });
    return cleanup;
  }, [prefersReducedMotion]);

  const headlineText = 'I build web and mobile applications.';
  const headlineWords = headlineText.split(' ');

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden px-6 sm:px-8 lg:px-12 pt-8 pb-16"
    >
      {/* Background Graphic Watermark */}
      <div 
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none opacity-[0.03] transition-transform duration-700 ease-out z-0 overflow-hidden"
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `translate3d(${normalizedX * 16}px, ${normalizedY * 16}px, 0)`,
        }}
      >
        <span className="w-full text-center font-serif text-[12vw] sm:text-[13vw] font-bold leading-none text-[#F6F3EC] tracking-widest uppercase">
          ONKAR
        </span>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(246,243,236,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(246,243,236,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Top Meta Bar */}
      <div className="hero-label flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div className="flex items-center space-x-2 font-mono text-xs text-[#9E9B91]">
          <span className="flex h-2 w-2 rounded-full bg-[#E05A38]" />
          <span className="text-[#F6F3EC]">FULL STACK DEVELOPER · PUNE, INDIA</span>
        </div>

        <div className="flex items-center space-x-5 font-mono text-xs text-[#9E9B91]">
          <a
            href="https://github.com/portfolio0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 hover:text-[#F6F3EC] transition-colors"
          >
            <Github className="h-3.5 w-3.5 text-[#E05A38]" />
            <span>GitHub</span>
          </a>
          <span className="text-white/20">|</span>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 hover:text-[#F6F3EC] transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5 text-[#E05A38]" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="my-auto py-10 lg:py-14 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-x-12 items-start">
        {/* Left Column: Headline & Intro */}
        <div className="md:col-span-7 pr-0 lg:pr-6 space-y-8">
          <h1 className="font-serif fluid-hero font-normal text-[#F6F3EC] leading-[0.96] tracking-tight">
            {headlineWords.map((word, idx) => (
              <span
                key={idx}
                className="inline-block overflow-hidden mr-[0.24em] pb-1 align-top"
              >
                <span className={`hero-headline-word inline-block ${
                  word === 'web' || word === 'mobile' || word === 'applications.'
                    ? 'italic font-light text-[#E05A38]' 
                    : ''
                }`}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <div className="hero-subtext space-y-6">
            <p className="font-sans fluid-lead text-[#9E9B91] leading-relaxed max-w-2xl">
              I&apos;m Onkar Nanavare, a Full Stack Developer based in Pune. I work with React, React Native, Node.js, PHP, and MySQL, and I enjoy building real-world applications and learning new technologies through projects.
            </p>

            <div className="pt-4 border-t border-white/[0.06] text-xs font-mono text-[#9E9B91]">
              <span className="block text-[#6B6860] uppercase tracking-wider mb-2">Technologies</span>
              <span className="text-[#F6F3EC] font-medium text-sm">
                React · React Native · Node.js · PHP · MySQL
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hero-actions flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton magneticRadius={80} magneticStrength={0.3}>
              <Link
                href="/work"
                data-cursor="view"
                data-cursor-text="PROJECTS"
                className="group inline-flex items-center space-x-3 rounded-full bg-[#F6F3EC] px-7 py-3.5 text-xs font-mono font-medium tracking-wider text-[#0C0B0A] uppercase transition-all duration-300 hover:bg-[#E05A38] hover:text-[#F6F3EC] shadow-md"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
            </MagneticButton>

            <MagneticButton magneticRadius={60} magneticStrength={0.25}>
              <a
                href="/resume.pdf"
                download="Onkar_Nanavare_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 rounded-full border border-white/[0.15] bg-[#141311] px-6 py-3.5 text-xs font-mono font-medium tracking-wider text-[#F6F3EC] uppercase transition-colors hover:border-[#E05A38] hover:text-[#E05A38]"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Right Column: Profile Picture */}
        <div className="md:col-span-5 flex justify-center md:justify-end md:border-l md:border-white/[0.08] md:pl-6 lg:pl-10 self-start md:-mt-6 lg:-mt-10">
          <ProfilePortrait size="md" showStatus={false} />
        </div>
      </div>

      {/* Bottom Cue */}
      <div className="hero-scroll-cue flex items-center justify-between border-t border-white/[0.08] pt-6">
        <div className="flex items-center space-x-3 font-mono text-[11px] text-[#6B6860]">
          <Sparkles className="h-3.5 w-3.5 text-[#E05A38]" />
          <span>ONKAR NANAVARE · FULL STACK DEVELOPER · PUNE, INDIA</span>
        </div>

        <div className="flex items-center space-x-3 font-mono text-xs text-[#9E9B91]">
          <span className="tracking-widest uppercase text-[11px]">SCROLL TO EXPLORE</span>
          <div className="relative h-8 w-4 rounded-full border border-white/[0.2] flex items-start justify-center p-1">
            <div className="hero-scroll-indicator h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
          </div>
        </div>
      </div>
    </section>
  );
}
