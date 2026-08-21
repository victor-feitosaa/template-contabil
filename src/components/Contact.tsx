import { useState, type FormEvent } from 'react';
import {  ArrowRight } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon.tsx';

const WHATSAPP_URL =
  'https://wa.me/5568999423231?text=Olá! Eu vi seu site de exemplo contábil e gostaria de solicitar um orçamento.';

const segments = [
  'Comércio Varejista',
  'Restaurantes e Alimentação',
  'Tecnologia e Startups',
  'Clínicas e Saúde',
  'Construção Civil',
  'Transportes e Logística',
  'Educação',
  'E-commerce',
  'Outro',
];

const revenues = [
  'MEI (até R$ 81k/ano)',
  'ME (até R$ 360k/ano)',
  'EPP (até R$ 4.8M/ano)',
  'Acima de R$ 4.8M/ano',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    segmento: '',
    faturamento: '',
    mensagem: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Olá! Me chamo ${formData.nome}. Segmento: ${formData.segmento}. Faturamento: ${formData.faturamento}. ${formData.mensagem}`;
    window.open(
      `https://wa.me/5511999999999?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  const inputClass =
    'w-full bg-white/5 border border-zinc-800 rounded-[10px] px-3.5 py-3 text-sm text-zinc-100 outline-none focus:border-blue transition-colors font-sans';
  const selectClass =
    'w-full bg-navy-light border border-zinc-800 rounded-[10px] px-3.5 py-3 text-sm outline-none focus:border-blue transition-colors cursor-pointer font-sans';

  return (
    <section id="contato" className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div>
          <span className="text-xs font-mono text-emerald font-semibold tracking-widest uppercase">
            Contato
          </span>
          <h2 className="text-[clamp(28px,4vw,42px)] font-extrabold tracking-tight mt-3 mb-4">
            Vamos organizar sua{' '}
            <span className="gradient-text">contabilidade?</span>
          </h2>
          <p className="text-[15px] text-zinc-400 leading-relaxed mb-9">
            Solicite um orçamento sem compromisso. Nossa equipe entra em contato em até 24 horas com uma proposta personalizada para o seu negócio.
          </p>

          {/* WhatsApp card */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-whatsapp/10 border border-whatsapp/25 rounded-2xl p-6 flex items-center gap-5 hover:bg-whatsapp/15 hover:border-whatsapp/40 transition-all mb-6 group"
          >
            <div className="text-whatsapp flex-shrink-0">
              <WhatsAppIcon className="w-9 h-9" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-base mb-1">
                Falar com Contador no WhatsApp
              </div>
              <div className="text-[13px] text-zinc-400">
                Resposta em até 24 horas úteis • Orçamento gratuito
              </div>
            </div>
            <div className="text-whatsapp group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </a>

          <div className="flex items-center gap-3 text-zinc-600 text-[13px]">
            <div className="flex-1 h-px bg-zinc-800" />
            ou preencha o formulário
            <div className="flex-1 h-px bg-zinc-800" />
          </div>
        </div>

        {/* Right — Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-950/40 border border-zinc-800 rounded-[20px] p-9 flex flex-col gap-5"
        >
          <div>
            <label className="block text-[13px] font-semibold mb-2 text-zinc-300">
              Nome completo *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: João Silva"
              value={formData.nome}
              onChange={(e) =>
                setFormData({ ...formData, nome: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold mb-2 text-zinc-300">
              WhatsApp *
            </label>
            <input
              type="tel"
              required
              placeholder="(68) 99999-9999"
              value={formData.whatsapp}
              onChange={(e) =>
                setFormData({ ...formData, whatsapp: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold mb-2 text-zinc-300">
              Segmento do negócio *
            </label>
            <select
              required
              value={formData.segmento}
              onChange={(e) =>
                setFormData({ ...formData, segmento: e.target.value })
              }
              className={`${selectClass} ${
                !formData.segmento ? 'text-zinc-600' : 'text-zinc-100'
              }`}
            >
              <option value="">Selecione seu segmento</option>
              {segments.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[13px] font-semibold mb-2 text-zinc-300">
              Faturamento mensal
            </label>
            <select
              value={formData.faturamento}
              onChange={(e) =>
                setFormData({ ...formData, faturamento: e.target.value })
              }
              className={`${selectClass} ${
                !formData.faturamento ? 'text-zinc-600' : 'text-zinc-100'
              }`}
            >
              <option value="">Selecione o faturamento</option>
              {revenues.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[13px] font-semibold mb-2 text-zinc-300">
              Mensagem
            </label>
            <textarea
              placeholder="Descreva brevemente sua necessidade..."
              value={formData.mensagem}
              onChange={(e) =>
                setFormData({ ...formData, mensagem: e.target.value })
              }
              rows={4}
              className={`${inputClass} resize-y min-h-[100px]`}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-whatsapp text-white rounded-xl py-4 text-[15px] font-bold inline-flex items-center justify-center gap-2.5 hover:scale-[1.02] hover:shadow-[0_6px_24px_rgba(37,211,102,0.3)] transition-all"
          >
            <WhatsAppIcon className="w-[18px] h-[18px]" />
            Enviar via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}