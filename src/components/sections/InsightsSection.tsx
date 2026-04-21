import Link from "next/link";

export default function InsightsSection() {
  const posts = [
    {
      title: "Deploying Clinical NLP pipelines at Scale",
      category: "Technical/Code",
      date: "2026-04-10",
      readTime: "8 min read"
    },
    {
      title: "The ROI of Automated Bed Allocation in Tertiary Care",
      category: "Healthcare Strategy",
      date: "2026-03-22",
      readTime: "5 min read"
    }
  ];

  return (
    <section id="insights" className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold font-mono text-glow">Insights & Hybrid Blog</h2>
          <Link href="#" className="text-sm font-medium hover:text-[#00ccff] transition-colors border-b border-transparent hover:border-[#00ccff]">View All →</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, i) => (
            <div key={i} className="glass-panel p-6 group cursor-pointer hover:border-[#00ff88] transition-colors">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-mono text-[#00ccff] bg-[#00ccff]/10 px-2 py-1 rounded">{post.category}</span>
                <span className="text-xs text-gray-500">{post.date} • {post.readTime}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#00ff88] transition-colors">{post.title}</h3>
              <p className="text-sm text-gray-400 mb-4">A deep dive into the practical applications and challenges, complete with code snippets and strategic breakdowns.</p>
              <Link href="#" className="text-sm font-semibold text-clinical-white flex items-center gap-2">
                Read Article <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
