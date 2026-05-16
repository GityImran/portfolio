'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { Magnet } from './ui/Magnet';
import { ContactButton } from './ui/ContactButton';
import { Code2, Cpu, Database, Blocks, Linkedin, LinkedinIcon } from 'lucide-react';
import Image from 'next/image';

const floatingPills = [
  // Original items
  { label: 'Java', x: '10%', y: '20%', delay: 0 },
  { label: 'MERN Stack', x: '80%', y: '15%', delay: 0.2 },
  { label: 'Next.js', x: '-5%', y: '40%', delay: 0.4 },
  { label: 'React', x: '75%', y: '50%', delay: 0.1 },
  { label: 'Blockchain', x: '15%', y: '70%', delay: 0.6 },
  { label: 'Stellar', x: '85%', y: '80%', delay: 0.3 },
  { label: 'Solidity', x: '60%', y: '10%', delay: 0.5 },
  { label: 'Rust', x: '5%', y: '85%', delay: 0.7 },
  { label: 'Python', x: '40%', y: '90%', delay: 0.2 },
  { label: 'Problem Solving', x: '25%', y: '10%', delay: 0.8 },
  
  // First batch of additions
  { label: 'TypeScript', x: '35%', y: '35%', delay: 0.3 },
  { label: 'Node.js', x: '55%', y: '65%', delay: 0.5 },
  { label: 'Tailwind CSS', x: '20%', y: '50%', delay: 0.9 },
  { label: 'GraphQL', x: '65%', y: '30%', delay: 0.4 },
  { label: 'MongoDB', x: '90%', y: '35%', delay: 0.7 },
  { label: 'PostgreSQL', x: '12%', y: '95%', delay: 0.1 },
  { label: 'Vue.js', x: '45%', y: '15%', delay: 0.6 },
  { label: 'Docker', x: '70%', y: '95%', delay: 0.8 },
  { label: 'AWS', x: '50%', y: '45%', delay: 0.2 },
  { label: 'Redux', x: '8%', y: '55%', delay: 0.5 },
  { label: 'Figma', x: '88%', y: '60%', delay: 0.9 },
  { label: 'WebSockets', x: '30%', y: '80%', delay: 0.3 },
  { label: 'Express.js', x: '55%', y: '85%', delay: 0.7 },
  { label: 'Firebase', x: '75%', y: '25%', delay: 0.1 },

  // Newest batch of additions
  { label: 'Svelte', x: '2%', y: '30%', delay: 0.8 },
  { label: 'Angular', x: '82%', y: '45%', delay: 0.2 },
  { label: 'Git', x: '42%', y: '5%', delay: 0.4 },
  { label: 'Redis', x: '62%', y: '75%', delay: 0.6 },
  { label: 'Prisma', x: '38%', y: '60%', delay: 0.1 },
  { label: 'Vite', x: '18%', y: '90%', delay: 0.5 },
  { label: 'Supabase', x: '92%', y: '10%', delay: 0.9 },
  { label: 'Kubernetes', x: '48%', y: '25%', delay: 0.3 },
  { label: 'Jest', x: '22%', y: '70%', delay: 0.7 },
  { label: 'Vercel', x: '78%', y: '90%', delay: 0.2 },
  { label: 'REST API', x: '30%', y: '22%', delay: 0.6 },
  { label: 'CI/CD', x: '68%', y: '48%', delay: 0.9 }
];
export function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center pt-32 pb-20 px-6 md:px-10 overflow-hidden isolate" id="hero">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#030303] to-[#030303]" />
      
      {/* Floating Badges */}
      {floatingPills.map((pill, index) => (
        <RepellingPill key={pill.label} pill={pill} index={index} />
      ))}

      {/* Main Content Area */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full relative z-10 gap-10 mt-10">
        <div className="flex-1 w-full flex flex-col items-start max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 50, skewX: -5 }}
            animate={{ opacity: 1, y: 0, skewX: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hero-heading font-black uppercase tracking-tight leading-none text-[2.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] w-full"
          >
            Hi, i’m Imran
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-indigo-100/70 uppercase font-light tracking-wide text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mt-4 md:mt-0"
          >
            A full-stack developer building highly functional web apps fueled by good code and arguably too much screen time.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-8"
          >
            <Magnet>
              <ContactButton>
                <a href= "https://www.linkedin.com/in/imran-nazir-6a720923b/" target="_blank" className="inline-flex items-center gap-2">HIT ME UP <LinkedinIcon  className="w-5 h-4.5" /></a></ContactButton>
            </Magnet>
          </motion.div>
        </div>

        {/* Hero Visual Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="hidden md:flex flex-col items-center justify-center relative w-[300px] h-[300px] lg:w-[400px] lg:h-[400px]"
        >
           <Magnet padding={150}>
             <div className="relative w-full h-full flex items-center justify-center">
                {/* Glowing Orbs */}
                <div className="absolute inset-0 bg-indigo-500/20 blur-[100px] rounded-full" />
                <div className="absolute inset-4 bg-cyan-500/20 blur-[80px] rounded-full" />
                
                {/* Abstract Tech Representation instead of 3D image */}
                <div className="relative z-10 w-48 h-48 lg:w-64 lg:h-64 rounded-full border border-white/5 flex items-center justify-center bg-[#050505]/60 backdrop-blur-2xl group hover:border-white/20 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] transition-all duration-500">
                    <motion.div
                       animate={{ rotate: 360 }}
                       transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                       className="absolute inset-0 rounded-full border border-dashed border-indigo-500/30"
                    />
                    <motion.div
                       animate={{ rotate: -360 }}
                       transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
                       className="absolute inset-4 rounded-full border border-dotted border-cyan-500/30"
                    />
                    <div className="flex flex-wrap items-center justify-center gap-4 w-1/2 h-1/2">
                       <Code2 className="w-8 h-8 text-indigo-400 group-hover:text-indigo-300 transition-colors drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                       <Blocks className="w-8 h-8 text-cyan-400 group-hover:text-cyan-300 transition-colors drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                       <Cpu className="w-8 h-8 text-purple-400 group-hover:text-purple-300 transition-colors drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                       <Database className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
                    </div>
                </div>
             </div>
           </Magnet>
        </motion.div>
      </div>
    </section>
  );
}

function RepellingPill({ pill, index }: { pill: any, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      
      const { clientX, clientY } = e;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      
      // Calculate center of the pill
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;
      const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);
      
      const maxDistance = 250; // Distance to trigger repulsion
      
      if (distance < maxDistance && distance > 0) {
        const strength = Math.pow((maxDistance - distance) / maxDistance, 1.5);
        // Push in opposite direction of mouse
        const pushX = -(distanceX / distance) * strength * 80;
        const pushY = -(distanceY / distance) * strength * 80;
        
        x.set(pushX);
        y.set(pushY);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 + pill.delay, duration: 1 }}
      className="absolute"
      style={{ left: pill.x, top: pill.y, x: springX, y: springY }}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4 + (index % 3) * 0.5, ease: "easeInOut" }}
        className="px-4 py-2 rounded-full border border-indigo-500/20 bg-[#0A0A0A]/80 backdrop-blur-md text-xs sm:text-sm text-indigo-100/70 shadow-[0_0_15px_rgba(99,102,241,0.1)] pointer-events-none select-none"
      >
        {pill.label}
      </motion.div>
    </motion.div>
  );
}
