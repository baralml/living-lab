export default function ExperienceSection() {
  const companies = [
    {
      name: "Spandan Hospital",
      impact: "Leveraging AI/ML methodologies for predictive analytics in laboratory medicine and optimizing diagnostic workflows.",
      type: "Clinical Ops",
      accent: "bg-[#00ff88]"
    },
    {
      name: "IIIT-H Data I-HUB Foundation",
      impact: "Developing AI/ML-powered solutions for healthcare and proteomics. Analyzing large-scale proteomic data using High-Performance Computing.",
      type: "Research",
      accent: "bg-[#00ccff]"
    },
    {
      name: "MAKAUT Bioinformatics",
      impact: "Performed computational molecular dynamic simulations of biomolecules, molecular docking, and advanced data analysis.",
      type: "Research",
      accent: "bg-[#00ccff]"
    },
    {
      name: "Bengal Institute of Technology",
      impact: "Detected water resources from satellite images applying advanced image processing and Matlab.",
      type: "Software",
      accent: "bg-white"
    },
    {
      name: "OriensInfotech & Techno India",
      impact: "Built Android applications and designed Home Automation systems using Big Data and IoT Sensor Networks.",
      type: "Software",
      accent: "bg-white"
    }
  ];

  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-mono text-glow mb-4">Collaborations & Impact</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Driving innovation across research institutions, hospitals, and tech organizations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company, i) => (
            <div key={i} className="glass-panel p-8 group hover:border-[#00ccff] transition-colors relative overflow-hidden flex flex-col">
              {/* Top Accent Line */}
              <div className={`absolute top-0 left-0 w-full h-1 ${company.accent} opacity-50 group-hover:opacity-100 transition-opacity`} />
              
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono text-gray-400 border border-[#222] px-3 py-1 rounded-full bg-black/50">{company.type}</span>
              </div>
              
              <h3 className="text-xl font-bold text-clinical-white mb-4 group-hover:text-[#00ccff] transition-colors">{company.name}</h3>
              <p className="text-sm text-gray-400 flex-1 leading-relaxed">{company.impact}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
