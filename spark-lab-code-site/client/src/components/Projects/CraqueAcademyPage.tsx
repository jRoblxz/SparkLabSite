import {
  Users,
  ClipboardCheck,
  CalendarDays,
  Wallet,
  BarChart3,
  Globe,
} from "lucide-react";
import ShowcaseCasePage from "./ShowcaseCasePage";

const IMG = "/img/cases/craque";

export default function CraqueAcademyPage() {
  return (
    <ShowcaseCasePage
      slug="craque_academy"
      badge="Gestão de Escolinha de Futebol"
      title="Sua escolinha organizada"
      highlight="do campo ao caixa."
      intro="O Craque Academy reúne alunos, turmas, avaliações, agenda de campos e mensalidades em um só portal, com uma landing page própria para captar novas matrículas."
      heroImage={`${IMG}/dashboard.webp`}
      stats={[
        { value: "3", label: "Perfis de acesso" },
        { value: "1 clique", label: "Cobrança via WhatsApp" },
        { value: "24/7", label: "Reserva de campo online" },
      ]}
      problemTitle="Planilha, caderno e WhatsApp"
      problem="Fichas de alunos espalhadas, avaliações que ninguém consegue comparar, horários de campo que se chocam e mensalidades conferidas no extrato, uma a uma. O gestor gasta horas organizando e mesmo assim não sabe quem está em atraso."
      solutionTitle="Um portal para a escolinha inteira"
      solution="Cada aluno tem uma ficha com histórico e avaliações por atributo. As turmas geram a agenda automaticamente, os campos ociosos viram aluguel online com sinal no Pix e as mensalidades são geradas no mês com um clique, com lista de inadimplentes pronta para cobrar."
      screens={[
        {
          src: `${IMG}/dashboard.webp`,
          label: "Painel da escolinha",
          caption: "Visão geral com total de alunos, turmas ativas, média das avaliações, próximos treinos e os atletas mais bem avaliados.",
        },
        {
          src: `${IMG}/alunos.webp`,
          label: "Alunos",
          caption: "Cartões dos atletas com nota geral e posição, filtros por categoria (Sub-7 a Sub-20) e por situação financeira.",
        },
        {
          src: `${IMG}/ficha.webp`,
          label: "Ficha do aluno",
          caption: "Dados físicos, posições, responsáveis, turmas, histórico de avaliações e mensalidades do atleta em uma única tela.",
        },
        {
          src: `${IMG}/analise.webp`,
          label: "Análise de dados",
          caption: "Gráficos do elenco por categoria e por posição, com a média dos atributos avaliados pelos treinadores.",
        },
        {
          src: `${IMG}/mensalidades.webp`,
          label: "Mensalidades",
          caption: "Cobranças do mês com previsto, recebido e em atraso, baixa manual, isenções e exportação para planilha.",
        },
        {
          src: `${IMG}/calendario.webp`,
          label: "Calendário",
          caption: "Agenda semanal ou mensal com treinos e aluguéis por unidade e por campo, sem conflito de horário.",
        },
        {
          src: `${IMG}/turmas.webp`,
          label: "Turmas",
          caption: "Turmas por categoria com horários, treinador responsável e matrícula dos alunos.",
        },
        {
          src: `${IMG}/landing.webp`,
          label: "Landing page",
          caption: "Site público da escolinha com metodologia, turmas por idade e botão de aula experimental direto no WhatsApp.",
        },
      ]}
      features={[
        {
          icon: Users,
          title: "Gestão de alunos",
          description: "Cadastro completo com responsáveis, dados físicos, posições e situação financeira de cada atleta.",
        },
        {
          icon: ClipboardCheck,
          title: "Avaliações técnicas",
          description: "Treinadores avaliam atributos e o sistema calcula a nota geral, destaca os melhores e guarda o histórico.",
        },
        {
          icon: CalendarDays,
          title: "Agenda e campos",
          description: "Turmas geram os treinos na agenda. Horários livres viram aluguel online com reserva garantida por sinal no Pix.",
        },
        {
          icon: Wallet,
          title: "Mensalidades",
          description: "Cobranças geradas por plano, baixa, isenção, inadimplentes e mensagem de cobrança pronta para o WhatsApp.",
        },
        {
          icon: BarChart3,
          title: "Dados do elenco",
          description: "Painéis por categoria, posição e desempenho para decidir com dados, não só com o olho.",
        },
        {
          icon: Globe,
          title: "Presença digital",
          description: "Landing page própria para captar alunos e página de aluguel de campo aberta ao público.",
        },
      ]}
      ctaTitle="Quer isso na sua escolinha?"
      ctaText="Mostramos o sistema funcionando e adaptamos turmas, planos e unidades para a sua realidade."
      whatsappText="Olá, quero conhecer o sistema de gestão para escolinha de futebol."
    />
  );
}
