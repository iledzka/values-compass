'use client';

import { TextareaHTMLAttributes, forwardRef } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  subtext?: string;
  showCharCount?: boolean;
  currentLength?: number;
  minLength?: number;
  maxLength?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, subtext, showCharCount, currentLength = 0, minLength, maxLength, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-lg font-medium text-gray-900 mb-2">
            {label}
          </label>
        )}
        {subtext && (
          <p className="text-sm text-gray-600 mb-3">
            {subtext}
          </p>
        )}
        <textarea
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-lg border-2 border-gray-200
            focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200
            transition-all duration-200 resize-none
            ${className}
          `}
          {...props}
        />
        {showCharCount && (
          <div className="mt-2 text-sm text-gray-500 text-right">
            {currentLength} {minLength && `/ ${minLength} min`} {maxLength && `(max ${maxLength})`}
          </div>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
