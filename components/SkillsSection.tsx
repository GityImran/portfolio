'use client';

import React from 'react';
import { FadeIn } from './ui/FadeIn';

const services = [
  {
    num: '01',
    title: 'Full-Stack Engineering',
    desc: 'Building highly performant, scalable, and responsive web applications from the ground up utilizing Next.js, React, TypeScript, and Tailwind CSS.'
  },
  {
    num: '02',
    title: 'Web3 & Blockchain Architecture',
    desc: 'Architecting smart contracts and decentralized applications (dApps) using Solidity, Rust and Hardhat, with a focus on RWA tokenization, secure marketplaces, and DeFi solutions.'
  },
  {
    num: '03',
    title: 'Applied AI & Machine Learning',
    desc: 'Developing intelligent, data-driven systems, including Retrieval-Augmented Generation (RAG) chatbots, predictive modeling, and local LLM integrations.'
  },
  {
    num: '04',
    title: 'Frontend & UI/UX Development',
    desc: 'Designing intuitive, engaging, and accessible user interfaces. Bridging the gap between aesthetic design and highly interactive, functional web experiences.'
  },
  {
    num: '05',
    title: 'IoT & Security Analysis',
    desc: 'Exploring the intersection of connected devices and cybersecurity, with a focus on analyzing and mitigating adversarial machine learning attacks on IoT ecosystems.'
  },
  {
    num: '06',
    title: 'Technical Leadership & Event Management',
    desc: 'Leading hackathon teams, coordinating cross-functional development for collegiate tech fests, and organizing large-scale community and gaming events.'
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="w-full min-h-screen flex items-center bg-[#0A0A0A] text-white py-32 px-6 md:px-10 rounded-t-[3rem] md:rounded-t-[4rem] relative z-20 border-t border-white/5 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-16 md:gap-24">
        
        <div className="md:w-1/3 relative">
          <div className="sticky top-32">
            <FadeIn>
              <h2 className="hero-heading text-6xl md:text-8xl font-black uppercase tracking-tighter">
                Skills
              </h2>
            </FadeIn>
          </div>
        </div>

        <div className="md:w-2/3 flex flex-col gap-12 md:gap-20">
          {services.map((service, index) => (
            <FadeIn key={service.num} delay={0.1} y={50} className="flex flex-col group cursor-default">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-2xl md:text-4xl font-bold text-indigo-500/50 group-hover:text-indigo-400 transition-colors drop-shadow-[0_0_10px_rgba(99,102,241,0)] group-hover:drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]">{service.num} —</span>
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight">{service.title}</h3>
              </div>
              <p className="text-lg md:text-xl font-light text-indigo-100/60 max-w-2xl pl-0 sm:pl-12 md:pl-16">
                {service.desc}
              </p>
              <div className="w-full h-[1px] bg-white/5 mt-12 md:mt-20 group-hover:bg-indigo-500/30 transition-colors" />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
