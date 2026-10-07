'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, FileDown } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function Footer() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0C0B0A] text-[#F6F3EC] pt-20 pb-12 border-t border-white/[0.08] overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-12 pb-16 border-b border-white/[0.08] items-start">
          {/* Left Column: Branding */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-3">
              <span className="flex h-8 w-8 items-center justify-center rounded bg-[#1C1B18] text-xs font-bold text-[#E05A38] border border-white/[0.08]">
                ON
              </span>
              <span className="font-mono text-sm font-semibold tracking-wider uppercase">
                ONKAR NANAVARE
              </span>
            </div>
            <p className="font-sans text-sm text-[#9E9B91]">
              Full Stack Developer based in Pune, India.
            </p>
            <div className="pt-2">
              <a
                href="mailto:Onkarnanvare9@gmail.com"
                className="font-mono text-xs text-[#E05A38] hover:underline"
              >
                Onkarnanvare9@gmail.com
              </a>
            </div>
          </div>

          {/* Center Column: Navigation Links */}
          <div className="md:col-span-4 space-y-3 font-mono text-xs">
            <span className="text-[#6B6860] uppercase tracking-wider block">
              Pages
            </span>
            <div className="grid grid-cols-2 gap-2 text-[#9E9B91]">
              <Link href="/" className="hover:text-[#F6F3EC] transition-colors py-1">
                Home
              </Link>
              <Link href="/work" className="hover:text-[#F6F3EC] transition-colors py-1">
                Projects
              </Link>
              <Link href="/about" className="hover:text-[#F6F3EC] transition-colors py-1">
                About
              </Link>
              <Link href="/contact" className="hover:text-[#F6F3EC] transition-colors py-1">
                Contact
              </Link>
            </div>
          </div>

          {/* Right Column: Connect & Resume */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="text-[#6B6860] uppercase tracking-wider block">
              Connect
            </span>
            <div className="flex flex-col space-y-2 text-[#9E9B91]">
              <a
                href="https://github.com/portfolio0"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F6F3EC] transition-colors inline-flex items-center space-x-1"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F6F3EC] transition-colors inline-flex items-center space-x-1"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="/resume.pdf"
                download="Onkar_Nanavare_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E05A38] transition-colors inline-flex items-center space-x-1 text-[#F6F3EC]"
              >
                <span>Resume (PDF)</span>
                <FileDown className="h-3 w-3 text-[#E05A38]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#6B6860] gap-4">
          <p>© 2026 Onkar Nanavare</p>
          <button
            onClick={scrollToTop}
            className="text-[#9E9B91] hover:text-[#E05A38] transition-colors"
          >
            [ Back to Top ↑ ]
          </button>
        </div>
      </div>
    </footer>
  );
}
