'use client';

import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  magneticRadius?: number;
  magneticStrength?: number;
  onClick?: () => void;
  as?: 'button' | 'div' | 'a';
  href?: string;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  className = '',
  magneticRadius = 100,
  magneticStrength = 0.35,
  onClick,
  as = 'button',
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const springConfig = { damping: 20, stiffness: 200, mass: 0.6 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.hypot(distanceX, distanceY);

    if (distance < magneticRadius) {
      x.set(distanceX * magneticStrength);
      y.set(distanceY * magneticStrength);
      if (!isHovered) setIsHovered(true);
    } else {
      x.set(0);
      y.set(0);
      if (isHovered) setIsHovered(false);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const content = (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-transform ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );

  if (as === 'a' && href) {
    return (
      <a href={href} target={target} rel={rel} className="inline-block no-underline">
        {content}
      </a>
    );
  }

  return content;
}
