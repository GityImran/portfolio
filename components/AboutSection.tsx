'use client';

import React from 'react';
import { AnimatedText } from './ui/AnimatedText';
import { FadeIn } from './ui/FadeIn';
import { Terminal, Box, BrainCircuit } from 'lucide-react';
import { motion } from 'motion/react';

const aboutText = "I’m Imran, a full-stack developer and blockchain enthusiast dedicated to building impactful, future-ready digital products. My expertise lies at the intersection of modern web technologies, scalable backend architecture, AI-driven experiences, and decentralized systems. I am driven by the challenge of solving complex, real-world problems through clean code, intuitive design, and innovative engineering.";

// Updated array to include both names and official URLs
const skills = [
  { name: 'Problem Solving', url: 'https://en.wikipedia.org/wiki/Problem_solving' },
  { name: 'Java', url: 'https://dev.java/' },
  { name: 'MERN Stack', url: 'https://www.mongodb.com/mern-stack' },
  { name: 'Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn' },
  { name: 'Python', url: 'https://www.python.org/' },
  { name: 'Next.js', url: 'https://nextjs.org/' },
  { name: 'Stellar', url: 'https://stellar.org/' },
  { name: 'Blockchain', url: 'https://ethereum.org/en/web3/' },
  { name: 'React', url: 'https://react.dev/' },
  { name: 'Solidity', url: 'https://soliditylang.org/' },
  { name: 'Rust', url: 'https://www.rust-lang.org/' },
  { name: 'TypeScript', url: 'https://www.typescriptlang.org/' },
  { name: 'Node.js', url: 'https://nodejs.org/' },
  { name: 'MongoDB', url: 'https://www.mongodb.com/' },
  { name: 'Express.js', url: 'https://expressjs.com/' },
  { name: 'Tailwind CSS', url: 'https://tailwindcss.com/' }
];

export function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen w-full flex flex-col items-center justify-center py-32 px-6 md:px-10 bg-[#030303] overflow-hidden isolate">
      
      {/* Decorative Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-20 left-10 text-indigo-500/10 md:text-indigo-500/20 pointer-events-none"
      >
        <Terminal className="w-32 h-32 md:w-48 md:h-48" />
      </motion.div>

      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} 
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut"}}
        className="absolute bottom-20 right-10 text-cyan-500/10 md:text-cyan-500/20 pointer-events-none"
      >
        <Box className="w-40 h-40 md:w-56 md:h-56" />
      </motion.div>

      <motion.div 
        animate={{ x: [0, 20, 0], rotate: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut"}}
        className="absolute top-1/2 left-4 md:left-20 text-purple-500/10 md:text-purple-500/20 pointer-events-none"
      >
        <BrainCircuit className="w-24 h-24 md:w-32 md:h-32" />
      </motion.div>

      <div className="max-w-5xl w-full z-10 flex flex-col items-center text-center">
        <FadeIn>
          <h2 className="hero-heading font-black uppercase text-5xl md:text-7xl lg:text-8xl mb-12">About Me</h2>
        </FadeIn>
        
        <div className="w-full text-left md:text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-indigo-100/70 leading-tight md:leading-snug max-w-4xl lowercase overflow-hidden">
          <AnimatedText text={aboutText} />
        </div>

        <div className="mt-24 w-screen relative -left-6 md:-left-10 lg:left-0 lg:w-full overflow-hidden flex py-24 items-center min-h-[300px]">
          <div className="absolute left-0 top-0 w-16 md:w-32 h-full bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 w-16 md:w-32 h-full bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none" />
          
          <motion.div
             animate={{ x: ["0%", "-50%"] }}
             transition={{ repeat: Infinity, ease: "linear", duration: 50, repeatType: "loop"}}
             className="flex gap-4 sm:gap-8 flex-nowrap w-max px-4 items-center"
          >
             {[...skills, ...skills, ...skills, ...skills].map((skill, index) => (
               <motion.a 
                 key={index} 
                 href={skill.url}
                 target="_blank"
                 rel="noopener noreferrer"
                 animate={{ y: [-60, 60, -60] }}
                 transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: index * 0.375 }}
                 className="px-8 py-4 rounded-full border border-indigo-500/20 bg-indigo-500/5 backdrop-blur-md text-base md:text-lg lg:text-xl font-medium text-indigo-200/80 hover:bg-indigo-500/10 hover:border-indigo-400/50 hover:text-indigo-100 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-colors duration-300 cursor-pointer whitespace-nowrap shrink-0 block"
               >
                 {skill.name}
               </motion.a>
             ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}