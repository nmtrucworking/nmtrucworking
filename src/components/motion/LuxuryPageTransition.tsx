'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/components/brand/BrandMotionPrimitives';

interface LuxuryPageTransitionProps {
  children: React.ReactNode;
}

/**
 * Clean, deterministic Framer Motion route entrance — never fights child whileInView choreography
 */
export function LuxuryPageTransition({ children }: LuxuryPageTransitionProps) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: LUXURY_EASE }}
      className="min-w-0"
    >
      {children}
    </motion.div>
  );
}
