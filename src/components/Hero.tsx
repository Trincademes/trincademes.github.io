import React from 'react';
import { MapPin, Briefcase, ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Hero: React.FC = () => {
  const { personal, stats } = portfolioData;

  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 max-w-5xl mx-auto px-4 sm:px-6">
      <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-white/[0.08] text-xs font-mono mb-8">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-zinc-200 font-medium">{personal.status}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 flex flex-col items-start text-left">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15] mb-4">
            Pedro Vieira Cavalciuk
          </h1>
          <p className="text-base sm:text-lg font-mono text-zinc-400 mb-6">
            Backend • Dados &amp; Power BI • IA e Automação com LLMs
          </p>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl mb-8">
            {personal.summary}
          </p>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-zinc-400 font-mono mb-8">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-zinc-500" />
              {personal.location}
            </span>
            <span className="text-zinc-700">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-zinc-500" />
              {personal.availability}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors"
            >
              <span>Ver Projetos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={personal.resumeUrl}
              download="Curriculo_Pedro_Vieira_Cavalciuk.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/[0.08] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-zinc-400" />
              <span>Baixar Currículo Atualizado (PDF)</span>
            </a>
            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={personal.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-white/[0.08] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-white/[0.08] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 w-full">
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/60 p-5 backdrop-blur-md text-left font-mono text-xs shadow-xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.06] text-zinc-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              </div>
              <span className="text-[10px] text-zinc-500">perfil.config.json</span>
            </div>
            <div className="space-y-1.5 text-zinc-300">
              <p>
                <span className="text-zinc-500">"objetivo":</span>{' '}
                <span className="text-emerald-400">"Júnior • Backend, Dados &amp; IA"</span>,
              </p>
              <p>
                <span className="text-zinc-500">"foco":</span>{' '}
                <span className="text-zinc-200">"APIs REST, SQL &amp; Automação"</span>,
              </p>
              <p>
                <span className="text-zinc-500">"linguagens":</span>{' '}
                <span className="text-zinc-400">["Python", "SQL", "Java", "JS"]</span>,
              </p>
              <p>
                <span className="text-zinc-500">"dados_bi":</span>{' '}
                <span className="text-zinc-400">["Power BI", "Pandas", "Power Apps"]</span>,
              </p>
              <p>
                <span className="text-zinc-500">"backend_ia":</span>{' '}
                <span className="text-zinc-400">["FastAPI", "Flask", "Groq API"]</span>,
              </p>
              <p>
                <span className="text-zinc-500">"formacao":</span>{' '}
                <span className="text-zinc-400">"ADS Concluído • SENAI (2026)"</span>,
              </p>
              <p>
                <span className="text-zinc-500">"local":</span>{' '}
                <span className="text-zinc-400">"Sorocaba, SP"</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 pt-8 border-t border-white/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="text-left">
            <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {stat.value}
            </span>
            <p className="text-xs text-zinc-500 font-mono mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
