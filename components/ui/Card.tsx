'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Card({ children, selected, onClick, className = '' }: CardProps) {
  const isInteractive = !!onClick;

  return (
    <motion.div
      onClick={onClick}
      whileHover={isInteractive ? { scale: 1.02 } : {}}
      whileTap={isInteractive ? { scale: 0.98 } : {}}
      className={`
        bg-white rounded-xl p-6 shadow-md border-2 transition-all duration-200
        ${selected ? 'border-orange-400 shadow-lg' : 'border-gray-100'}
        ${isInteractive ? 'cursor-pointer hover:shadow-lg' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
