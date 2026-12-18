import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Smartphone, Database, ScanEye, ArrowUpRight } from "lucide-react";
import "@fontsource/league-spartan/700.css";

type ServiceDemo = {
  src: string;
  poster: string;
  /** "desktop" = moldura de navegador; "mobile" = moldura de celular */
  format: "desktop" | "mobile";
  caption: string;
};

/** Vídeo de exemplo do serviço, em loop e sem som, dentro de uma moldura de dispositivo. */
function DemoVideo({ demo, color }: { demo: ServiceDemo; color: string }) {
  const video = (
    <video
      key={demo.src}
      src={demo.src}
      poster={demo.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="w-full h-full object-cover object-top"
    />
  );

  return (
    <figure className="mb-8">
      {demo.format === "mobile" ? (
        <div className="mx-auto w-[220px] sm:w-[240px] rounded-[2.2rem] bg-[#0d0c0c] p-2.5 border border-white/10 shadow-2xl">
          <div className="rounded-[1.7rem] overflow-hidden aspect-[390/780] bg-[#1e1c1c]">{video}</div>
        </div>
      ) : (
        <div className="rounded-xl bg-[#0d0c0c] border border-white/10 p-2 shadow-2xl">
          <div className="flex items-center gap-1.5 mb-2 px-1">
            <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
            <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
            <span className="w-2 h-2 rounded-full bg-[#28c840]" />
          </div>
          <div className="rounded-lg overflow-hidden aspect-[16/10] bg-[#1e1c1c]">{video}</div>
        </div>
      )}
      <figcaption className="mt-3 flex items-center justify-center gap-2 text-xs text-[#a39d92] font-mono text-center">
        <span className="w-1.5 h-1.5 rounded-full animate-pulse flex-shrink-0" style={{ backgroundColor: color }} />
        {demo.caption}
      </figcaption>
    </figure>
  );
}

export default function ServicesSection() {
  const services: {
    icon: typeof Database;
    title: string;
    short: string;
    description: string;
    capabilities: string[];
    color: string;
    code: string;
    demo?: ServiceDemo;
  }[] = [
    {
      icon: Database,
      title: "Sistemas de Gestão & Estoque",
      short: "O fim da bagunça nas planilhas e no caixa.",
      description:
        "Sistemas personalizados para organizar o seu estoque, registrar vendas e controlar o caixa. Tenha a visão clara do seu lucro diário e saiba exatamente o que precisa ser reposto sem perder tempo.",
      capabilities: ["PDV & Caixa", "Controle de Estoque", "Relatórios de Lucro", "Acesso de qualquer lugar"],
      color: "#7c3aed",
      code: "gestao_estoque",
      demo: {
        src: "/videos/gestao.mp4",
        poster: "/videos/gestao.jpg",
        format: "desktop",
        caption: "Exemplos reais: painéis de gestão da Craque Academy (escolinha) e da PaceRun (assessoria).",
      },
    },
    {
      icon: Code2,
      title: "Presença Digital & E-commerce",
      short: "Seu negócio vendendo 24 horas por dia.",
      description:
        "Landing pages, sites e lojas virtuais que transformam visitantes em clientes. Seu público conhece seu trabalho, se inscreve ou compra pelo celular, e tudo cai direto no seu painel organizado e pago.",
      capabilities: ["Landing Pages", "Inscrição Online", "Pagamento via Pix/Cartão", "Catálogo de Produtos"],
      color: "#3b82f6",
      code: "presenca_digital",
      demo: {
        src: "/videos/presenca-digital.mp4",
        poster: "/videos/presenca-digital.jpg",
        format: "desktop",
        caption: "Landing pages que criamos para a Craque Academy e para a PaceRun.",
      },
    },
    {
      icon: Smartphone,
      title: "Aplicativos Exclusivos",
      short: "O seu negócio na palma da mão do cliente.",
      description:
        "Aplicativos sob medida para iPhones e Androids. Ideal para programas de fidelidade, agendamentos diretos e delivery próprio, tirando sua empresa da dependência de plataformas de terceiros.",
      capabilities: ["iOS & Android", "Agendamentos", "Notificações direto no celular", "Fidelização de Clientes"],
      color: "#f59e0b",
      code: "apps_exclusivos",
      demo: {
        src: "/videos/app-aluno.mp4",
        poster: "/videos/app-aluno.jpg",
        format: "mobile",
        caption: "Área do aluno da PaceRun: treino do dia, semana, conteúdos e indicações no celular.",
      },
    },
    {
      icon: ScanEye,
      title: "Câmeras Inteligentes (IA)",
      short: "Tecnologia que enxerga e analisa por você.",
      description:
        "Sistemas avançados que utilizam Inteligência Artificial para analisar vídeos em tempo real. Identifique o fluxo de clientes na sua loja, rastreie objetos ou crie métricas automáticas sem esforço humano.",
      capabilities: ["Contagem de Pessoas", "Análise de Fluxo", "Monitoramento Inteligente", "Geração de Dados Automáticos"],
      color: "#10b981",
      code: "cameras_inteligentes",
    },
  ];

  const [active, setActive] = useState(0);
  const current = services[active];
  const Icon = current.icon;

  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-[#1e1c1c] text-[#e4e0d7] relative overflow-hidden font-spartan"
    >
      <div className="absolute inset-0 z-0 opacity-10">
        <motion.div
          className="absolute w-full h-full"
          animate={{ backgroundPosition: ["0px 0px", "20px 20px"] }}
          transition={{ duration: 15, repeat: Infinity as any, ease: "linear" }}
          style={{
            backgroundImage:
              "linear-gradient(rgba(30, 28, 28, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 28, 28, 0.5) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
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
          <p className="font-mono text-xs tracking-[0.2em] text-[#7c3aed] uppercase">
            Especialidades
          </p>
          <h2 className="text-4xl md:text-5xl font-bold max-w-2xl">
            O que a SparkLab constrói
          </h2>
          <p className="text-lg md:text-xl text-[#a39d92] max-w-2xl leading-relaxed font-sans">
            Foco técnico em tecnologias modernas para entregar produtos digitais
            sólidos, performáticos e escaláveis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[0.85fr_1.15fr] gap-3 lg:gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-3 lg:p-4"
        >
          {/* Lista de serviços — funciona como um seletor de arquivos */}
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {services.map((service, i) => {
              const ItemIcon = service.icon;
              const isActive = i === active;
              return (
                <button
                  key={service.code}
                  onClick={() => setActive(i)}
                  className={`relative flex-shrink-0 lg:flex-shrink flex items-center gap-3 text-left px-4 py-4 rounded-2xl border transition-all duration-300 w-64 lg:w-full cursor-pointer ${
                    isActive
                      ? "bg-white/[0.06] border-white/10"
                      : "bg-transparent border-transparent hover:bg-white/[0.03]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceActiveBar"
                      className="absolute left-0 top-2 bottom-2 w-1 rounded-full"
                      style={{ backgroundColor: service.color, boxShadow: `0 0 12px ${service.color}` }}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                    style={{
                      backgroundColor: isActive ? `${service.color}20` : "rgba(255,255,255,0.05)",
                    }}
                  >
                    <ItemIcon size={20} style={{ color: isActive ? service.color : "#a39d92" }} />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold truncate ${isActive ? "text-white" : "text-[#d4d0c8]"}`}>
                      {service.title}
                    </p>
                    <p className="text-xs text-[#a39d92] font-mono truncate hidden lg:block">
                      {service.code}.ts
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Painel de detalhe */}
          <div className="relative rounded-2xl bg-[#141212] border border-white/5 p-6 sm:p-8 lg:p-10 min-h-[360px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {current.demo && <DemoVideo demo={current.demo} color={current.color} />}

                {!current.demo && (
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border"
                    style={{ backgroundColor: `${current.color}15`, borderColor: `${current.color}30` }}
                  >
                    <Icon size={30} style={{ color: current.color }} />
                  </div>
                )}

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {current.title}
                </h3>
                <p className="text-base md:text-lg mb-6 font-sans" style={{ color: current.color }}>
                  {current.short}
                </p>
                <p className="text-[#d4d0c8] leading-relaxed font-sans mb-8 max-w-xl">
                  {current.description}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {current.capabilities.map((cap, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/[0.04] border border-white/5"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: current.color }}
                      />
                      <span className="text-sm text-[#e4e0d7] font-sans truncate">{cap}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 mt-8 text-sm font-semibold text-white hover:gap-2.5 transition-all"
                >
                  Falar sobre esse serviço <ArrowUpRight size={16} style={{ color: current.color }} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
