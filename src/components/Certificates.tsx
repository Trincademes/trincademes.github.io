import React from 'react';
import { Award, Download, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Certificates: React.FC = () => {
  const { certificates } = portfolioData;

  return (
    <section
      id="certificates"
      className="py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="flex flex-col items-start text-left mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
          <Award className="w-3.5 h-3.5" />
          <span>Qualificações</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Certificações &amp; Cursos Oficiais
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {certificates.map((cert, idx) => (
          <div
            key={idx}
            className="subtle-card subtle-card-hover rounded-2xl p-5 text-left flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-900 border border-white/[0.06] text-zinc-400">
                  {cert.badge}
                </span>
                <span className="text-[11px] font-mono text-zinc-500">{cert.date}</span>
              </div>
              <h3 className="font-semibold text-base text-zinc-100 mb-1 leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs font-mono text-zinc-400 mb-3">{cert.issuer}</p>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                {cert.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.06]">
              {cert.type === 'pdf' && cert.fileUrl ? (
                <a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-xl text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/[0.08] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Acessar Certificado (PDF)</span>
                </a>
              ) : (
                <a
                  href={cert.externalUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-xl text-xs font-medium bg-white text-zinc-950 hover:bg-zinc-200 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Verificar Credencial</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
