'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { EASINGS } from '@/lib/animations/easings';

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{
        duration: 0.5,
        ease: EASINGS.expoOut,
      }}
      className="flex-1 w-full"
    >
      {children}
    </motion.div>
  );
}
