import React from 'react';
import { Briefcase, GraduationCap, Globe, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const About: React.FC = () => {
  const { experience, education, languages } = portfolioData;

  return (
    <section
      id="about"
      className="py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div id="experience" className="mb-20">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Trajetória Profissional</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-8">
          Experiência no Mercado
        </h2>
        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className="subtle-card subtle-card-hover rounded-2xl p-6 sm:p-7 text-left"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-lg font-semibold text-white">
                    {exp.role}{' '}
                    <span className="text-zinc-500 font-normal">@</span> {exp.company}
                  </h3>
                  {exp.status === 'Em atividade' && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Atual
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
              </div>

              <ul className="space-y-2 mt-4 text-sm text-zinc-300 leading-relaxed">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/[0.06]">
                {exp.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-900 border border-white/[0.06] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-8 text-left">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Formação Acadêmica</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-6">
            Educação &amp; Base Técnica
          </h2>
          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-zinc-900/40 border border-white/[0.06] flex flex-col justify-between"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                  <h4 className="text-base font-semibold text-zinc-100">{edu.degree}</h4>
                  <span className="text-xs font-mono text-zinc-500">{edu.period}</span>
                </div>
                <p className="text-xs font-mono text-zinc-400 mb-2">
                  {edu.institution} • <span className="text-zinc-500">{edu.status}</span>
                </p>
                {edu.description && (
                  <p className="text-xs text-zinc-400 leading-relaxed">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 text-left flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
              <Globe className="w-3.5 h-3.5" />
              <span>Idiomas</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-4">Comunicação</h3>
            <div className="space-y-3">
              {languages.map((lang, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-zinc-900/40 border border-white/[0.06] flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-zinc-200">{lang.name}</span>
                  <span className="text-xs font-mono text-zinc-400">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-900/30 border border-white/[0.06]">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
              Disponibilidade
            </h4>
            <p className="text-xs text-zinc-300 leading-relaxed mb-3">
              Habilitado com CNH B. Disponível para atuação em modelo presencial, híbrido ou
              remoto na região de Sorocaba e São Paulo.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Pronto para novos desafios</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
