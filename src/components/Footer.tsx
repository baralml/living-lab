import Link from 'next/link';
import { Coffee, Download } from 'lucide-react';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border py-12 px-6">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-mono text-glow text-lg font-bold mb-4">The Living Lab.</h3>
          <p className="text-sm text-gray-400">Bridging clinical research and hospital administration through high-performance software and AI.</p>
        </div>
        
        <div className="flex flex-col gap-3">
          <h4 className="font-semibold text-clinical-white">Connect</h4>
          <a href="https://github.com/baralml" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-dna-green flex items-center gap-2 transition-colors">
            <GithubIcon /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/sabarno-baral-92961366/" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-dna-blue flex items-center gap-2 transition-colors">
            <LinkedinIcon /> LinkedIn
          </a>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="font-semibold text-clinical-white">Support & Resources</h4>
          <a href="https://buymeacoffee.com/" target="_blank" rel="noreferrer" className="glass-panel flex items-center justify-center gap-2 py-2 px-4 hover:border-[#00ff88] transition-colors group text-sm">
            <Coffee size={16} className="group-hover:text-[#00ff88] transition-colors" /> Buy Me a Coffee
          </a>
          <a href="#" className="glass-panel flex items-center justify-center gap-2 py-2 px-4 hover:border-[#00ccff] transition-colors group text-sm">
            <Download size={16} className="group-hover:text-[#00ccff] transition-colors" /> Download Research Profile
          </a>
        </div>
      </div>
      <div className="mt-12 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Sabarno Baral. All rights reserved.
      </div>
    </footer>
  );
}
