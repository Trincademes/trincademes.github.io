import React from 'react';
import { Server, Cloud, Database, Layout, Code2, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Skills: React.FC = () => {
  const { skillCategories } = portfolioData;

  const categoryIcons: Record<string, React.ReactNode> = {
    'Backend & APIs': <Server className="w-4 h-4 text-zinc-300" />,
    'Dados, BI & Automação': <Database className="w-4 h-4 text-zinc-300" />,
    'IA, Cloud & Ferramentas': <Cloud className="w-4 h-4 text-zinc-300" />,
    'Frontend & Linguagens Web': <Layout className="w-4 h-4 text-zinc-300" />,
  };

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="flex flex-col items-start text-left mb-12">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
          <Code2 className="w-3.5 h-3.5" />
          <span>Competências Técnicas</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Tecnologias &amp; Arquitetura
        </h2>
        <p className="text-sm text-zinc-400 mt-2 max-w-xl">
          Tecnologias aplicadas em projetos de backend, análise de dados, automação
          corporativa e integrações com IA.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((group, idx) => (
          <div
            key={idx}
            className="subtle-card subtle-card-hover rounded-2xl p-6 text-left"
          >
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-white/[0.06]">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/[0.08] flex items-center justify-center">
                {categoryIcons[group.category] || (
                  <Code2 className="w-4 h-4 text-zinc-300" />
                )}
              </div>
              <h3 className="font-semibold text-base text-zinc-100">{group.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-zinc-900/90 border border-white/[0.06] text-zinc-300 hover:border-zinc-500 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-3 h-3 text-zinc-500" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
