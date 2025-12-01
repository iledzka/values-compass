'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface ChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export function Chip({ label, selected, onClick, disabled }: ChipProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`
        relative px-4 py-2 rounded-full text-sm font-medium
        transition-all duration-200
        ${selected
          ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-lg'
          : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-orange-300'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      {selected && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 bg-white rounded-full p-0.5"
        >
          <Check className="w-3 h-3 text-orange-500" />
        </motion.span>
      )}
      {label}
    </motion.button>
  );
}
