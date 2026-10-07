import { Variants } from 'framer-motion';
import { EASINGS } from './easings';

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASINGS.expoOut,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const wordRevealVariant: Variants = {
  hidden: {
    opacity: 0,
    y: '100%',
    rotateZ: 2,
  },
  visible: {
    opacity: 1,
    y: '0%',
    rotateZ: 0,
    transition: {
      duration: 0.9,
      ease: EASINGS.expoOut,
    },
  },
};

export const scaleRevealVariant: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: EASINGS.expoOut,
    },
  },
};

export const hairlineDrawVariant: Variants = {
  hidden: {
    scaleX: 0,
    originX: 0,
  },
  visible: {
    scaleX: 1,
    transition: {
      duration: 1.1,
      ease: EASINGS.cinematic,
    },
  },
};
