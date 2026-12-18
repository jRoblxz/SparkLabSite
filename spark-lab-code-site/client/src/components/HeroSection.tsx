import { useEffect, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Code2, Zap } from 'lucide-react';
import "@fontsource/league-spartan/400.css";
import "@fontsource/league-spartan/500.css";
import "@fontsource/league-spartan/700.css";

/** Vídeo de fundo: versão leve no celular e só a imagem estática para quem prefere menos movimento. */
function useHeroVideo() {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    setSrc(window.innerWidth < 768 ? "/videos/hero-bg-mobile.mp4" : "/videos/hero-bg.mp4");
  }, []);
  return src;
}

export default function HeroSection() {
  const videoSrc = useHeroVideo();
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  // TODO: trocar pelos números reais da SparkLab assim que estiverem definidos
  // const stats = [
  //   { value: "5", label: "Projetos entregues" },
  //   { value: "2", label: "Clientes atendidos" },
  //   { value: "4", label: "Frentes de atuação" },
  //   { value: "100%", label: "Sob medida" },
  // ];
  const stats = [
  { value: "100%", label: "Índice de Satisfação" },
  { value: "+5", label: "Soluções Lançadas" },
  { value: "24/7", label: "Sistemas rodando sem quedas" },
  { value: "100%", label: "Sob medida" },
];

  const benefits = ["Vendas Automatizadas", "Gestão de Estoque", "Aplicativos Próprios", "E-commerce de Alta Conversão", "Fim das Planilhas", "Relatórios em Tempo Real"];

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center bg-[#1e1c1c] text-[#e4e0d7] pt-28 pb-10 relative overflow-hidden font-spartan"
    >
      {/* Vídeo de fundo: parede 3D com telas reais dos sistemas da SparkLab */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <img src="/videos/hero-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        {videoSrc && (
          <video
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {/* camadas para o texto ficar legível e o vídeo "afundar" na página */}
        <div className="absolute inset-0 bg-[#1e1c1c]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e1c1c] via-[#1e1c1c]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#1e1c1c] to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#1e1c1c] to-transparent" />
        <motion.div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#7c3aed] rounded-full mix-blend-screen filter blur-[150px] opacity-20"
          animate={{ x: [-100, 100, -100], y: [-100, 100, -100] }}
          transition={{ duration: 15, repeat: Infinity as any }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Content - Flutuando em um Glass Card */}
          <motion.div
            variants={itemVariants}
            className="space-y-7 bg-[#1e1c1c]/60 p-8 md:p-11 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl shadow-purple-900/20"
          >
            <div className="inline-flex items-center gap-2 font-bold text-xs md:text-sm text-[#7c3aed] uppercase tracking-widest">
              <Zap size={14} className="fill-[#7c3aed]" /> Tecnologia para Negócios
            </div>

            <h1 className="text-[2.75rem] leading-[1.05] sm:text-6xl md:text-6xl font-bold tracking-tight">
              Pare de perder tempo com planilhas.{" "}
              <span className="text-[#7c3aed] relative inline-block">
                Automatize sua empresa.
                <span className="absolute bottom-1 left-0 w-full h-1 bg-[#7c3aed]"></span>
              </span>
            </h1>
            <p className="text-lg md:text-xl text-[#d4d0c8] leading-relaxed font-sans">
              Criamos sistemas de gestão, lojas virtuais e aplicativos que organizam suas vendas, controlam seu estoque e colocam o seu negócio para rodar no piloto automático.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <motion.a
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px rgba(124, 58, 237, 0.6)",
                }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="px-8 py-3.5 bg-[#7c3aed] text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-[#6d28d9] transition-all duration-300 shadow-[0_0_15px_rgba(124,58,237,0.4)]"
              >
                <Zap size={20} className="fill-white" /> Começar Projeto
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#portfolio"
                className="px-8 py-3.5 border-2 border-white/10 text-[#d4d0c8] font-semibold rounded-xl flex items-center justify-center hover:bg-white/5 transition-all duration-300"
              >
                Ver Portfólio
              </motion.a>
            </div>
          </motion.div>

          {/* Visual Element - Código e Spark (COM EFEITO PULSE) */}
          <motion.div
            variants={itemVariants}
            className="hidden md:flex justify-center relative"
          >
            <motion.div
              animate={{ rotate: [0, 5, 0], scale: [1, 1.02, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="w-96 h-96 border-4 border-[#7c3aed]/30 rounded-full p-6 relative flex items-center justify-center group"
            >
              <div className="absolute inset-0 rounded-full bg-[#1e1c1c]/70 backdrop-blur-md" />
              <motion.div className="absolute inset-0 bg-[#7c3aed]/15 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity" />

              {/* Imagem da Faísca Pulsando com Glow */}
              <motion.img
                src="/5.png"
                alt="Spark Icon"
                className="w-48 h-48 md:w-56 md:h-56 object-contain relative z-10"
                animate={{
                  scale: [1, 1.08, 1],
                  filter: [
                    "drop-shadow(0px 0px 10px rgba(124,58,237,0.3))",
                    "drop-shadow(0px 0px 35px rgba(124,58,237,0.8))",
                    "drop-shadow(0px 0px 10px rgba(124,58,237,0.3))",
                  ],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.div
                className="absolute top-10 right-10 w-16 h-16 bg-[#7c3aed] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(124,58,237,0.5)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                <span className="text-4xl font-bold text-white">
                  <Code2 size={30} className="text-white" strokeWidth={2} />
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Stats strip — prova de impacto, tipografia mono como um "console.log" de resultados */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`flex flex-col items-center justify-center text-center py-6 px-4 ${
                i !== 0 ? "border-l border-white/10" : ""
              } ${i === 2 ? "border-t md:border-t-0 border-white/10" : ""} ${
                i === 3 ? "border-t md:border-t-0 border-white/10" : ""
              }`}
            >
              <span className="font-mono text-3xl md:text-4xl font-bold text-white [text-shadow:0_0_20px_rgba(124,58,237,0.5)]">
                {stat.value}
              </span>
              <span className="mt-1 text-xs md:text-sm text-[#a39d92] tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Tech marquee */}
        <div className="mt-8 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            className="flex gap-3 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            {[...benefits, ...benefits].map((item, i) => (
              <span
                key={i}
                className="font-mono font-bold text-xs md:text-sm text-[#a39d92] border border-white/10 rounded-full px-4 py-2 whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
