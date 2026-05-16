'use client';

import { motion } from 'motion/react';
import React from 'react';

const navItems = ['About', 'Skills', 'Projects', 'Contact'];

export function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="w-full flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8 absolute top-0 z-50 text-indigo-100/90"
    >
      <div className="font-bold text-xl uppercase tracking-widest hidden sm:block"><a href="/">Portfolio</a></div>
      <div className="flex gap-6 md:gap-10 items-center justify-center sm:justify-end w-full sm:w-auto">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
          >
            {item}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
