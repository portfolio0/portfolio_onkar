import { Variants } from 'framer-motion';
import { EASINGS } from '@/lib/animations/easings';

export const navContainerVariants: Variants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: EASINGS.expoOut,
    },
  },
};

export const mobileMenuVariants: Variants = {
  closed: {
    opacity: 0,
    clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
    transition: {
      duration: 0.5,
      ease: EASINGS.cinematic,
      when: 'afterChildren',
    },
  },
  open: {
    opacity: 1,
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
    transition: {
      duration: 0.6,
      ease: EASINGS.expoOut,
      when: 'beforeChildren',
      staggerChildren: 0.08,
    },
  },
};

export const mobileMenuItemVariants: Variants = {
  closed: {
    opacity: 0,
    y: 40,
    rotateX: -15,
  },
  open: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.7,
      ease: EASINGS.expoOut,
    },
  },
};
