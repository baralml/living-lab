export default function StoreSection() {
  const products = [
    {
      title: "Molecular Docking: Quick Recap",
      description: "A comprehensive, chapter-wise guide to mastering molecular docking workflows with AutoDock and Vina.",
      price: "$4.99",
      category: "Cheat Sheet"
    },
    {
      title: "NGS Pipeline Automation Guide",
      description: "Step-by-step documentation for building robust Next-Generation Sequencing pipelines.",
      price: "$9.99",
      category: "E-Book"
    },
    {
      title: "Python for Bioinformatics",
      description: "Chapter-wise Python snippets and scripts tailored specifically for biological data analysis.",
      price: "$5.99",
      category: "Code Reference"
    }
  ];

  return (
    <section id="store" className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-mono text-glow mb-4">Premium Guides & Resources</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Accelerate your research with my curated, chapter-wise recap guides and cheat sheets at an affordable price.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <div key={i} className="glass-panel p-6 flex flex-col group hover:border-[#00ff88] transition-colors relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-[#00ff88] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex justify-between items-start mb-6 mt-2">
                <span className="text-xs font-mono text-[#00ff88] border border-[#222] bg-black/50 px-3 py-1 rounded-full">{product.category}</span>
                <span className="text-lg font-bold text-[#f8fafc] bg-[#111] border border-[#222] px-3 py-1 rounded-lg">{product.price}</span>
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-[#f8fafc] group-hover:text-[#00ff88] transition-colors">{product.title}</h3>
              <p className="text-sm text-gray-400 mb-8 flex-1 leading-relaxed">{product.description}</p>
              
              <button className="w-full py-3 rounded-lg bg-[#f8fafc] text-black font-semibold hover:bg-gray-300 transition-colors flex justify-center items-center gap-2 text-sm">
                Get Access
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
