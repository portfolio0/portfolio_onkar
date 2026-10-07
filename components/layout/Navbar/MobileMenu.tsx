'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { mobileMenuVariants, mobileMenuItemVariants } from './Navbar.variants';
import { ArrowUpRight, FileDown } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

const NAV_ITEMS = [
  { name: 'Home', href: '/', number: '01' },
  { name: 'Projects', href: '/work', number: '02' },
  { name: 'About', href: '/about', number: '03' },
  { name: 'Contact', href: '/contact', number: '04' },
];

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={mobileMenuVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0C0B0A]/95 backdrop-blur-2xl px-8 pt-28 pb-12 text-[#F6F3EC] md:hidden overflow-y-auto"
        >
          {/* Navigation Links */}
          <div className="flex flex-col space-y-6 mt-4">
            <span className="font-mono text-xs text-[#9E9B91] uppercase tracking-widest">
              Navigation
            </span>
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <motion.div key={item.href} variants={mobileMenuItemVariants}>
                  <Link
                    href={item.href}
                    prefetch={true}
                    onClick={onClose}
                    className="group flex items-baseline justify-between border-b border-white/[0.08] pb-4 transition-colors hover:text-[#E05A38]"
                  >
                    <div className="flex items-baseline space-x-4">
                      <span className="font-mono text-xs text-[#9E9B91] group-hover:text-[#E05A38]">
                        {item.number}
                      </span>
                      <span className={`font-serif text-3xl font-normal ${isActive ? 'text-[#E05A38]' : 'text-[#F6F3EC]'}`}>
                        {item.name}
                      </span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#9E9B91] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#E05A38]" />
                  </Link>
                </motion.div>
              );
            })}

            <motion.div variants={mobileMenuItemVariants} className="pt-4">
              <a
                href="/resume.pdf"
                download="Onkar_Nanavare_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="inline-flex items-center justify-center space-x-2 w-full rounded-full bg-[#E05A38] py-3 text-xs font-mono font-medium tracking-wider text-[#F6F3EC] uppercase transition-colors hover:bg-[#F06846]"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Bottom metadata */}
          <motion.div
            variants={mobileMenuItemVariants}
            className="flex flex-col space-y-4 pt-8 border-t border-white/[0.08]"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#9E9B91]">
              <span>ONKAR NANAVARE</span>
              <span>PUNE, INDIA</span>
            </div>
            <div className="flex space-x-6 text-sm font-mono text-[#F6F3EC]">
              <a
                href="https://github.com/portfolio0"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E05A38] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E05A38] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
