'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';

const row1Images = [
  '/internship.jpeg',
  '/srijan.jpeg',
  '/phoenix.jpeg',
  '/eibs.jpg',
  '/dps2.jpeg',
];

const row2Images = [
  '/lifeskill.jpg',
  '/dps1.jpeg',
  '/Hackheritage.jpg',
  '/ideatex.jpg',
  '/enginow.jpg',
];

export function TechStackMarqueeSection() {
  const { scrollYProgress } = useScroll();
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-50%', '0%']);

  return (
    <section className="min-h-screen py-20 w-full overflow-hidden bg-[#030303] flex flex-col justify-center">
      <div className="flex flex-col gap-3">
        {/* Row 1 */}
        <motion.div style={{ x: x1 }} className="flex gap-3 w-max">
          {[...row1Images, ...row1Images, ...row1Images].map((src, i) => (
            <div key={i} className="w-[300px] h-[200px] sm:w-[420px] sm:h-[270px] rounded-2xl overflow-hidden relative shrink-0 group">
              <Image 
                src={src} 
                alt="Tech preview" 
                fill 
                className="object-cover filter grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl group-hover:ring-indigo-500/50 transition-colors duration-500 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
            </div>
          ))}
        </motion.div>

        {/* Row 2 */}
        <motion.div style={{ x: x2 }} className="flex gap-3 w-max">
          {[...row2Images, ...row2Images, ...row2Images].map((src, i) => (
            <div key={i} className="w-[300px] h-[200px] sm:w-[420px] sm:h-[270px] rounded-2xl overflow-hidden relative shrink-0 group">
              <Image 
                src={src} 
                alt="Project preview" 
                fill 
                className="object-cover filter grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl group-hover:ring-cyan-500/50 transition-colors duration-500 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"></div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
