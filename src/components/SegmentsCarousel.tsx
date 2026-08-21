import { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Store,
  UtensilsCrossed,
  Laptop,
  Stethoscope,
  HardHat,
  Truck,
  GraduationCap,
  ShoppingCart,
  MessageCircle,
} from 'lucide-react';

import WhatsAppIcon from './icons/WhatsAppIcon.tsx';

const SEGMENTS = [
  {
    Icon: Store,
    label: 'Comércio Varejista',
    desc: 'Gestão contábil especializada para lojas físicas e redes de varejo, com controle de estoque, margem e obrigações fiscais do setor.',
    tags: ['Simples Nacional', 'ICMS', 'Folha de Pagamento', 'Estoque'],
    img: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=800&h=600&fit=crop&auto=format',
    alt: 'Corredor de supermercado com carrinho de compras azul',
    accent: '#2563eb',
  },
  {
    Icon: UtensilsCrossed,
    label: 'Restaurantes e Alimentação',
    desc: 'Contabilidade para bares, restaurantes e foodservice com domínio sobre regimes tributários específicos do setor de alimentação.',
    tags: ['ICMS Monofásico', 'Simples Nacional', 'Pró-labore', 'MEI'],
    img: 'https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?w=800&h=600&fit=crop&auto=format',
    alt: 'Chef cortando vegetais em cozinha profissional',
    accent: '#10b981',
  },
  {
    Icon: Laptop,
    label: 'Tecnologia e Startups',
    desc: 'Suporte fiscal e contábil para empresas de TI, SaaS e startups em crescimento, incluindo otimização via Lucro Presumido e incentivos fiscais.',
    tags: ['Lucro Presumido', 'ISS', 'Incentivos Fiscais', 'IRPJ'],
    img: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=800&h=600&fit=crop&auto=format',
    alt: 'Equipe de tecnologia trabalhando em escritório moderno',
    accent: '#2563eb',
  },
  {
    Icon: Stethoscope,
    label: 'Clínicas e Saúde',
    desc: 'Especialistas em contabilidade para clínicas, consultórios e laboratórios, com expertise em tributação específica de serviços de saúde.',
    tags: ['Lucro Presumido', 'ISS Saúde', 'Pró-labore', 'ANVISA'],
    img: 'https://images.unsplash.com/photo-1631507623121-eaaba8d4e7dc?w=800&h=600&fit=crop&auto=format',
    alt: 'Ambiente de clínica de saúde',
    accent: '#10b981',
  },
  {
    Icon: HardHat,
    label: 'Construção Civil',
    desc: 'Contabilidade para construtoras, incorporadoras e empreiteiras com domínio no RET, INSS obra e controle de contratos de longo prazo.',
    tags: ['RET', 'INSS Obra', 'ISS', 'Contratos'],
    img: 'https://images.unsplash.com/photo-1599707254554-027aeb4deacd?w=800&h=600&fit=crop&auto=format',
    alt: 'Guindaste amarelo próximo a prédio em construção',
    accent: '#fbbf24',
  },
  {
    Icon: Truck,
    label: 'Transportes e Logística',
    desc: 'Gestão fiscal para transportadoras e operadores logísticos, com atenção ao CIOT, ANTT, ICMS interestadual e planejamento de frota.',
    tags: ['ICMS Interestadual', 'ANTT', 'Simples Nacional', 'CIOT'],
    img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop&auto=format',
    alt: 'Caminhão branco em rodovia durante o dia',
    accent: '#2563eb',
  },
  {
    Icon: GraduationCap,
    label: 'Educação e Treinamento',
    desc: 'Contabilidade para escolas, cursos livres e plataformas de EAD, com tributação reduzida e gestão de matrículas e receitas recorrentes.',
    tags: ['Imunidade Tributária', 'ISS', 'Simples Nacional', 'EAD'],
    img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop&auto=format',
    alt: 'Alunos em sala de aula com professor apresentando',
    accent: '#10b981',
  },
  {
    Icon: ShoppingCart,
    label: 'E-commerce',
    desc: 'Expertise fiscal para lojas virtuais com vendas em múltiplos estados, gestão de ICMS difal, marketplace e logística reversa.',
    tags: ['ICMS Difal', 'Marketplace', 'CNPJ Multi-UF', 'NF-e'],
    img: 'https://images.unsplash.com/photo-1664455340023-214c33a9d0bd?w=800&h=600&fit=crop&auto=format',
    alt: 'Carrinho de compras representando e-commerce',
    accent: '#2563eb',
  },
];

const accentToRgb: Record<string, string> = {
  '#2563eb': '37,99,235',
  '#10b981': '16,185,129',
  '#fbbf24': '251,191,36',
};

export default function SegmentsCarousel() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number, dir: 'next' | 'prev' = 'next') => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setActive(idx);
      setAnimating(false);
    }, 350);
  };

  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % SEGMENTS.length;
        setDirection('next');
        setAnimating(true);
        setTimeout(() => setAnimating(false), 350);
        return next;
      });
    }, 4500);
  };

  useEffect(() => {
    resetInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const seg = SEGMENTS[active];
  const rgb = accentToRgb[seg.accent];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-mono text-blue font-semibold tracking-widest uppercase">
            Especialistas no Seu Segmento
          </span>
          <h2 className="text-[clamp(24px,3.5vw,38px)] font-extrabold tracking-tight mt-3">
            Atendemos empresas de{' '}
            <span className="gradient-text">todos os setores</span>
          </h2>
        </div>

        {/* Carousel card */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 border border-zinc-800 rounded-[20px] overflow-hidden min-h-[420px] shadow-2xl"
          style={{ background: 'rgba(17,17,19,0.4)' }}
        >
          {/* Left — content */}
          <div
            className="p-12 lg:p-14 flex flex-col justify-center"
            style={{
              opacity: animating ? 0 : 1,
              transform: animating
                ? direction === 'next'
                  ? 'translateX(-24px)'
                  : 'translateX(24px)'
                : 'translateX(0)',
              transition: 'opacity 0.35s ease, transform 0.35s ease',
            }}
          >
            <div className="flex items-center gap-3.5 mb-6">
              <seg.Icon className="w-11 h-11" style={{ color: seg.accent }} />
              <h3 className="text-[clamp(22px,2.5vw,30px)] font-extrabold tracking-tight leading-tight">
                {seg.label}
              </h3>
            </div>
            <p className="text-[15px] text-zinc-400 leading-relaxed mb-7 max-w-[420px]">
              {seg.desc}
            </p>
            <div className="flex flex-wrap gap-2 mb-10">
              {seg.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs rounded-full px-3 py-1 font-mono font-medium"
                  style={{
                    background: `rgba(${rgb},0.1)`,
                    border: `1px solid rgba(${rgb},0.25)`,
                    color: seg.accent,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href="https://wa.me/5568999423231?text=Olá! Eu vi seu site de exemplo contábil e gostaria de solicitar um orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="self-start inline-flex items-center gap-2 bg-whatsapp text-white rounded-[10px] px-5 py-3 text-sm font-bold hover:scale-105 hover:shadow-[0_6px_20px_rgba(37,211,102,0.3)] transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Solicitar Orçamento
            </a>
          </div>

          {/* Right — image */}
          <div className="relative overflow-hidden min-h-[360px]">
            <img
              key={active}
              src={seg.img}
              alt={seg.alt}
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: animating ? 0 : 1,
                transform: animating
                  ? direction === 'next'
                    ? 'scale(1.06)'
                    : 'scale(0.96)'
                  : 'scale(1)',
                transition: 'opacity 0.35s ease, transform 0.35s ease',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(17,17,19,0.5)] to-transparent lg:from-transparent lg:bg-gradient-to-l lg:from-[rgba(17,17,19,0.5)]" />
            <div className="absolute top-5 right-5 bg-navy/70 border border-zinc-800 rounded-full px-3.5 py-1.5 backdrop-blur-md">
              <span className="text-xs font-mono text-zinc-400">
                {String(active + 1).padStart(2, '0')} /{' '}
                {String(SEGMENTS.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-5 mt-8">
          <button
            onClick={() => {
              const prev = (active - 1 + SEGMENTS.length) % SEGMENTS.length;
              goTo(prev, 'prev');
              resetInterval();
            }}
            className="bg-white/5 border border-zinc-800 rounded-full w-9 h-9 text-zinc-400 hover:border-blue hover:text-zinc-100 flex items-center justify-center transition-all"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-2">
            {SEGMENTS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  goTo(i, i > active ? 'next' : 'prev');
                  resetInterval();
                }}
                className="rounded-full border-0 cursor-pointer transition-all p-0"
                style={{
                  width: i === active ? '28px' : '8px',
                  height: '8px',
                  background: i === active ? '#2563eb' : '#27272a',
                }}
              />
            ))}
          </div>
          <button
            onClick={() => {
              const next = (active + 1) % SEGMENTS.length;
              goTo(next, 'next');
              resetInterval();
            }}
            className="bg-white/5 border border-zinc-800 rounded-full w-9 h-9 text-zinc-400 hover:border-blue hover:text-zinc-100 flex items-center justify-center transition-all"
            aria-label="Próximo"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Quick pills */}
        <div className="flex flex-wrap gap-2 justify-center mt-6">
          {SEGMENTS.map((s, i) => {
            const Icon = s.Icon;
            return (
              <button
                key={s.label}
                onClick={() => {
                  goTo(i, i > active ? 'next' : 'prev');
                  resetInterval();
                }}
                className="text-xs rounded-full px-3.5 py-1.5 cursor-pointer font-mono inline-flex items-center gap-1.5 transition-all"
                style={{
                  background:
                    i === active ? 'rgba(37,99,235,0.15)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${
                    i === active ? 'rgba(37,99,235,0.4)' : '#27272a'
                  }`,
                  color: i === active ? '#3b82f6' : '#52525b',
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                {s.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}