import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-border/40 rounded-none px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold font-mono tracking-tight text-glow">The Living Lab.</span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="#lab" className="text-sm font-medium hover:text-dna-green transition-colors">The Lab</Link>
          <Link href="#pulse" className="text-sm font-medium hover:text-dna-blue transition-colors">Daily Pulse</Link>
          <Link href="#experience" className="text-sm font-medium hover:text-dna-green transition-colors">Experience</Link>
          <Link href="#store" className="text-sm font-medium hover:text-dna-blue transition-colors">Guides</Link>
          <Link href="#insights" className="text-sm font-medium hover:text-dna-green transition-colors">Insights</Link>
        </nav>
      </div>
    </header>
  );
}
