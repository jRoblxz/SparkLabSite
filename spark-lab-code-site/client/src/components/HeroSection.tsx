import { useEffect, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Code2 } from 'lucide-react';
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

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center bg-[#1e1c1c] text-[#e4e0d7] pt-28 pb-16 relative overflow-hidden font-spartan"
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
        <div className="absolute inset-0 bg-[#1e1c1c]/45" />
        <div className="absolute inset-0 bg-[#1e1c1c]/35 md:hidden" />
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
          {/* Texto direto sobre o vídeo, sem cartão */}
          <motion.div variants={itemVariants} className="space-y-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-1.5 text-xs md:text-sm font-medium text-[#d4d0c8]">
              <span className="w-2 h-2 rounded-full bg-[#7c3aed] shadow-[0_0_10px_#7c3aed]" />
              Sistemas, apps e sites sob medida
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight [text-shadow:0_4px_40px_rgba(0,0,0,0.6)]">
              Sua empresa <br className="hidden sm:block" />
              no{" "}
              <span className="bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] bg-clip-text text-transparent">
                piloto automático.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#d4d0c8]/90 leading-relaxed font-sans max-w-md mx-auto md:mx-0">
              Chega de planilha. A gente cria o sistema que organiza suas vendas, estoque e clientes.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <motion.a
                whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(124, 58, 237, 0.6)" }}
                whileTap={{ scale: 0.96 }}
                href="#contact"
                className="px-8 py-4 bg-[#7c3aed] text-white font-semibold rounded-full flex items-center justify-center gap-2 hover:bg-[#6d28d9] transition-colors shadow-[0_0_20px_rgba(124,58,237,0.45)]"
              >
                Começar projeto <ArrowRight size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="#portfolio"
                className="px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#e4e0d7] font-semibold flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                Ver projetos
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

      </div>

      <motion.a
        href="#services"
        aria-label="Rolar para baixo"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex w-7 h-11 rounded-full border-2 border-white/25 justify-center pt-2"
      >
        <motion.span
          className="w-1 h-2 rounded-full bg-white/70"
          animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </motion.a>
    </section>
  );
}
