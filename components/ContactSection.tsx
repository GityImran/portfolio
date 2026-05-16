'use client';

import React, { useEffect, useRef } from 'react';
import { motion, Variants, useMotionValue, useSpring, useTransform, useInView, animate } from 'motion/react';
import { Github, Linkedin, Mail, FileText, Instagram } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export function ContactSection() {
  // Explicitly typing as Variants fixes the TypeScript easing array error
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.4,
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } 
    }
  };

  // --- 3D Hover Effect Logic ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 300, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    mouseX.set(clientX / width - 0.5);
    mouseY.set(clientY / height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // --- Typewriter Effect Logic ---
  const headingText = "Let’s Code\nSomething\nLegendary";
  const count = useMotionValue(0);
  const roundedCount = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(roundedCount, (latest) => headingText.slice(0, latest));
  
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(headingRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      // Start typing animation when the heading scrolls into view
      const controls = animate(count, headingText.length, {
        type: "tween",
        duration: 2.5, // Total typing time
        ease: "linear",
      });
      return controls.stop;
    }
  }, [count, isInView, headingText.length]);

  return (
    <section id="contact" className="w-full bg-[#030303] text-white py-32 px-6 md:px-10 relative overflow-hidden isolate flex items-center justify-center min-h-screen">
      
      {/* Background Glow 1 */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1], 
          opacity: [0.4, 0.7, 0.4] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] bg-indigo-500/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" 
        style={{ x: "-50%", y: "-50%" }} 
      />
      
      {/* Background Glow 2 */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1], 
          opacity: [0.3, 0.6, 0.3],
          y: [0, -30, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" 
      />

      <div className="max-w-4xl w-full text-center z-10 flex flex-col items-center">
        <FadeIn>
          {/* 3D Wrapper */}
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="perspective-[1000px] cursor-crosshair mb-8"
          >
            <motion.h2 
              ref={headingRef}
              style={{ transform: "translateZ(50px)" }}
              // whitespace-pre-wrap allows the \n character to render actual line breaks natively
              className="hero-heading font-black uppercase text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-none pointer-events-none whitespace-pre-wrap"
            >
              {/* Text gradient wrapper */}
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 drop-shadow-2xl">
                <motion.span>{displayText}</motion.span>
              </span>
              
              {/* Blinking Cursor */}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
                className="text-indigo-500 font-light inline-block -translate-y-1 md:-translate-y-2 ml-1 md:ml-2"
              >
                |
              </motion.span>
            </motion.h2>
          </motion.div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <p className="text-indigo-100/60 font-light text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto mb-16 uppercase tracking-wide">
            Open to collaborations, freelance opportunities, hackathons, and innovative projects.
          </p>
        </FadeIn>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-wrap justify-center gap-4 md:gap-6 w-full"
        >
          <motion.a variants={itemVariants} href='https://github.com/GityImran' target="_blank"><SocialButton icon={<Github className="w-5 h-5" />} label="GitHub" /></motion.a>
          <motion.a variants={itemVariants} href='https://www.linkedin.com/in/imran-nazir-6a720923b/' target="_blank"><SocialButton icon={<Linkedin className="w-5 h-5" />} label="LinkedIn" /></motion.a>
          <motion.a variants={itemVariants} href='https://www.instagram.com/imranonweed/' target="_blank"><SocialButton icon={<Instagram className="w-5 h-5" />} label="Instagram" /></motion.a>
          {/* <motion.div variants={itemVariants}><SocialButton icon={<FileText className="w-5 h-5" />} label="Resume" /></motion.div> */}
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1, duration: 1.5 }}
        className="absolute bottom-6 w-full text-center text-xs md:text-sm text-indigo-500/50 uppercase tracking-widest font-mono"
      >
        © {new Date().getFullYear()} Imran. All Rights Reserved.
      </motion.div>
    </section>
  );
}

function SocialButton({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <motion.button
      whileHover={{ y: -5, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      layout
      className="flex items-center gap-3 px-6 md:px-8 py-4 rounded-full border border-white/10 bg-[#111111]/80 backdrop-blur-xl hover:bg-[#1a1a1a] hover:border-indigo-500/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] transition-all duration-300 group"
    >
      <span className="text-gray-400 group-hover:text-indigo-400 transition-colors drop-shadow-[0_0_8px_rgba(99,102,241,0)] group-hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]">{icon}</span>
      <span className="font-medium uppercase tracking-wider text-sm text-gray-400 group-hover:text-white transition-colors">{label}</span>
    </motion.button>
  );
}