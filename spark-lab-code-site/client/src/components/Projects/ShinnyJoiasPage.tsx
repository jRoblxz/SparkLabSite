import { motion } from "framer-motion";
import {
  ArrowLeft,
  Gem,
  ShoppingBag,
  MonitorSmartphone,
  MessageCircle,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import ImageCompare from "../ImageCompare"; 
import SparkDivider from "../SparkDivider"; 

export default function ShinnyJoiasPage() {
  const features = [
    {
      icon: ShoppingBag,
      title: "Acerto Automático por Lote",
      description:
        "Cada lote de peças tem faturamento, comissão da revendedora, valor a repassar ao fornecedor e lucro líquido calculados sozinhos. O acerto deixa de ser feito na calculadora.",
    },
    {
      icon: Gem,
      title: "Estoque e Catálogo Online",
      description:
        "Joias cadastradas com foto, código de preço e status (disponível ou vendida), publicadas em um catálogo online elegante para as clientes escolherem pelo celular.",
    },
    {
      icon: MonitorSmartphone,
      title: "PDV e Cobrança de Fiado",
      description:
        "Vendas registradas em segundos à vista ou parceladas. As parcelas em aberto viram uma lista de cobranças com vencimento e saldo de cada cliente.",
    },
  ];

  const stats = [
    { value: "0", label: "Acertos na calculadora" },
    { value: "24/7", label: "Catálogo online" },
    { value: "100%", label: "Fiados sob controle" },
  ];

  return (
    <div className="min-h-screen bg-[#1e1c1c] text-[#e4e0d7] font-spartan pt-20 selection:bg-[#7c3aed] selection:text-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-[#1e1c1c]/80 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="/#portfolio"
              className="group flex items-center gap-2 text-[#d4d0c8] hover:text-[#7c3aed] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#7c3aed]/10 transition-colors">
                <ArrowLeft size={20} />
              </div>
              <span className="hidden sm:block font-medium">
                Voltar aos Projetos
              </span>
            </a>
          </div>

          <a href="/" className="h-12 flex items-center">
            <img
              src="/logo_branca.png"
              alt="SparkLab"
              className="h-full w-auto object-contain"
            />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 lg:py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#7c3aed] rounded-full mix-blend-screen filter blur-[150px] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-xs tracking-[0.2em] text-[#7c3aed] uppercase"
            >
              // case_study.shinny_joias()
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="inline-block px-4 py-2 bg-[#7c3aed]/10 text-[#7c3aed] rounded-full font-bold text-sm border border-[#7c3aed]/20"
            >
              Revenda de Joias & Gestão de Lotes
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold leading-tight"
            >
              Do caderno de fiado ao{" "}
              <span className="text-[#7c3aed]">acerto automático.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-[#d4d0c8] font-sans"
            >
              A Shinny Joias revende joias em lotes de um fornecedor. Criamos um sistema que controla estoque, vendas, parcelas e o acerto de cada lote, com um catálogo online à altura das peças.
            </motion.p>
          </div>

          {/* Imagem Principal / Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#2a2828] aspect-[4/3] md:aspect-video max-w-5xl mx-auto"
          >
            <ImageCompare
              beforeImage="/shinnyjoias-before.png" 
              afterImage="/shinnyjoias.png"
              beforeLabel="Vendas Manuais"
              afterLabel="Sistema Shinny Joias"
            />
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-10 max-w-3xl mx-auto grid grid-cols-3 rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
          >
            {stats.map((stat, i) => (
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

      {/* O Problema vs A Solução */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-red-400/10 flex items-center justify-center">
                  <AlertTriangle size={20} className="text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-red-400">
                  O Gargalo Operacional
                </h3>
              </div>
              <p className="text-[#d4d0c8] leading-relaxed font-sans">
                Vendas anotadas em planilha e caderno, fiados espalhados em post-its e o acerto com o fornecedor feito na calculadora no fim de cada lote. Peças vendidas duas vezes, parcelas esquecidas e nenhuma clareza de quanto realmente sobrou de lucro.
              </p>
            </div>
            <div className="rounded-2xl border border-[#7c3aed]/20 bg-[#7c3aed]/5 p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-[#7c3aed]/10 flex items-center justify-center">
                  <Lightbulb size={20} className="text-[#7c3aed]" />
                </div>
                <h3 className="text-xl font-bold text-[#7c3aed]">
                  Engenharia e Experiência
                </h3>
              </div>
              <p className="text-[#d4d0c8] leading-relaxed font-sans">
                Um painel único: o PDV registra a venda e baixa a peça do estoque, o crediário gera as parcelas e a lista de cobrança, e o painel do lote mostra faturamento, comissão, repasse ao fornecedor e lucro líquido em tempo real. Para as clientes, um catálogo online com as peças disponíveis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-3">
          <p className="font-mono text-xs tracking-[0.2em] text-[#7c3aed] uppercase">
            Arquitetura em Produção
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Detalhes da Solução
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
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

      {/* CTA Final */}
      <section className="py-24 bg-[#7c3aed] text-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <p className="font-mono text-xs tracking-[0.2em] text-white/70 uppercase mb-4">
            Próximo passo
          </p>
          <h2 className="text-4xl font-bold mb-6">
            Vamos organizar suas vendas?
          </h2>
          <p className="text-lg mb-10 text-white/80 font-sans">
            Do estoque ao acerto, construímos sistemas que tiram o seu negócio do caderno e mostram o seu lucro de verdade.
          </p>
          <a
            href="https://wa.me/5518996653079?text=Olá, quero conhecer o sistema de gestão de vendas da Shinny Joias."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#7c3aed] font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-2xl"
          >
            Falar sobre o meu projeto <MessageCircle size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}