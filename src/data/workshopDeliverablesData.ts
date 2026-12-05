export interface WorkshopDeliverableItem {
  id: "playbook-consultor" | "guia-aluno" | "kit-proposta-b2b";
  orderLabel: string;
  actBadge: string;
  isSurprise?: boolean;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly string[];
  avatar: string;
  pdfHref: string;
  fileName: string;
  fileLabel: string;
  password: string;
  hint: string;
}

export const WORKSHOP_DELIVERABLES: readonly WorkshopDeliverableItem[] = [
  {
    id: "playbook-consultor",
    orderLabel: "MATERIAL 01 · 1º ATO",
    actBadge: "CONSULTOR & AGÊNCIA B2B",
    title: "Playbook Oficial: Consultor & Agência de IA",
    subtitle: "Manual Executivo · Mercado Brasil 2026/2027",
    description:
      "Benchmarks reais de custos de marketing no Brasil, roteiro minuto a minuto da Call Diagnóstica de 30 minutos, 3 pacotes B2B de R$ 1.200 a R$ 6.000/mês, 5 scripts de prospecção, quebra das 5 objeções mais comuns, onboarding de 14 dias e SLAs anti-churn.",
    highlights: [
      "Custos no Brasil (1 CLT ~R$ 4.900/mês, PMEs e digital) vs. operação em pastas isoladas",
      "Roteiro completo da Call de 30 min com 5 Perguntas de Ouro que criam urgência",
      "5 Scripts WhatsApp + Quebra das 5 Objeções + Estrutura de Relatório Mensal Anti-Churn",
    ],
    avatar: "/images/hero-cyber-operator-v2.png",
    pdfHref: "/entregaveis/Playbook-Consultor-e-Agencia-de-IA-CriativoOS.pdf",
    fileName: "Playbook-Consultor-e-Agencia-de-IA-CriativoOS.pdf",
    fileLabel: "PDF Cinematográfico · 8 Páginas A4",
    password: "CONSULTOR2027",
    hint: "Senha revelada ao vivo no meio do 1º Ato (Slide 11), antes do passo a passo de como atender clientes.",
  },
  {
    id: "guia-aluno",
    orderLabel: "MATERIAL 02 · INÍCIO DO 2º ATO",
    actBadge: "PRÁTICA & PILOTO AUTOMÁTICO",
    title: "Guia Oficial do Aluno: Da Instalação ao Piloto Automático",
    subtitle: "Manual Prático de Sala · Passe Trial 7 Dias",
    description:
      "Checklist pré-voo em 4 cliques, anatomia dos 4 pilares de um agente confiável, blueprint e comando de teste do Agente Prospector criado ao vivo, mapa dos 9 especialistas base, fluxo de 7 dias com aprovação respondendo '1' no WhatsApp e comparativo de planos.",
    highlights: [
      "Checklist Windows, Mac e Linux + ativação com e-mail e chave CRIA-WKS7",
      "Blueprint completo para copiar e criar o Consultor Comercial & Prospecção",
      "Comandos exatos para gerar o Plano Editorial de 7 Dias e aprovar respondendo 1",
    ],
    avatar: "/images/avatars/estrategista.png",
    pdfHref: "/entregaveis/Guia-do-Aluno-Workshop-CriativoOS.pdf",
    fileName: "Guia-do-Aluno-Workshop-CriativoOS.pdf",
    fileLabel: "PDF Prático · 5 Páginas A4",
    password: "AGENTE7DIAS",
    hint: "Senha revelada ao vivo no início do 2º Ato (Slide 15), antes da instalação e criação do agente.",
  },
  {
    id: "kit-proposta-b2b",
    orderLabel: "MATERIAL 03 · BÔNUS FINAL",
    actBadge: "PARA QUEM FICAR ATÉ O FIM",
    isSurprise: true,
    title: "Kit Proposta Comercial & Blindagem Contratual B2B",
    subtitle: "Proposta + SLAs + Cláusulas Brasil/LGPD + Prompt Mestre",
    description:
      "Bônus surpresa liberado no encerramento para quem fica até o final: modelo de Proposta Comercial B2B pronto com ancoragem financeira, termos de escopo e limite de revisões, cláusulas essenciais de contrato e LGPD no Brasil e Prompt Mestre para gerar propostas em 2 minutos.",
    highlights: [
      "Carta-Proposta em 1 página com ancoragem CLT (~R$ 4.900/mês) e 3 opções de pacote",
      "Blindagem jurídica prática: LGPD, revisão humana (HITL) e limite de alterações",
      "Prompt Mestre para copiar no CriativoOS e gerar propostas sob medida a partir da Ficha PDF",
    ],
    avatar: "/images/avatars/diretor_entregaveis.png",
    pdfHref: "/entregaveis/Kit-Proposta-Comercial-B2B-CriativoOS.pdf",
    fileName: "Kit-Proposta-Comercial-B2B-CriativoOS.pdf",
    fileLabel: "PDF Executivo · 5 Páginas A4",
    password: "PROPOSTAB2B",
    hint: "Senha revelada ao vivo no final do 3º Ato (Slide 33), logo antes dos QR Codes.",
  },
];
