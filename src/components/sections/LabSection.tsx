"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Structural Insight of Human GMP Synthetase Enzyme",
    category: "Bioinformatics",
    description: "New structural insight and identification of unique water molecules in human GRK2 protein with bound and unbound GβGγ subunit.",
    tags: ["NAMD", "VMD", "Molecular Dynamics"],
  },
  {
    id: 2,
    title: "Inhibitors of hGRK2 Protein",
    category: "AI/ML",
    description: "Computational drug discovery study investigating inhibitors for cardiovascular disease.",
    tags: ["AutoDock", "PyRx", "Drug Design"],
  },
  {
    id: 3,
    title: "Proteomic Data Analysis Pipeline",
    category: "Genomics",
    description: "Analyzed large-scale proteomic data and signals using high-performance computing to accelerate protein structure analysis.",
    tags: ["Python", "HPC", "Machine Learning"],
  },
  {
    id: 4,
    title: "Water Source Detection",
    category: "Software",
    description: "Detected water resources from satellite images applying line detection, grey scale conversion, and thresholding.",
    tags: ["Matlab", "Image Processing"],
  }
];

const categories = ["All", "AI/ML", "Bioinformatics", "Genomics", "Software"];

export default function LabSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter((project) => 
    activeCategory === "All" || project.category === activeCategory
  );

  return (
    <section id="lab" className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold font-mono text-glow mb-8">The Lab</h2>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat 
                  ? "bg-[#00ccff] text-black" 
                  : "bg-[#111] text-gray-400 border border-[#222] hover:border-[#00ff88]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="glass-panel p-6 flex flex-col group hover:border-[#00ccff] transition-colors"
              >
                <div className="text-xs font-mono text-[#00ff88] mb-2">{project.category}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#00ccff] transition-colors">{project.title}</h3>
                <p className="text-sm text-gray-400 mb-6 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 bg-black/50 border border-[#222] rounded text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
