'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { EASINGS } from '@/lib/animations/easings';

interface SplitTextProps {
  children: string;
  className?: string;
  wordClassName?: string;
  charClassName?: string;
  by?: 'words' | 'chars';
  animateOnView?: boolean;
  delay?: number;
  stagger?: number;
}

export function SplitText({
  children,
  className = '',
  wordClassName = '',
  charClassName = '',
  by = 'words',
  animateOnView = false,
  delay = 0,
  stagger = 0.04,
}: SplitTextProps) {
  if (by === 'words') {
    const words = children.split(' ');

    if (!animateOnView) {
      return (
        <span className={cn('inline-block', className)}>
          {words.map((word, idx) => (
            <span key={idx} className={cn('inline-block overflow-hidden mr-[0.25em]', wordClassName)}>
              <span className="inline-block split-word">{word}</span>
            </span>
          ))}
        </span>
      );
    }

    return (
      <span className={cn('inline-block', className)}>
        {words.map((word, idx) => (
          <span key={idx} className="inline-block overflow-hidden mr-[0.28em] align-top">
            <motion.span
              className={cn('inline-block', wordClassName)}
              initial={{ y: '110%', opacity: 0, rotateZ: 2 }}
              whileInView={{ y: '0%', opacity: 1, rotateZ: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: delay + idx * stagger,
                ease: EASINGS.expoOut,
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    );
  }

  // by characters
  const characters = children.split('');

  if (!animateOnView) {
    return (
      <span className={cn('inline-block', className)}>
        {characters.map((char, idx) => (
          <span key={idx} className={cn('inline-block split-char', charClassName)}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={cn('inline-block', className)}>
      {characters.map((char, idx) => (
        <span key={idx} className="inline-block overflow-hidden">
          <motion.span
            className={cn('inline-block', charClassName)}
            initial={{ y: '120%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: delay + idx * stagger,
              ease: EASINGS.expoOut,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
