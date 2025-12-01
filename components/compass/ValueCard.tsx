'use client';

import { motion } from 'framer-motion';
import { AlertCircle, HelpCircle } from 'lucide-react';
import { Value } from '@/types';

interface ValueCardProps {
  value: Value;
  index: number;
}

export function ValueCard({ value, index }: ValueCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
    >
      <h3 className="text-2xl font-semibold text-gray-900 mb-4">
        {value.label}
      </h3>
      
      <p className="text-gray-700 leading-relaxed mb-6">
        {value.statement}
      </p>
      
      <div className="flex items-start gap-3 mb-4 p-4 bg-blue-50 rounded-lg">
        <HelpCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-blue-900 italic">
          {value.guidingQuestion}
        </p>
      </div>
      
      <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg">
        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-900">
          {value.redFlag}
        </p>
      </div>
    </motion.div>
  );
}
