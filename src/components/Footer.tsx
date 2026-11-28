import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
        <div className="flex items-center gap-2">
          <span className="text-zinc-300 font-semibold font-sans">
            Pedro Vieira Cavalciuk
          </span>
          <span>•</span>
          <span>Sorocaba, SP</span>
        </div>

        <p>Desenvolvido com React, TypeScript &amp; Tailwind CSS.</p>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
        >
          <span>Topo</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
