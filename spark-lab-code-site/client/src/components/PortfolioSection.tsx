import { useState, useEffect } from "react";
import {
  MessageCircle,
  FileText,
  ChevronLeft,
  ChevronRight,
  Zap,
  Target,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import "@fontsource/league-spartan/400.css";
import "@fontsource/league-spartan/700.css";

export default function PortfolioSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const projects = [
    {
      title: "TemperAndin",
      role: "Gestão de Vendas & Estoque",
      challenge:
        "Controle de estoque manual em planilhas, gerando divergências e perda de tempo no fechamento do caixa.",
      solution:
        "PDV integrado com gestão de estoque em tempo real e dashboards financeiros centralizados.",
      result: "Fechamento de caixa 3x mais rápido",
      tags: ["PDV", "Estoque Inteligente", "Dashboards"],
      image: "/temperandin.png",
      demoLink:
        "https://wa.me/5518996653079?text=Olá, gostaria de saber mais sobre o sistema de gestão de vendas e estoque.",
      detailsLink: "/projetos/temperandin",
    },
    {
      title: "BarberFlow",
      role: "Agendamento & ERP",
      challenge:
        "Agendamentos por WhatsApp gerando conflitos de horário e faltas sem previsibilidade de receita.",
      solution:
        "Plataforma de agendamento online com gestão de clientes VIP e pagamentos via Pix integrados.",
      result: "Redução nas faltas com lembretes automáticos",
      tags: ["Agendamento Online", "Fidelização", "Pagamento Pix"],
      image: "/barberflow.png",
      demoLink:
        "https://wa.me/5518996653079?text=Olá, gostaria de agendar uma demonstração do sistema BarberFlow.",
      detailsLink: "/projetos/barberflow",
    },
    // NOVO PROJETO ADICIONADO AQUI:
    {
      title: "Shinny Joias",
      role: "E-commerce & Gestão de Catálogo",
      challenge:
        "Dificuldade em gerenciar o inventário de peças únicas e oferecer uma experiência de compra online premium e fluida.",
      solution:
        "Plataforma de e-commerce integrada com painel administrativo (API) para gestão centralizada de produtos e pedidos.",
      result: "Catálogo 100% sincronizado online",
      tags: ["E-commerce", "Integração de API", "UI/UX Premium"],
      image: "/shinnyjoias.png", // Lembre-se de adicionar a imagem na pasta public!
      demoLink:
        "https://wa.me/5518996653079?text=Olá, gostaria de saber mais sobre o case da Shinny Joias.",
      detailsLink: "/projetos/shinnyjoias",
    },
    {
      title: "Craque Academy",
      role: "Gestão de Escolinha de Futebol",
      challenge:
        "Fichas de alunos em cadernos, avaliações sem histórico, horários de campo em conflito e mensalidades conferidas uma a uma no extrato.",
      solution:
        "Portal com ficha e avaliação dos atletas, turmas e agenda de campos, mensalidades com inadimplentes e landing page para captar alunos.",
      result: "Escolinha inteira em um só painel",
      tags: ["Gestão de Alunos", "Mensalidades", "Landing Page"],
      image: "/img/cases/craque/dashboard.webp",
      demoLink:
        "https://wa.me/5518996653079?text=Olá, gostaria de agendar uma demonstração do sistema para escolinha de futebol.",
      detailsLink: "/projetos/craque-academy",
    },
    {
      title: "PaceRun",
      role: "Plataforma para Assessoria Esportiva",
      challenge:
        "Planilha semanal individual enviada no WhatsApp para cada aluno e Pix conferido na mão todo mês.",
      solution:
        "Treinos semanais por aluno com cumprimento, app do aluno no celular, pagamento por cartão/Pix com baixa automática e programa de indicação.",
      result: "Semana de treino montada em 1 clique",
      tags: ["App do Aluno", "Pagamento Recorrente", "Indicações"],
      image: "/img/cases/pacerun/dashboard.webp",
      demoLink:
        "https://wa.me/5518996653079?text=Olá, gostaria de agendar uma demonstração da plataforma para assessoria esportiva.",
      detailsLink: "/projetos/pacerun",
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % projects.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex, projects.length, isPaused]);

  const nextSlide = () => setCurrentIndex(prev => (prev + 1) % projects.length);
  const prevSlide = () =>
    setCurrentIndex(prev => (prev - 1 + projects.length) % projects.length);

  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) {
      nextSlide();
    } else if (info.offset.x > swipeThreshold) {
      prevSlide();
    }
  };

  const project = projects[currentIndex];

  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 bg-[#e4e0d7] text-[#1e1c1c] relative overflow-hidden font-spartan"
    >
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <motion.div
          className="absolute w-full h-full"
          animate={{ backgroundPosition: ["0px 0px", "100px 100px"] }}
          transition={{ duration: 25, repeat: Infinity as any, ease: "linear" }}
          style={{
            backgroundImage:
              "linear-gradient(45deg, #7c3aed 1px, transparent 1px), linear-gradient(-45deg, #7c3aed 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 md:mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7c3aed]/10 text-[#7c3aed] rounded-full font-bold text-sm border border-[#7c3aed]/20">
            <Zap size={16} className="text-[#7c3aed] fill-[#7c3aed]" />
            Cases
          </div>
          <h2 className="text-3xl md:text-5xl font-bold max-w-2xl">
            Sistemas que já estão em produção
          </h2>
          <p className="text-lg md:text-xl text-[#5a5753] max-w-2xl leading-relaxed font-sans">
            Cada projeto começa com um problema operacional real. Veja o
            antes, o que construímos, e o resultado.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={handleDragEnd}
              className="grid lg:grid-cols-[1.1fr_0.9fr] gap-0 rounded-3xl overflow-hidden border border-[#1e1c1c]/10 shadow-[0_20px_50px_rgba(0,0,0,0.12)] bg-white cursor-grab active:cursor-grabbing"
            >
              {/* Mockup em "moldura de navegador" */}
              <div className="relative bg-[#1e1c1c] p-3 md:p-5">
                <div className="flex items-center gap-1.5 mb-3 px-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="relative rounded-xl overflow-hidden aspect-[16/11]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top pointer-events-none"
                    draggable={false}
                  />
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-[#7c3aed] shadow-[0_0_15px_#7c3aed]" />
                </div>
              </div>

              {/* Conteúdo do case */}
              <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-[#7c3aed] tracking-widest">
                    CASE {String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-xs text-[#5a5753]">{project.role}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  {project.title}
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex gap-3">
                    <Target size={18} className="text-[#7c3aed] mt-0.5 flex-shrink-0" />
                    <p className="text-sm sm:text-base text-[#5a5753] leading-relaxed font-sans">
                      <span className="font-semibold text-[#1e1c1c]">Desafio: </span>
                      {project.challenge}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Lightbulb size={18} className="text-[#7c3aed] mt-0.5 flex-shrink-0" />
                    <p className="text-sm sm:text-base text-[#5a5753] leading-relaxed font-sans">
                      <span className="font-semibold text-[#1e1c1c]">Solução: </span>
                      {project.solution}
                    </p>
                  </div>
                  <div className="flex gap-3 items-center bg-[#7c3aed]/5 border border-[#7c3aed]/20 rounded-xl px-4 py-3">
                    <TrendingUp size={18} className="text-[#7c3aed] flex-shrink-0" />
                    <p className="text-sm sm:text-base font-semibold text-[#1e1c1c] font-mono">
                      {project.result}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-[#1e1c1c]/5 text-[#1e1c1c] text-xs rounded-full border border-[#1e1c1c]/10 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-6 py-3.5 bg-[#7c3aed] text-white rounded-xl text-sm font-semibold hover:bg-[#6d28d9] transition-all duration-300 shadow-lg"
                  >
                    Agendar Demo <MessageCircle size={18} />
                  </a>
                  <a
                    href={project.detailsLink}
                    className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-6 py-3.5 border border-[#1e1c1c]/15 text-[#1e1c1c] rounded-xl text-sm font-semibold hover:bg-[#1e1c1c]/5 transition-all duration-300"
                  >
                    Ver Estudo de Caso <FileText size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Setas e Dots */}
          <button
            onClick={prevSlide}
            aria-label="Case anterior"
            className="hidden md:flex absolute z-20 -left-5 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-[#1e1c1c] text-white shadow-lg hover:bg-[#7c3aed] transition-colors cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Próximo case"
            className="hidden md:flex absolute z-20 -right-5 top-1/2 -translate-y-1/2 w-12 h-12 items-center justify-center rounded-full bg-[#1e1c1c] text-white shadow-lg hover:bg-[#7c3aed] transition-colors cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>

          <div className="mt-6 flex justify-center gap-3">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Ir para case ${idx + 1}`}
                className={`transition-all duration-300 rounded-full h-1.5 cursor-pointer ${
                  currentIndex === idx ? "w-8 bg-[#7c3aed]" : "w-1.5 bg-[#1e1c1c]/20"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
