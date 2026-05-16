'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface ContactButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  className?: string;
}

export function ContactButton({ children, className = '', ...props }: ContactButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #171033 100%)',
      }}
      className={`relative px-8 py-4 rounded-full font-medium text-white tracking-wide 
                 uppercase text-sm sm:text-base border border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.2)]
                 hover:shadow-[0_0_40px_rgba(99,102,241,0.5)] hover:border-indigo-400 transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
      {/* Inner subtle glow */}
      <div className="absolute inset-0 rounded-full border border-white/20 pointer-events-none" />
    </motion.button>
  );
}
