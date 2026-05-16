'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 40%']
  });

  const words = text.split(' ');

  return (
    <div ref={containerRef} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + (1 / words.length);
        
        // This is a simplified character animation for performance,
        return (
          <Word key={i} word={word} progress={scrollYProgress} range={[start, end]} />
        );
      })}
    </div>
  );
}

function Word({ word, progress, range }: { word: string, progress: any, range: [number, number] }) {
  const chars = word.split('');
  const amount = range[1] - range[0];
  const step = amount / word.length;
  
  return (
    <span className="relative mr-[1.5vw] md:mr-3 mt-1 md:mt-2">
      {chars.map((char, i) => {
        const start = range[0] + (step * i);
        const end = range[0] + (step * (i + 1));
        return (
          <Char key={i} char={char} progress={progress} range={[start, end]} />
        );
      })}
    </span>
  );
}

function Char({ char, progress, range }: { char: string, progress: any, range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.1, 1]);
  return (
    <motion.span style={{ opacity }} className="relative inline-block">
      {char}
    </motion.span>
  );
}
