import React, { useState } from 'react';
import { Layers, Play, Terminal, Github, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ProjectsProps {
  onOpenVideo: (src: string, title: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onOpenVideo }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const { projects } = portfolioData;

  const filters = [
    { id: 'all', label: 'Todos os Projetos' },
    { id: 'ai', label: 'IA Generativa & Groq' },
    { id: 'backend', label: 'Backend & APIs' },
    { id: 'cloud', label: 'DevOps & Cloud' },
    { id: 'fullstack', label: 'Full Stack' },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.filter === activeFilter);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 text-left gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Engenharia &amp; Soluções</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Projetos Selecionados
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-zinc-900/80 p-1 rounded-xl border border-white/[0.06]">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeFilter === f.id
                  ? 'bg-zinc-800 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="subtle-card subtle-card-hover rounded-2xl overflow-hidden flex flex-col justify-between group text-left"
          >
            {project.mediaType === 'video' && project.mediaSrc ? (
              <div className="relative aspect-[16/9] w-full bg-zinc-950 overflow-hidden border-b border-white/[0.06]">
                <video
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-102 transition-all duration-500"
                >
                  <source src={project.mediaSrc} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-zinc-900/90 text-zinc-300 border border-white/[0.08] backdrop-blur-md">
                    {project.badge}
                  </span>
                  <button
                    onClick={() => onOpenVideo(project.mediaSrc!, project.title)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-zinc-950 text-xs font-semibold hover:bg-white transition-all shadow-md"
                  >
                    <Play className="w-3 h-3 fill-zinc-950" />
                    <span>Ver Vídeo</span>
                  </button>
                </div>
              </div>
            ) : project.mediaType === 'image' && project.mediaSrc ? (
              <div className="relative aspect-[16/9] w-full bg-zinc-950 overflow-hidden border-b border-white/[0.06]">
                <img
                  src={project.mediaSrc}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-zinc-900/90 text-zinc-300 border border-white/[0.08] backdrop-blur-md">
                    {project.badge}
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-5 pb-0">
                <div className="p-4 rounded-xl bg-zinc-950 border border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-zinc-400" />
                    <span className="text-xs font-mono text-zinc-300">
                      {project.filter === 'cloud'
                        ? 'aws.infrastructure.tf'
                        : 'swagger.openapi.json'}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {project.badge}
                  </span>
                </div>
              </div>
            )}

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-lg font-bold text-white group-hover:text-zinc-100 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {project.category}
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-400 mb-3">{project.subtitle}</p>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 border border-white/[0.06] text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Repositório</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-zinc-300 transition-colors"
                  >
                    <span>Aplicação Online</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.mediaType === 'video' && project.mediaSrc && (
                  <button
                    onClick={() => onOpenVideo(project.mediaSrc!, project.title)}
                    className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    <Play className="w-3 h-3" />
                    <span>Demo IA</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
