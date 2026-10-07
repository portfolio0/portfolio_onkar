'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ProfilePortraitProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showStatus?: boolean;
}

export function ProfilePortrait({
  className = '',
  size = 'md',
  showStatus = true,
}: ProfilePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Mouse tilt animation coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    const xPct = clientX / width - 0.5;
    const yPct = clientY / height - 0.5;

    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const sizeClasses = {
    sm: 'w-[260px]',
    md: 'w-full max-w-[310px] sm:max-w-[340px] lg:max-w-[360px]',
    lg: 'w-full max-w-[400px]',
  };

  return (
    <div className={`relative flex items-center justify-center perspective-1000 ${className}`}>
      {/* Ambient background glowing aura */}
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#E05A38]/30 via-[#E59838]/20 to-transparent blur-2xl opacity-75 transition-opacity duration-500 group-hover:opacity-100" />

      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`group relative overflow-hidden rounded-2xl bg-[#141311] border-2 border-white/[0.15] p-2.5 transition-all duration-500 hover:border-[#E05A38] shadow-2xl ${sizeClasses[size]}`}
      >
        {/* Inner Frame */}
        <div className="relative w-full h-[360px] sm:h-[420px] overflow-hidden rounded-xl bg-[#1A1916]">
          {/* Main Photo */}
          <img
            src="/images/onkar.png"
            alt="Onkar Nanavare — Full Stack Developer"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 block"
          />

          {/* Subtle bottom vignette for badge contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A]/90 via-transparent to-black/10 pointer-events-none" />

          {/* Top Floating Badge */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
            <div className="flex items-center space-x-1.5 rounded-full bg-[#0C0B0A]/85 backdrop-blur-md px-3 py-1 text-[11px] font-mono text-[#F6F3EC] border border-white/[0.15] shadow-md">
              <span className="h-2 w-2 rounded-full bg-[#E05A38]" />
              <span className="font-semibold uppercase tracking-wider">ONKAR NANAVARE</span>
            </div>
            <div className="rounded-full bg-[#1C1B18]/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono text-[#E05A38] border border-[#E05A38]/30 font-semibold shadow-md">
              FULL STACK
            </div>
          </div>

          {/* Bottom Floating Status Bar */}
          {showStatus && (
            <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#0C0B0A]/90 backdrop-blur-md border border-white/[0.15] p-3 space-y-1.5 pointer-events-none z-10 transition-transform duration-300 group-hover:translate-y-[-2px] shadow-xl">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <div className="flex items-center space-x-2 text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="font-semibold">AVAILABLE TO JOIN</span>
                </div>
                <div className="flex items-center space-x-1 text-[#9E9B91]">
                  <MapPin className="h-3 w-3 text-[#E05A38]" />
                  <span>Pune, India</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-[#9E9B91] pt-1.5 border-t border-white/[0.08]">
                <span>MERN · PHP · MYSQL</span>
                <span className="text-[#E05A38] font-medium">REACT NATIVE</span>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
