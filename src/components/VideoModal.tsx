import React from 'react';
import { Play, X } from 'lucide-react';

interface VideoModalProps {
  videoSrc: string | null;
  title: string;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ videoSrc, title, onClose }) => {
  if (!videoSrc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-zinc-900 border border-white/[0.1] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <Play className="w-4 h-4 text-zinc-400" />
            <h3 className="text-sm font-semibold text-white">{title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-black">
          <video
            src={videoSrc}
            controls
            autoPlay
            className="w-full max-h-[70vh] aspect-video"
          >
            Seu navegador não suporta a tag de vídeo.
          </video>
        </div>

        <div className="px-5 py-3 bg-zinc-950 border-t border-white/[0.06] flex items-center justify-between">
          <span className="text-xs font-mono text-zinc-500">
            Demonstração de arquitetura e integração com IA
          </span>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
