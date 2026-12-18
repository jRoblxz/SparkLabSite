import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  AlertTriangle,
  Lightbulb,
  MessageCircle,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import SparkDivider from "../SparkDivider";

export interface CaseScreen {
  src: string;
  label: string;
  caption: string;
}

export interface CaseFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ShowcaseCaseProps {
  slug: string;
  badge: string;
  title: string;
  highlight: string;
  intro: string;
  heroImage: string;
  stats: { value: string; label: string }[];
  problemTitle: string;
  problem: string;
  solutionTitle: string;
  solution: string;
  screens: CaseScreen[];
  features: CaseFeature[];
  /** Telas do app/área mobile (imagens em pé). */
  mobileScreens?: { src: string; label: string }[];
  mobileTitle?: string;
  mobileText?: string;
  ctaTitle: string;
  ctaText: string;
  whatsappText: string;
}

/** Moldura de navegador usada em todos os prints de tela. */
function BrowserFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="bg-[#141212] rounded-2xl border border-white/10 p-2 md:p-3 shadow-2xl">
      <div className="flex items-center gap-1.5 mb-2 px-1">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#2a2828]">
        <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover object-top" />
      </div>
    </div>
  );
}

/**
 * Página de estudo de caso com galeria de telas reais do sistema.
 * Usada pelos cases que não têm comparação antes/depois (ex.: Craque Academy, PaceRun).
 */
export default function ShowcaseCasePage(props: ShowcaseCaseProps) {
  const [activeScreen, setActiveScreen] = useState(0);
  const screen = props.screens[activeScreen];

  return (
    <div className="min-h-screen bg-[#1e1c1c] text-[#e4e0d7] font-spartan pt-20 selection:bg-[#7c3aed] selection:text-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-[#1e1c1c]/80 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a
            href="/#portfolio"
            className="group flex items-center gap-2 text-[#d4d0c8] hover:text-[#7c3aed] transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#7c3aed]/10 transition-colors">
              <ArrowLeft size={20} />
            </div>
            <span className="hidden sm:block font-medium">Voltar aos Projetos</span>
          </a>
          <a href="/" className="h-12 flex items-center">
            <img src="/logo_branca.png" alt="SparkLab" className="h-full w-auto object-contain" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-12 lg:py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#7c3aed] rounded-full mix-blend-screen filter blur-[150px] opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-xs tracking-[0.2em] text-[#7c3aed] uppercase"
            >
              // case_study.{props.slug}()
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="inline-block px-4 py-2 bg-[#7c3aed]/10 text-[#7c3aed] rounded-full font-bold text-sm border border-[#7c3aed]/20"
            >
              {props.badge}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold leading-tight"
            >
              {props.title} <span className="text-[#7c3aed]">{props.highlight}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-[#d4d0c8] font-sans"
            >
              {props.intro}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-5xl mx-auto"
          >
            <BrowserFrame src={props.heroImage} alt={`Tela principal do ${props.badge}`} />
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-10 max-w-3xl mx-auto grid grid-cols-3 rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
          >
            {props.stats.map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col items-center justify-center text-center py-6 px-3 ${
                  i !== 0 ? "border-l border-white/10" : ""
                }`}
              >
                <span className="font-mono text-2xl md:text-3xl font-bold text-white [text-shadow:0_0_20px_rgba(124,58,237,0.5)]">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs md:text-sm text-[#a39d92]">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <SparkDivider tone="dark" />

      {/* Problema vs Solução */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-red-400/10 flex items-center justify-center">
                <AlertTriangle size={20} className="text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-red-400">{props.problemTitle}</h3>
            </div>
            <p className="text-[#d4d0c8] leading-relaxed font-sans">{props.problem}</p>
          </div>
          <div className="rounded-2xl border border-[#7c3aed]/20 bg-[#7c3aed]/5 p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/10 flex items-center justify-center">
                <Lightbulb size={20} className="text-[#7c3aed]" />
              </div>
              <h3 className="text-xl font-bold text-[#7c3aed]">{props.solutionTitle}</h3>
            </div>
            <p className="text-[#d4d0c8] leading-relaxed font-sans">{props.solution}</p>
          </div>
        </div>
      </section>

      {/* Tour pelas telas */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <p className="font-mono text-xs tracking-[0.2em] text-[#7c3aed] uppercase">Tour pelo sistema</p>
          <h2 className="text-3xl md:text-4xl font-bold">Telas reais da plataforma</h2>
        </div>

        <div className="grid lg:grid-cols-[0.35fr_0.65fr] gap-6 items-start">
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            {props.screens.map((s, i) => (
              <button
                key={s.src}
                onClick={() => setActiveScreen(i)}
                className={`flex-shrink-0 text-left px-4 py-3 rounded-xl border transition-all cursor-pointer w-56 lg:w-full ${
                  i === activeScreen
                    ? "bg-[#7c3aed]/15 border-[#7c3aed]/40 text-white"
                    : "bg-white/[0.03] border-white/5 text-[#d4d0c8] hover:bg-white/[0.06]"
                }`}
              >
                <p className="font-semibold text-sm">{s.label}</p>
                <p className="text-xs text-[#a39d92] font-sans mt-1 line-clamp-2">{s.caption}</p>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={screen.src}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <BrowserFrame src={screen.src} alt={screen.label} />
              <p className="mt-4 text-[#d4d0c8] font-sans leading-relaxed">{screen.caption}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Área mobile */}
      {props.mobileScreens && props.mobileScreens.length > 0 && (
        <section className="py-20 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-3 max-w-2xl mx-auto">
              <p className="font-mono text-xs tracking-[0.2em] text-[#7c3aed] uppercase flex items-center justify-center gap-2">
                <Smartphone size={14} /> Mobile first
              </p>
              <h2 className="text-3xl md:text-4xl font-bold">{props.mobileTitle}</h2>
              <p className="text-[#d4d0c8] font-sans">{props.mobileText}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {props.mobileScreens.map((m, i) => (
                <motion.figure
                  key={m.src}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="w-[200px] md:w-[230px]"
                >
                  <div className="rounded-[2.2rem] bg-[#0d0c0c] p-2.5 border border-white/10 shadow-2xl">
                    <img src={m.src} alt={m.label} loading="lazy" className="rounded-[1.7rem] w-full" />
                  </div>
                  <figcaption className="text-center text-sm text-[#a39d92] mt-3">{m.label}</figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Funcionalidades */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-3">
          <p className="font-mono text-xs tracking-[0.2em] text-[#7c3aed] uppercase">Funcionalidades</p>
          <h2 className="text-3xl md:text-4xl font-bold">O que o sistema entrega</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {props.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-[#7c3aed]/40 transition-colors"
              >
                <div className="w-14 h-14 bg-[#7c3aed]/20 rounded-xl flex items-center justify-center mb-6">
                  <Icon size={28} className="text-[#7c3aed]" />
                </div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-[#d4d0c8] font-sans leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#7c3aed] text-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <p className="font-mono text-xs tracking-[0.2em] text-white/70 uppercase mb-4">Próximo passo</p>
          <h2 className="text-4xl font-bold mb-6">{props.ctaTitle}</h2>
          <p className="text-lg mb-10 text-white/80 font-sans">{props.ctaText}</p>
          <a
            href={`https://wa.me/5518996653079?text=${encodeURIComponent(props.whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#7c3aed] font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-2xl"
          >
            Falar com um Consultor <MessageCircle size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}
