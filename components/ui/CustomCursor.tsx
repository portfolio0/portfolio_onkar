'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export type CursorState = 'default' | 'view' | 'link' | 'drag';

export function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [cursorText, setCursorText] = useState<string>('');
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isPointerFine, setIsPointerFine] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High-fidelity spring physics for buttery smooth tracking
  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if device supports fine pointer (mouse/trackpad, not touch screen)
    if (typeof window === 'undefined') return;

    const finePointerQuery = window.matchMedia('(pointer: fine)');
    setIsPointerFine(finePointerQuery.matches);

    const handlePointerChange = (e: MediaQueryListEvent) => {
      setIsPointerFine(e.matches);
    };
    finePointerQuery.addEventListener('change', handlePointerChange);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Dynamic state listener via data attributes
    const handleElementHover = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('[data-cursor]');
      if (target) {
        const type = target.getAttribute('data-cursor') as CursorState;
        const text = target.getAttribute('data-cursor-text') || '';
        setCursorState(type || 'link');
        setCursorText(text);
      } else {
        const isClickable = (e.target as HTMLElement)?.closest('a, button, input, textarea, [role="button"]');
        if (isClickable) {
          setCursorState('link');
          setCursorText('');
        } else {
          setCursorState('default');
          setCursorText('');
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleElementHover, { passive: true });
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      finePointerQuery.removeEventListener('change', handlePointerChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleElementHover);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isPointerFine || prefersReducedMotion) {
    return null;
  }

  const variants = {
    default: {
      width: 12,
      height: 12,
      backgroundColor: '#E05A38',
      border: '0px solid transparent',
      opacity: isVisible ? 0.85 : 0,
      scale: 1,
    },
    link: {
      width: 42,
      height: 42,
      backgroundColor: 'rgba(224, 90, 56, 0.15)',
      border: '1px solid #E05A38',
      opacity: isVisible ? 1 : 0,
      scale: 1.15,
    },
    view: {
      width: 96,
      height: 96,
      backgroundColor: '#F6F3EC',
      border: '0px solid transparent',
      opacity: isVisible ? 1 : 0,
      scale: 1,
    },
    drag: {
      width: 64,
      height: 64,
      backgroundColor: '#141311',
      border: '1px solid rgba(246, 243, 236, 0.2)',
      opacity: isVisible ? 1 : 0,
      scale: 1,
    },
  };

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full text-center shadow-lg will-change-transform"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={cursorState}
      variants={variants}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {cursorState === 'view' && (
        <span className="px-2 font-mono text-[10px] font-bold tracking-widest text-[#0C0B0A] uppercase">
          {cursorText || 'VIEW'}
        </span>
      )}
      {cursorState === 'drag' && (
        <span className="font-mono text-xs text-[#F6F3EC]">
          ↔
        </span>
      )}
    </motion.div>
  );
}
