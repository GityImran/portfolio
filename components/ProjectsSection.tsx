'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

const projects = [
  {
    num: '01',
    category: 'DeFi + Blockchain',
    title: 'CredX',
    desc: 'A decentralized marketplace focused on Real World Asset (RWA) tokenization, specifically designed for invoice financing and smart contract-based transaction workflows.',
    tech: ['Solidity', 'Hardhat', 'Smart Contracts', 'Web3'],
    img: '/CredX.png',
    link: 'https://cred-x-orcin.vercel.app/',
    color: '#0a0a0a',
    glowColor: 'rgba(168,85,247,0.15)' 
  },
  {
    num: '02',
    category: 'Full-Stack Web',
    title: 'Dakshh - Tech Fest',
    desc: 'A comprehensive frontend and backend web platform developed for coordinating events, registrations, and schedules for the collegiate tech fest.',
    tech: ['Next.js', 'React', 'TypeScript'],
    img: '/Dakshh.png',
    link: 'https://www.dakshh-hitk.com/',
    color: '#0a0a0a',
    glowColor: 'rgba(34,211,238,0.15)' 
  },
  {
    num: '03',
    category: 'Web + Automation',
    title: 'HITK TimeTable',
    desc: 'A utility platform that automates the extraction of schedule data from university PDFs to intelligently organize and sort exam timetables by department.',
    tech: ['Data Extraction', 'Web Development', 'PDF Parsing'],
    img: '/timetable.png',
    link: 'https://github.com/GityImran/HITK-Timetable',
    color: '#0a0a0a',
    glowColor: 'rgba(16,185,129,0.15)' 
  },
  {
    num: '04',
    category: 'Machine Learning + AgTech',
    title: 'AgriGo',
    desc: 'An award-winning ML-based climate-aware crop yield predictor designed for smart agriculture, securing 1st prize at the Jadavpur University hackathon.',
    tech: ['Machine Learning', 'Python', 'Predictive Modeling','Next.js'],
    img: '/Agrigo.png',
    link: 'https://github.com/Hackforge-2026/The-imposters',
    color: '#0a0a0a',
    glowColor: 'rgba(34,197,94,0.15)' 
  },
  {
    num: '05',
    category: 'Full-Stack + AI',
    title: 'CampusMart',
    desc: 'A circular economy marketplace for college students featuring AI-powered condition verification, live auctions, and real-time sustainability tracking. Won 3rd place at Innovatrix.',
    tech: ['Next.js', 'AI APIs', 'WebSockets', 'Full-Stack'],
    img: '/CampusMart.png',
    link: 'https://innovatrix-sigma.vercel.app/',
    color: '#0a0a0a',
    glowColor: 'rgba(236,72,153,0.15)' 
  },
  {
    num: '06', 
    category: 'E-Governance',
    title: 'AQAP Platform',
    desc: 'A web-based E-Governance solution designed to streamline and standardize academic accreditation processes for educational institutions.',
    tech: ['Web Development', 'E-Governance', 'Full-Stack'],
    img: '/HH.png',
    link: 'https://github.com/GityImran/e-gov',
    color: '#0a0a0a',
    glowColor: 'rgba(245,158,11,0.15)' 
  },
  {
    num: '07', 
    category: 'Web3 + Real-Time dApp',
    title: 'Stellar LiveHub',
    desc: 'A real-time decentralized application built on the Stellar network using Soroban smart contracts. Features continuous state synchronization, live auctions, polling, and gamified leaderboards.',
    tech: ['Stellar Soroban', 'Rust', 'Next.js'],
    img: '/stellar.png',
    link: 'https://stellar-lvl-2.vercel.app/',
    color: '#0a0a0a',
    glowColor: 'rgba(255,255,255,0.15)' 
  }
];

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const totalProjects = projects.length;

  return (
    <section id="projects" ref={containerRef} className="w-full min-h-screen bg-[#030303] text-white py-32 px-6 md:px-10 relative overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="hero-heading font-black uppercase text-6xl md:text-8xl mb-20 md:mb-32">
            Projects
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-10 md:gap-24">
          {projects.map((project, i) => {
            const targetScale = 1 - ((totalProjects - i - 1) * 0.04);
            const startScrollRange = i / totalProjects; 

            return (
              <ProjectCard 
                key={`${project.title}-${i}`} 
                i={i} 
                project={project} 
                progress={scrollYProgress} 
                range={[startScrollRange, 1]} 
                targetScale={targetScale} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, i, progress, range, targetScale }: any) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]); // Slightly reduced zoom for contained images
  const scale = useTransform(progress, range, [1, targetScale]);

  const direction = i % 3; 
  
  const initialX = direction === 0 ? '-30vw' : direction === 1 ? '30vw' : '0vw';
  const initialY = direction === 2 ? '20vh' : '0vh';

  const x = useTransform(scrollYProgress, [0, 1], [initialX, '0vw']);
  const y = useTransform(scrollYProgress, [0, 1], [initialY, '0vh']);
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [0, 1, 1]);

  return (
    <div ref={containerRef} className="h-screen md:h-[80vh] flex items-center justify-center sticky top-10 md:top-20">
      <motion.div 
        style={{ 
          scale, 
          x, 
          y, 
          opacity,
          backgroundColor: '#0a0a0a', 
          top: `calc(-5vh + ${i * 25}px)`,
          boxShadow: `0 0 50px ${project.glowColor}`
        }}
        className="relative w-full h-[90%] md:h-full rounded-3xl md:rounded-[2.5rem] p-6 md:p-12 overflow-hidden flex flex-col md:flex-row gap-8 md:gap-12 border border-white/5 transform-gpu"
      >
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{ background: `radial-gradient(circle at 50% 0%, ${project.glowColor.replace('0.15', '0.4')}, transparent 70%)` }} 
        />

        <div className="flex flex-col flex-1 z-10 justify-between h-full relative">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-5xl md:text-7xl font-black text-white/10">{project.num}</span>
              <span className="px-3 py-1 rounded-full border border-white/10 text-xs md:text-sm font-medium uppercase tracking-wider bg-white/5 backdrop-blur-md text-gray-300">
                {project.category}
              </span>
            </div>
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-6 mt-4">
              {project.title}
            </h3>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-xl mb-8">
              {project.desc}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t: string) => (
                <span key={t} className="px-3 py-2 rounded-lg bg-white/5 backdrop-blur-md text-sm text-gray-300 border border-white/5">
                  {t}
                </span>
              ))}
            </div>
          </div>
          
          <div className="mt-auto">
            {/* Switched button to an anchor tag for functional routing */}
            <a 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 group px-6 py-3 rounded-full border border-white/20 bg-white/5 text-white font-medium uppercase tracking-wider text-sm hover:bg-white hover:text-black hover:border-white transition-all duration-300 backdrop-blur-md w-fit"
            >
              Live Project <ExternalLink className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </a>
          </div>
        </div>

        {/* Added a subtle background and changed object-cover to object-contain */}
        <div className="flex-2 relative h-64 md:h-full rounded-2xl overflow-hidden w-full order-first md:order-last">
          <motion.div style={{ scale: imageScale }} className="w-full h-full relative p-4">
            <Image 
              src={project.img} 
              alt={project.title} 
              fill 
              className="object-contain p-2 md:p-6 mix-blend-lighten grayscale-[0.2] hover:grayscale-0 transition-all duration-700" 
              referrerPolicy="no-referrer"
            />
            {/* Premium Gradient Blending to merge image with card background */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent md:bg-gradient-to-l md:from-[#0a0a0a] md:via-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/40 via-transparent to-transparent md:bg-gradient-to-r md:from-[#0a0a0a]/40 md:via-transparent pointer-events-none" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}