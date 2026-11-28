import React, { useState } from 'react';
import { Mail, MessageCircle, ArrowUpRight, Copy, Check, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export const Contact: React.FC = () => {
  const { personal } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const primaryEmail =
      personal.contacts.emails[0]?.address || 'pedrovieiracavalciuk@gmail.com';
    const subject = encodeURIComponent(
      formData.subject || `Contato Profissional de ${formData.name}`
    );
    const body = encodeURIComponent(
      `Nome: ${formData.name}\nE-mail: ${formData.email}\n\nMensagem:\n${formData.message}`
    );
    window.location.href = `mailto:${primaryEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <div className="flex flex-col items-start text-left mb-12">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
          <Mail className="w-3.5 h-3.5" />
          <span>Contato Profissional</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Vamos Conversar?
        </h2>
        <p className="text-sm text-zinc-400 mt-2 max-w-xl">
          Aberto a oportunidades em Desenvolvimento de Software, projetos de Backend e
          soluções de engenharia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
        <div className="md:col-span-5 flex flex-col gap-4">
          <a
            href={personal.contacts.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="subtle-card subtle-card-hover rounded-2xl p-5 flex items-center justify-between group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/[0.08] flex items-center justify-center text-zinc-200">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                  Resposta Rápida
                </span>
                <span className="text-sm font-semibold text-white">WhatsApp</span>
                <p className="text-xs font-mono text-zinc-400 mt-0.5">
                  {personal.contacts.whatsapp.display}
                </p>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
          </a>

          <div className="subtle-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <Mail className="w-4 h-4 text-zinc-500" />
              <span>E-mails para Contato</span>
            </div>
            {personal.contacts.emails.map((emailObj) => (
              <div
                key={emailObj.address}
                onClick={() => handleCopyEmail(emailObj.address)}
                className="p-3 rounded-xl bg-zinc-900/70 border border-white/[0.06] hover:border-zinc-700 flex items-center justify-between cursor-pointer group transition-colors"
              >
                <div className="overflow-hidden">
                  <p className="text-xs font-mono text-zinc-200 truncate">
                    {emailObj.address}
                  </p>
                  {emailObj.isPrimary && (
                    <span className="text-[10px] font-mono text-zinc-500">Principal</span>
                  )}
                </div>
                <div className="text-zinc-500 group-hover:text-zinc-200 transition-colors shrink-0 ml-2">
                  {copiedEmail === emailObj.address ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="subtle-card rounded-2xl p-6 sm:p-7 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                  Seu Nome
                </label>
                <input
                  type="text"
                  required
                  placeholder="Carlos Silva"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                  Seu E-mail
                </label>
                <input
                  type="email"
                  required
                  placeholder="carlos@empresa.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                Assunto
              </label>
              <input
                type="text"
                required
                placeholder="Oportunidade em Backend / Projeto de Software"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5">
                Mensagem
              </label>
              <textarea
                rows={4}
                required
                placeholder="Escreva sua mensagem aqui..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900/90 border border-white/[0.08] text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitted ? 'Abrindo Cliente de E-mail...' : 'Enviar Mensagem'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
