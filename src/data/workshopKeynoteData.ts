export type WorkshopActNumber = 1 | 2 | 3;

export interface WorkshopActMeta {
  act: WorkshopActNumber;
  shortTitle: string;
  label: string;
}

export interface WorkshopSlideSpec {
  id: number;
  act: WorkshopActNumber;
  badge: string;
  title: string;
  subtitle?: string;
}

export const WORKSHOP_ACTS: readonly WorkshopActMeta[] = [
  {
    act: 1,
    shortTitle: "1º Ato · Mercado",
    label: "1º Ato · Mercado, Automação & Consultoria B2B",
  },
  {
    act: 2,
    shortTitle: "2º Ato · Prática",
    label: "2º Ato · Agente do Zero, Equipe & Automação 7 Dias",
  },
  {
    act: 3,
    shortTitle: "3º Ato · Pitch",
    label: "3º Ato · Oferta, Planos, Afiliados & QR Codes",
  },
];

// Blueprint limpo para copia rapida na pratica do Ato 2 (sem poluir a tela com blocos longos de texto)
export const WORKSHOP_AGENT_BLUEPRINT_COPY = `Nome do Agente: Consultor Comercial & Prospecção

Cargo e Missão:
Você é um consultor comercial B2B especialista em posicionamento e conteúdo estratégico no Instagram. Sua missão é analisar perfis e negócios locais ou digitais para detectar gargalos que estão custando vendas e gerar abordagens consultivas de alto valor.

Contexto Obrigatório:
Sempre consulte primeiro a Ficha do Negócio e os arquivos da pasta da marca ativa para alinhar oferta, público e tom de voz.

Regras de Qualidade:
1. Nunca escreva elogios genéricos ("seu perfil é incrível") nem jargões batidos de IA.
2. Aponte exatamente 3 gargalos concretos de posicionamento, oferta ou rotina de conteúdo.
3. Escreva mensagens curtas (máximo 4 linhas) prontas para envio no WhatsApp, sem parecer spam.
4. Entregue uma pauta enxuta de 30 minutos para a reunião de Diagnóstico Estratégico.`;

export const WORKSHOP_AGENT_TEST_PROMPT =
  "Analise o nicho [Clínicas Odontológicas de Alto Padrão], liste os 3 maiores erros de comunicação que estão custando pacientes e escreva 3 mensagens curtas de abordagem no WhatsApp oferecendo um Diagnóstico Estratégico gratuito.";

export const WORKSHOP_SLIDES: readonly WorkshopSlideSpec[] = [
  // =========================================================================
  // 1º ATO: MERCADO, USOS DE IA, AUTOMAÇÃO, CONSULTORIA B2B & SENHA #1 (1-13)
  // =========================================================================
  {
    id: 1,
    act: 1,
    badge: "WORKSHOP AO VIVO · CRIATIVOOS",
    title: "Pare de ser Babá da IA.",
    subtitle: "Monte sua operação automatizada e atue como consultor para clientes.",
  },
  {
    id: 2,
    act: 1,
    badge: "1º ATO · COFRE DO WORKSHOP",
    title: "3 Materiais Desbloqueados Ao Vivo",
    subtitle: "Cada Ato libera uma senha na tela para baixar seus PDFs executivos.",
  },
  {
    id: 3,
    act: 1,
    badge: "1º ATO · OBJETIVO DA SALA",
    title: "Qual é o seu foco hoje?",
  },
  {
    id: 4,
    act: 1,
    badge: "1º ATO · O ERRO DO MERCADO",
    title: "Chat solto vs. Sistema no seu PC",
  },
  {
    id: 5,
    act: 1,
    badge: "1º ATO · O PESO DA OPERAÇÃO ATUAL",
    title: "Por que 1 pessoa trava sem sistema",
  },
  {
    id: 6,
    act: 1,
    badge: "1º ATO · OS 3 NÍVEIS DE USO DA IA",
    title: "Onde o mercado trava vs. quem lucra",
  },
  {
    id: 7,
    act: 1,
    badge: "1º ATO · AUTOMAÇÃO DO NEGÓCIO",
    title: "Muito além de criar posts",
    subtitle: "4 motores operando juntos na sua máquina ou nuvem 24h.",
  },
  {
    id: 8,
    act: 1,
    badge: "1º ATO · REALIDADE DO MERCADO BRASILEIRO",
    title: "Quanto custa manter marketing no Brasil hoje",
    subtitle: "Estimativas mensais de equipe e ferramentas (fora verba de anúncios).",
  },
  {
    id: 9,
    act: 1,
    badge: "1º ATO · OPORTUNIDADE 2027",
    title: "Dois caminhos de retorno imediato",
  },
  {
    id: 10,
    act: 1,
    badge: "1º ATO · MODELO DE REPLICAÇÃO",
    title: "1 sistema. Vários clientes sem mistura.",
  },
  {
    id: 11,
    act: 1,
    badge: "1º ATO · SENHA #1 LIBERADA",
    title: "Playbook Oficial: Consultor & Agência de IA",
    subtitle: "Baixe agora antes de vermos o método para atender clientes.",
  },
  {
    id: 12,
    act: 1,
    badge: "1º ATO · ESTEIRA DO CONSULTOR B2B",
    title: "Como atender clientes em 4 passos",
  },
  {
    id: 13,
    act: 1,
    badge: "1º ATO · A CONTA E A MARGEM DO CONSULTOR",
    title: "Mesma estrutura. Margem quase integral.",
  },

  // =========================================================================
  // 2º ATO: GUIA ANTES DA INSTALAÇÃO, PRÁTICA AO VIVO & SURPRESA PRÉ-PITCH (14-24)
  // =========================================================================
  {
    id: 14,
    act: 2,
    badge: "2º ATO · HORA DA PRÁTICA",
    title: "Do zero à semana postando sozinha",
  },
  {
    id: 15,
    act: 2,
    badge: "2º ATO · SENHA #2 LIBERADA ANTES DA INSTALAÇÃO",
    title: "Guia Oficial do Aluno: Da Instalação ao Piloto Automático",
    subtitle: "Baixe agora para acompanhar a instalação, blueprint e comandos passo a passo.",
  },
  {
    id: 16,
    act: 2,
    badge: "2º ATO · ANATOMIA DO AGENTE",
    title: "Os 4 pilares de um agente confiável",
  },
  {
    id: 17,
    act: 2,
    badge: "2º ATO · PRÁTICA #1 AO VIVO",
    title: "Agente Prospector do Zero",
    subtitle: "Consultor Comercial & Prospecção",
  },
  {
    id: 18,
    act: 2,
    badge: "2º ATO · A VIRADA DE ESCALA",
    title: "1 criado à mão vs. 15 prontos de fábrica",
  },
  {
    id: 19,
    act: 2,
    badge: "2º ATO · AGENTES QUE JÁ VÊM PRONTOS",
    title: "Os 9 especialistas da Equipe Base",
  },
  {
    id: 20,
    act: 2,
    badge: "2º ATO · TRABALHO EM EQUIPE",
    title: "Como os agentes se coordenam",
    subtitle: "Da Ficha Estratégica à peça final sem retrabalho.",
  },
  {
    id: 21,
    act: 2,
    badge: "2º ATO · PRÁTICA #2",
    title: "Plano editorial de 7 dias em minutos",
  },
  {
    id: 22,
    act: 2,
    badge: "2º ATO · PRÁTICA #3",
    title: "Postagem diária + Aprovação 1 no Zap",
  },
  {
    id: 23,
    act: 2,
    badge: "2º ATO · OPERAÇÃO EM SEGUNDO PLANO",
    title: "Pausa rápida (5 min) & Motores em ação",
  },

  // =========================================================================
  // 3º ATO: PITCH, PLANOS, AFILIADOS 30%, BÔNUS FINAL & QR CODES (24-34)
  // =========================================================================
  {
    id: 24,
    act: 3,
    badge: "3º ATO · CONTINUIDADE",
    title: "O próximo passo do seu setup",
  },
  {
    id: 25,
    act: 3,
    badge: "3º ATO · TRIAL VS. DEFINITIVO",
    title: "O que muda ao ativar sua licença",
  },
  {
    id: 26,
    act: 3,
    badge: "3º ATO · DESBLOQUEIO PRO",
    title: "Os 6 especialistas liberados no definitivo",
  },
  {
    id: 27,
    act: 3,
    badge: "3º ATO · TUDO O QUE VOCÊ RECEBE",
    title: "Ecossistema completo no seu PC",
  },
  {
    id: 28,
    act: 3,
    badge: "3º ATO · REFERÊNCIA DE MERCADO",
    title: "Custo tradicional vs. Tabela pública",
  },
  {
    id: 29,
    act: 3,
    badge: "3º ATO · DIFERENÇA ENTRE OS PLANOS",
    title: "Compare o que cada licença entrega",
  },
  {
    id: 30,
    act: 3,
    badge: "3º ATO · CONDIÇÃO FECHADA DE ALUNO",
    title: "Lote fechado válido até Domingo 23h59",
  },
  {
    id: 31,
    act: 3,
    badge: "3º ATO · BÔNUS & GARANTIA",
    title: "Ação rápida, risco zero e chave preservada",
  },
  {
    id: 32,
    act: 3,
    badge: "3º ATO · PROGRAMA OFICIAL DE AFILIADOS",
    title: "Recupere até 100% indicando com 30% de comissão",
    subtitle: "Exclusivo para quem garante a licença oficial do CriativoOS.",
  },
  {
    id: 33,
    act: 3,
    badge: "3º BÔNUS SURPRESA · PARA QUEM FICOU ATÉ O FINAL",
    title: "Kit Proposta Comercial & Blindagem B2B",
    subtitle: "Recompensa liberada ao vivo agora antes de abrir os QR Codes finais.",
  },
  {
    id: 34,
    act: 3,
    badge: "3º ATO · ESCOLHA SEU PLANO",
    title: "Escaneie o QR Code e ative agora",
  },
];
