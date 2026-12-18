import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import Joao from "@/components/assets/Images/joao.png";
import "@fontsource/league-spartan/700.css";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-[#1e1c1c] text-[#e4e0d7] relative overflow-hidden font-spartan"
    >
      {/* Background - Brilho Roxo de Faísca */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#7c3aed] rounded-full mix-blend-screen filter blur-[150px] opacity-10"
          animate={{ x: [100, -100, 100], y: [100, -100, 100] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* A História / O Fundador - Card Premium */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-[500px] max-h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-purple-900/20 border border-white/10 group mx-auto aspect-[4/5] md:aspect-[3/4]"
          >
            <img
              src={Joao}
              alt="João Roblez"
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e1c1c] via-[#1e1c1c]/40 to-transparent opacity-90 transition-opacity group-hover:opacity-80"></div>
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#7c3aed] shadow-[0_0_20px_#7c3aed] transition-all group-hover:h-3"></div>
            <div className="absolute bottom-8 left-8 text-white z-10">
              <h3 className="text-3xl font-bold flex items-center gap-2">
                João Roblez{" "}
                <Zap size={24} className="text-[#7c3aed] fill-[#7c3aed]" />
              </h3>
              <p className="text-[#d4d0c8] font-sans">Desenvolvedor & Fundador</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="font-mono text-xs tracking-[0.2em] text-[#7c3aed] uppercase">
              Sobre a SparkLab
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Tecnologia para quem{" "}
              <span className="text-[#7c3aed]">quer resultados.</span>
            </h2>
            <p className="text-lg text-[#d4d0c8] leading-relaxed font-sans">
              Minha jornada com tecnologia me ensinou uma lição fundamental: o
              melhor sistema não é o mais complexo, mas sim aquele que resolve o
              seu problema de forma prática. Na SparkLab, não vendemos
              "códigos", entregamos eficiência operacional.
            </p>
            <p className="text-lg text-[#d4d0c8] leading-relaxed font-sans">
              Nossa missão é tirar a sua empresa do caos das planilhas manuais e
              da desorganização financeira. Construímos sistemas de gestão,
              lojas virtuais e ferramentas sob medida que automatizam processos,
              protegem o seu lucro e permitem que você foque no que realmente
              importa: fazer o seu negócio crescer.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}