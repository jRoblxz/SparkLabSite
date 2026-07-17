import { motion } from "framer-motion";
import { Check, X, Zap } from "lucide-react";
import "@fontsource/league-spartan/700.css";

export default function WhyUsSection() {
  const rows = [
    {
      criterion: "Quem programa o seu sistema",
      sparklab: "Fala direto com quem escreve o código",
      generic: "Passa por um atendente sem acesso técnico",
    },
    {
      criterion: "Ownership do código",
      sparklab: "Código é seu, sem dependência para sempre",
      generic: "Preso à plataforma ou ao fornecedor",
    },
    {
      criterion: "Adaptação ao seu processo",
      sparklab: "Sistema desenhado para o seu fluxo real",
      generic: "Você que se adapta ao sistema pronto",
    },
    {
      criterion: "Depois da entrega",
      sparklab: "Suporte contínuo e evolução do produto",
      generic: "Contrato encerra no deploy",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#e4e0d7] text-[#1e1c1c] relative overflow-hidden font-spartan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14 md:mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#7c3aed]/10 text-[#7c3aed] rounded-full font-bold text-sm border border-[#7c3aed]/20 mx-auto">
            <Zap size={16} className="text-[#7c3aed] fill-[#7c3aed]" />
            Por que a SparkLab?
          </div>
          <h2 className="text-3xl md:text-5xl font-bold max-w-3xl mx-auto">
            Um sistema sob medida é diferente de um sistema qualquer
          </h2>
          <p className="text-lg md:text-xl text-[#5a5753] max-w-2xl mx-auto leading-relaxed font-sans">
            Não vendemos template. Cada projeto nasce de um problema real do
            seu negócio — e continua sendo cuidado depois de entregue.
          </p>
        </motion.div>

        {/* Tabela comparativa */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-3xl border border-[#1e1c1c]/10 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-[1.3fr_1fr_1fr] sm:grid-cols-[1.5fr_1fr_1fr] bg-[#1e1c1c] text-white">
            <div className="p-4 sm:p-5" />
            <div className="p-4 sm:p-5 text-center border-l border-white/10">
              <span className="font-mono text-xs sm:text-sm font-bold text-[#7c3aed]">SparkLab</span>
            </div>
            <div className="p-4 sm:p-5 text-center border-l border-white/10">
              <span className="font-mono text-xs sm:text-sm text-[#a39d92]">Genérico</span>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-[1.3fr_1fr_1fr] sm:grid-cols-[1.5fr_1fr_1fr] ${
                i !== rows.length - 1 ? "border-b border-[#1e1c1c]/8" : ""
              }`}
            >
              <div className="p-4 sm:p-5 flex items-center">
                <span className="text-sm sm:text-base font-semibold text-[#1e1c1c]">
                  {row.criterion}
                </span>
              </div>
              <div className="p-4 sm:p-5 flex flex-col items-center justify-center gap-2 text-center border-l border-[#1e1c1c]/8 bg-[#7c3aed]/5">
                <Check size={18} className="text-[#7c3aed] flex-shrink-0" />
                <span className="text-xs sm:text-sm text-[#1e1c1c] font-sans leading-snug">
                  {row.sparklab}
                </span>
              </div>
              <div className="p-4 sm:p-5 flex flex-col items-center justify-center gap-2 text-center border-l border-[#1e1c1c]/8">
                <X size={18} className="text-[#b0aaa1] flex-shrink-0" />
                <span className="text-xs sm:text-sm text-[#8a857d] font-sans leading-snug">
                  {row.generic}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
