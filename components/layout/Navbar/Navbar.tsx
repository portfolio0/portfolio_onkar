'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { MobileMenu } from './MobileMenu';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { navContainerVariants } from './Navbar.variants';
import { FileDown } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/work' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Scroll background listener
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 40);
  });

  return (
    <>
      <motion.header
        variants={navContainerVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0C0B0A]/85 backdrop-blur-md border-b border-white/[0.08] py-4'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo & Branding */}
          <Link
            href="/"
            className="group flex items-center space-x-3 font-mono text-sm tracking-tight text-[#F6F3EC] focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded bg-[#1C1B18] text-xs font-bold text-[#E05A38] border border-white/[0.08] transition-colors group-hover:border-[#E05A38]">
              ON
            </span>
            <div className="flex flex-col">
              <span className="font-semibold tracking-wider text-xs uppercase text-[#F6F3EC]">
                ONKAR NANAVARE
              </span>
              <span className="text-[10px] text-[#9E9B91] font-normal tracking-widest uppercase">
                FULL STACK DEVELOPER
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 rounded-full border border-white/[0.08] bg-[#141311]/70 p-1.5 backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={true}
                  className="relative px-5 py-2 text-xs font-mono tracking-wider uppercase transition-colors"
                >
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      isActive ? 'text-[#0C0B0A] font-semibold' : 'text-[#9E9B91] hover:text-[#F6F3EC]'
                    }`}
                  >
                    {link.name}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute inset-0 z-0 rounded-full bg-[#F6F3EC]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA: Download Resume & Mobile Toggle */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <MagneticButton magneticRadius={60} magneticStrength={0.25}>
                <a
                  href="/resume.pdf"
                  download="Onkar_Nanavare_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 rounded-full bg-[#E05A38] px-5 py-2.5 text-xs font-mono font-medium tracking-wider text-[#F6F3EC] uppercase transition-all duration-300 hover:bg-[#F06846] shadow-sm"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center rounded-full border border-white/[0.1] bg-[#141311] text-[#F6F3EC] md:hidden focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <span
                className={`block h-0.5 w-5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? 'translate-y-1.5 rotate-45' : '-translate-y-1'
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? '-translate-y-1 -rotate-45' : 'translate-y-1'
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
