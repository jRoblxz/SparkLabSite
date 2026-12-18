import {
  CalendarRange,
  CheckCircle2,
  CreditCard,
  Gift,
  BookOpen,
  ShoppingBag,
} from "lucide-react";
import ShowcaseCasePage from "./ShowcaseCasePage";

const IMG = "/img/cases/pacerun";

export default function PaceRunPage() {
  return (
    <ShowcaseCasePage
      slug="pacerun"
      badge="Plataforma para Assessoria Esportiva"
      title="Planilha, pagamento e aluno"
      highlight="no mesmo lugar."
      intro="O PaceRun substitui a planilha semanal enviada no WhatsApp e a conferência manual de Pix: o treinador monta os treinos, o aluno acompanha pelo celular e paga sozinho."
      heroImage={`${IMG}/dashboard.webp`}
      stats={[
        { value: "1 clique", label: "Copiar semana anterior" },
        { value: "Pix/Cartão", label: "Pagamento automático" },
        { value: "100%", label: "Mobile para o aluno" },
      ]}
      problemTitle="O treinador virou digitador"
      problem="Toda semana, uma planilha individual por aluno enviada no WhatsApp. Sem saber quem treinou de verdade, conferindo Pix no extrato e correndo atrás de quem esqueceu de pagar."
      solutionTitle="A assessoria no piloto automático"
      solution="O treinador monta a semana de cada aluno em minutos (ou copia a anterior) e vê o percentual de treinos cumpridos. O aluno se inscreve pela landing page, assina no cartão ou paga Pix, e a baixa acontece sozinha. Indicações viram pontos e recompensas."
      screens={[
        {
          src: `${IMG}/dashboard.webp`,
          label: "Painel",
          caption: "Alunos ativos, em dia e atrasados, percentual de treinos cumpridos na semana e quem ainda está sem treino montado.",
        },
        {
          src: `${IMG}/treinos.webp`,
          label: "Montar semana",
          caption: "Editor de treinos dia a dia por aluno: tipo, distância, tempo e intensidade, com botão para copiar a semana anterior.",
        },
        {
          src: `${IMG}/alunos.webp`,
          label: "Alunos",
          caption: "Lista de alunos com plano, forma de pagamento e situação, com acesso rápido à ficha e ao histórico.",
        },
        {
          src: `${IMG}/mensalidades.webp`,
          label: "Mensalidades",
          caption: "Cobranças do mês, recebidos, atrasados e o repasse da taxa da plataforma calculado automaticamente.",
        },
        {
          src: `${IMG}/indicacoes.webp`,
          label: "Indicações",
          caption: "Programa de indicação: cada aluno tem seu link, ganha pontos quando o indicado paga e aparece no ranking.",
        },
        {
          src: `${IMG}/planos.webp`,
          label: "Planos",
          caption: "Planos com valor do treinador e taxa da plataforma separados, prontos para a assinatura recorrente.",
        },
        {
          src: `${IMG}/landing.webp`,
          label: "Landing page",
          caption: "Site público com planos, locais e horários dos treinos em grupo e inscrição com pagamento na hora.",
        },
      ]}
      mobileTitle="O app do aluno"
      mobileText="O aluno vê o treino do dia, marca como feito, comenta, paga a mensalidade e indica amigos, tudo pelo celular."
      mobileScreens={[
        { src: `${IMG}/app_inicio.webp`, label: "Treino de hoje" },
        { src: `${IMG}/app_treinos.webp`, label: "Semana de treinos" },
        { src: `${IMG}/app_indicar.webp`, label: "Indique e ganhe" },
      ]}
      features={[
        {
          icon: CalendarRange,
          title: "Treinos individuais",
          description: "Semana montada por aluno, dia a dia, com cópia da semana anterior para não perder tempo.",
        },
        {
          icon: CheckCircle2,
          title: "Cumprimento",
          description: "O aluno marca o treino como feito e comenta. O treinador vê quem cumpriu e ajusta a rota.",
        },
        {
          icon: CreditCard,
          title: "Pagamento sozinho",
          description: "Assinatura recorrente no cartão ou Pix avulso, com baixa automática confirmada no gateway.",
        },
        {
          icon: Gift,
          title: "Indicação com pontos",
          description: "Link de indicação, pontos na 1ª mensalidade do indicado, recompensas e ranking.",
        },
        {
          icon: BookOpen,
          title: "Conteúdos",
          description: "Guias de nutrição e materiais em texto ou PDF disponíveis na área do aluno.",
        },
        {
          icon: ShoppingBag,
          title: "Loja vitrine",
          description: "Produtos da assessoria com foto e preço e pedido direto pelo WhatsApp.",
        },
      ]}
      ctaTitle="Sua assessoria merece uma plataforma"
      ctaText="Veja o PaceRun funcionando e descubra como liberar suas horas da planilha para treinar mais gente."
      whatsappText="Olá, quero conhecer a plataforma para assessoria esportiva."
    />
  );
}
