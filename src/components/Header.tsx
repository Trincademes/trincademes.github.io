import React, { useState, useEffect } from 'react';
import { Download, MessageCircle, ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Sobre', href: '#about' },
    { label: 'Experiência', href: '#experience' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Competências', href: '#skills' },
    { label: 'Contato', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-blur py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/[0.08] flex items-center justify-center font-mono text-xs font-semibold text-zinc-200 group-hover:border-zinc-500 transition-colors">
              PV
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
                Pedro Vieira
              </span>
              <span className="text-[10px] font-mono text-zinc-500 tracking-wider">
                BACKEND • DADOS • IA
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1 bg-zinc-900/70 p-1 rounded-full border border-white/[0.08] backdrop-blur-md">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 rounded-full transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={portfolioData.personal.resumeUrl}
              download="Curriculo_Pedro_Vieira_Cavalciuk.pdf"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-white/[0.08] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-zinc-400" />
              <span>Currículo</span>
            </a>
            <a
              href={portfolioData.personal.contacts.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-950 bg-white hover:bg-zinc-200 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Conversar</span>
              <ArrowUpRight className="w-3 h-3 -ml-0.5 opacity-60" />
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 rounded-lg bg-zinc-900 border border-white/[0.08] text-zinc-300"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="sm:hidden bg-zinc-950/95 border-b border-white/[0.08] px-4 py-4 backdrop-blur-xl animate-in fade-in">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm text-zinc-300 hover:text-white rounded-lg hover:bg-zinc-900"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 border-t border-zinc-800 flex gap-2">
              <a
                href={portfolioData.personal.resumeUrl}
                download="Curriculo_Pedro_Vieira_Cavalciuk.pdf"
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium bg-zinc-900 text-zinc-200 border border-white/[0.08]"
              >
                <Download className="w-3.5 h-3.5" /> Currículo
              </a>
              <a
                href={portfolioData.personal.contacts.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium bg-white text-zinc-950"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
