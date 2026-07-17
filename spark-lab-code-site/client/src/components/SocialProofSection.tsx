import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import "@fontsource/league-spartan/700.css";

export default function SocialProofSection() {
  // TODO: substituir por depoimentos reais de clientes assim que estiverem disponíveis
  const testimonial = {
    quote:
      "A SparkLab entendeu o problema do nosso estoque em uma conversa e entregou um sistema que a equipe realmente usa todo dia. Suporte próximo do início ao fim.",
    name: "Cliente SparkLab",
    role: "Setor de Alimentação e Varejo",
  };

  const capabilities = [
    "PDV & Estoque",
    "Agendamento Online",
    "Sistemas Institucionais",
    "Apps React Native",
    "Visão Computacional",
    "Automação de Processos",
    "Dashboards & BI",
    "Integração de Pagamentos",
  ];

  return (
    <section className="py-20 md:py-24 bg-[#1e1c1c] text-[#e4e0d7] relative overflow-hidden font-spartan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Faixa de capacidades — funciona como prova social enquanto não há logos de clientes públicos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-20"
        >
          <p className="text-center font-mono text-xs tracking-[0.2em] text-[#a39d92] mb-6 uppercase">
            Onde a SparkLab entrega valor
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {capabilities.map((item, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-full border border-white/10 text-sm text-[#d4d0c8] font-sans hover:border-[#7c3aed]/50 hover:text-white transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Depoimento em destaque */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center relative bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-xl"
        >
          <Quote size={36} className="text-[#7c3aed] mx-auto mb-6 opacity-70" />
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="text-[#7c3aed] fill-[#7c3aed]" />
            ))}
          </div>
          <p className="text-xl md:text-2xl leading-relaxed font-sans text-[#e4e0d7] mb-8">
            “{testimonial.quote}”
          </p>
          <p className="font-semibold text-white">{testimonial.name}</p>
          <p className="text-sm text-[#a39d92] font-mono">{testimonial.role}</p>
        </motion.div>
      </div>
    </section>
  );
}
