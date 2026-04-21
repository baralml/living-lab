"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-16 px-6 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00ff88]/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00ccff]/10 rounded-full blur-[100px] -z-10" />

      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block glass-panel px-4 py-2 mb-6 text-sm font-mono text-[#00ccff]">
            AI & ML Engineer | Bioinformatics Specialist | Clinical Tech Innovator
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Hi, I'm Sabarno Baral.
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-xl">
            Transforming healthcare through <span className="text-[#f8fafc] font-medium">AI-driven predictive analytics</span>, <span className="text-[#f8fafc] font-medium">computational biology</span>, and full-stack software. I build high-performance solutions that optimize clinical workflows and accelerate research.
          </p>

          <div className="flex gap-4">
            <Link href="#lab" className="px-6 py-3 rounded-full bg-[#f8fafc] text-black font-semibold hover:bg-gray-200 transition-colors inline-block text-center">
              Explore The Lab
            </Link>
            <Link href="#insights" className="px-6 py-3 rounded-full border border-[#222] hover:border-[#00ff88] transition-colors text-white inline-block text-center">
              View Insights
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[500px] rounded-2xl glass-panel overflow-hidden flex items-center justify-center bg-gradient-to-br from-gray-900 to-black"
        >
          <div className="text-center">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-tr from-[#00ff88] to-[#00ccff] opacity-40 blur-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <img src="https://avatars.githubusercontent.com/baralml" alt="Sabarno Baral" className="w-64 h-64 rounded-full object-cover relative z-10 border-2 border-[#222] shadow-2xl" />
          </div>
        </motion.div>
      </div>

      {/* Dynamic Ticker */}
      <div className="mt-24 border-y border-[#222] py-4 overflow-hidden relative glass-panel rounded-none">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex whitespace-nowrap gap-12 font-mono text-sm text-[#00ff88]"
        >
          <span>AI/ML in Healthcare</span>
          <span>•</span>
          <span>Predictive Analytics</span>
          <span>•</span>
          <span>Structural Bioinformatics</span>
          <span>•</span>
          <span>Next-Generation Sequencing</span>
          <span>•</span>
          <span>High-Performance Computing</span>
          <span>•</span>
          <span>Full-Stack Web Development</span>
          <span>•</span>
          <span>AI/ML in Healthcare</span>
          <span>•</span>
          <span>Predictive Analytics</span>
          <span>•</span>
          <span>Structural Bioinformatics</span>
          <span>•</span>
          <span>Next-Generation Sequencing</span>
          <span>•</span>
          <span>High-Performance Computing</span>
          <span>•</span>
          <span>Full-Stack Web Development</span>
        </motion.div>
      </div>
    </section>
  );
}
