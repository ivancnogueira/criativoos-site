export type WorkshopBlockNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface WorkshopBlockMeta {
  block: WorkshopBlockNumber;
  shortTitle: string;
  timeRange: string;
  label: string;
}

export interface WorkshopSlideSpec {
  id: number;
  block: WorkshopBlockNumber;
  timeSlot: string;
  badge: string;
  title: string;
  subtitle: string;
  presenterCue: string;
  chatAction?: string;
}

export interface WorkshopObjectionItem {
  objection: string;
  answer: string;
  highlight?: string;
}

export const WORKSHOP_BLOCKS: readonly WorkshopBlockMeta[] = [
  {
    block: 1,
    shortTitle: "1. Abertura",
    timeRange: "09h00 - 09h30",
    label: "Bloco 1 · Abertura & Reposicionamento",
  },
  {
    block: 2,
    shortTitle: "2. Agente Zero",
    timeRange: "09h30 - 10h15",
    label: "Bloco 2 · Mão na Massa #1: Agente do Zero",
  },
  {
    block: 3,
    shortTitle: "3. Campanha",
    timeRange: "10h15 - 11h15",
    label: "Bloco 3 · Ficha, Campanha & WhatsApp",
  },
  {
    block: 4,
    shortTitle: "Intervalo",
    timeRange: "11h15 - 11h30",
    label: "Intervalo + Prova Social no Grupo",
  },
  {
    block: 5,
    shortTitle: "4. Modo Agência",
    timeRange: "11h30 - 12h15",
    label: "Bloco 4 · Modo Agência & Poderes Pro",
  },
  {
    block: 6,
    shortTitle: "5. Oferta & QR",
    timeRange: "12h15 - 13h15",
    label: "Blocos 5 & 6 · Pitch, QR Codes & Q&A",
  },
];

export const WORKSHOP_AGENT_BLUEPRINT = {
  name: "Consultor Comercial & Prospecção",
  role: "Analisar um perfil/negócio-alvo (ou ler a Ficha do Negócio), identificar 3 gargalos claros de posicionamento/conteúdo e escrever 1 abordagem personalizada de consultoria + pauta de reunião diagnóstica de 30 minutos.",
  rules: [
    "Cargo & Missão: Especialista B2B em diagnóstico comercial de perfis e funis locais.",
    "Contexto Fixo: Ler a Ficha do Negócio da pasta ativa antes de responder.",
    "Tom & Anti-padrões: Direto, consultivo, sem elogios vazios nem clichês de IA.",
    "Saída Estruturada: 3 gargalos objetivos + 3 abordagens curtas de WhatsApp + pauta de 30 min.",
  ],
  copyText: `Nome do Agente: Consultor Comercial & Prospecção

Cargo e Missão:
Você é um consultor comercial B2B especialista em posicionamento e conteúdo estratégico no Instagram. Sua missão é analisar perfis e negócios locais ou digitais para detectar gargalos que estão custando vendas e gerar abordagens consultivas de alto valor.

Contexto Obrigatório:
Sempre consulte primeiro a Ficha do Negócio e os arquivos da pasta da marca ativa para alinhar oferta, público e tom de voz.

Regras de Qualidade:
1. Nunca escreva elogios genéricos ("seu perfil é incrível") nem jargões batidos de IA.
2. Aponte exatamente 3 gargalos concretos de posicionamento, oferta ou rotina de conteúdo.
3. Escreva mensagens curtas (máximo 4 linhas) prontas para envio no WhatsApp, sem parecer spam.
4. Entregue uma pauta enxuta de 30 minutos para a reunião de Diagnóstico Estratégico.`,
} as const;

export const WORKSHOP_AGENT_TEST_PROMPT =
  "Analise o nicho [Clínicas Odontológicas de Alto Padrão / ou o seu próprio nicho], liste os 3 maiores erros de comunicação que estão custando pacientes e escreva 3 mensagens curtas de abordagem no WhatsApp oferecendo um Diagnóstico Estratégico gratuito.";

export const WORKSHOP_OBJECTIONS: readonly WorkshopObjectionItem[] = [
  {
    objection: "Vou perder o que configurei no Trial?",
    answer:
      "Não! Compre usando o MESMO E-MAIL do seu ingresso. Nossa atualização converte sua licença automaticamente para Vitalícia sem apagar suas pastas, marcas ou agentes.",
    highlight: "Mesmo e-mail = zero perda",
  },
  {
    objection: "Preciso gastar com API do ChatGPT/Claude todo mês?",
    answer:
      "Não é obrigatório. O CriativoOS já vem com 10 inteligências artificiais gratuitas inclusas. Se você já assina ChatGPT, Claude ou Gemini, pode conectar também sem pagar API separada.",
  },
  {
    objection: "Só tenho 1 negócio, vale a pena o Ilimitado?",
    answer:
      "Sim! No Individual Vitalício (R$ 97 + R$ 37) você paga R$ 134 e fica travado em 2 marcas. Por +R$ 63 (R$ 197) você ganha 5 PCs, Nuvem 24h e liberdade para abrir novos projetos ou atender clientes no futuro sem pagar nunca mais.",
    highlight: "Diferença única de +R$ 63",
  },
  {
    objection: "Meu PC não é gamer / é básico, roda?",
    answer:
      "Sim, o processamento pesado das IAs e geração de imagem roda via provedores/nuvem e o aplicativo é leve para Windows, Mac e Linux. Além disso, no Ilimitado você pode colocar em uma VPS 24h.",
  },
  {
    objection: "O Vitalício inclui atualizações futuras?",
    answer:
      "Sim, dentro da linha CriativoOS v1.x todas as melhorias, novos criativos e correções continuam chegando pelo atualizador automático em 1 clique.",
  },
  {
    objection: "Não sei nada de vendas, consigo usar para clientes?",
    answer:
      "Você usa a própria /ficha-do-negocio + o Agente Prospector que criamos hoje + o Gerador de Entregáveis PDF do Ilimitado. O próprio sistema gera o diagnóstico que vende por você.",
  },
  {
    objection: "Posso testar até sexta antes de decidir?",
    answer:
      "Pode! Seu Passe de 7 dias continua funcionando até sexta. Só seja transparente: o preço de R$ 197 com Vitalício encerra amanhã (domingo) às 23h59. Na sexta você pagaria R$ 997/ano sem vitalício, e hoje ainda tem 7 dias de garantia total.",
    highlight: "Encerra domingo 23h59",
  },
  {
    objection: "Funciona para Mac / Linux / Windows?",
    answer:
      "Sim, temos instalador nativo pronto para Windows (.exe), macOS (.dmg) e Linux (.AppImage).",
  },
  {
    objection: "Como recebo a chave após pagar?",
    answer:
      "Automático na hora! Pix ou cartão aprova, e em segundos chega no seu e-mail e WhatsApp com link de download, Área de Membros e Comunidade.",
  },
  {
    objection: "Posso parcelar no cartão?",
    answer:
      "Sim, em até 12x de R$ 20,25 no Agência Ilimitada Vitalício, menos de R$ 0,70 por dia.",
    highlight: "12x de R$ 20,25",
  },
];

export const WORKSHOP_SLIDES: readonly WorkshopSlideSpec[] = [
  {
    id: 1,
    block: 1,
    timeSlot: "09h00",
    badge: "WORKSHOP AO VIVO · SÁBADO 05/12 · 09H ÀS 13H15",
    title: "De Babá da IA para Uma Equipe de Agentes & Agência de IA no Seu PC",
    subtitle:
      "Hoje você vai instalar o CriativoOS, construir 1 agente do zero, transformar sua Ficha em campanha aprovada no WhatsApp e dominar o modelo de Agência Ilimitada.",
    presenterCue:
      "Cumprimente a turma, apresente o cronograma dos 6 blocos até 13h15 e crie expectativa para o momento mão na massa.",
    chatAction: "Boas-vindas e preparação para o check-in da sala",
  },
  {
    id: 2,
    block: 1,
    timeSlot: "09h00 - 09h06",
    badge: "BLOCO 1 · CONTRATO DE SALA & PERFIL DA TURMA",
    title: "Quem veio automatizar o próprio negócio e quem quer faturar com clientes?",
    subtitle:
      "Digite 1, 2 ou 3 no chat do Zoom agora para calibrarmos os exemplos ao vivo de acordo com o objetivo da sala.",
    presenterCue:
      "Leia os números do chat em voz alta (1, 2 e 3) para validar publicamente a presença forte do perfil consultor/agência. Explique a regra do jogo até 13h15.",
    chatAction: "Pedir no chat: 1 = Meu Negócio | 2 = Clientes/Agência | 3 = Os Dois",
  },
  {
    id: 3,
    block: 1,
    timeSlot: "09h06 - 09h18",
    badge: "BLOCO 1 · A SÍNDROME DA 'BABÁ DA IA'",
    title: "Você não tem uma equipe de IA. Você virou Babá de um estagiário desmemoriado.",
    subtitle:
      "Abrir 10 abas, pedir texto no chat, copiar pro Canva, caçar foto e colar na planilha ainda coloca todo o trabalho braçal nas suas costas.",
    presenterCue:
      "Pergunte quem já se cansou de copiar e colar entre 10 abas. Contraste Chat de Prompt Solto vs. Sistema Operacional com Equipe no PC.",
  },
  {
    id: 4,
    block: 1,
    timeSlot: "09h18 - 09h30",
    badge: "BLOCO 1 · A DUPLA OPORTUNIDADE 2027",
    title: "Economize R$ 4.950/mês no seu negócio ou fature R$ 1.500 a R$ 3.500/mês por cliente",
    subtitle:
      "Empresários querem IA rodando, mas não têm tempo de configurar. Quem entrega dossiê PDF, conteúdo com rosto real e aprovação no WhatsApp atende 10 clientes com esforço de 1.",
    presenterCue:
      "Mostre os dois caminhos com números claros na tela. Reforce que o B2B é onde a Licença Agência Ilimitada se paga já no primeiro cliente.",
  },
  {
    id: 5,
    block: 2,
    timeSlot: "09h30 - 09h38",
    badge: "BLOCO 2 · CONFERÊNCIA DE AMBIENTE & PASSE TRIAL 7 DIAS",
    title: "Check rápido de ambiente: CriativoOS instalado, chave ativa e IA gratuita escolhida",
    subtitle:
      "Sem tela preta de terminal nem cartão em dólar: confira os 4 itens antes de criarmos nosso primeiro agente juntos do zero.",
    presenterCue:
      "Compartilhe o CriativoOS se alguém não fez o esquenta de sexta. Garanta que todos colaram a chave CRIA-IND-... do Trial e escolheram 1 das 10 IAs gratuitas.",
    chatAction: "Confirmar no chat quem já abriu a tela de criação de agentes",
  },
  {
    id: 6,
    block: 2,
    timeSlot: "09h38 - 09h45",
    badge: "BLOCO 2 · ANATOMIA DE UM AGENTE PROFISSIONAL",
    title: "Por que um prompt solto gera texto genérico e um Agente de verdade trabalha por você?",
    subtitle:
      "Todo especialista confiável exige 4 pilares estruturados antes de escrever uma linha ou acionar uma ferramenta.",
    presenterCue:
      "Explique cada um dos 4 pilares. Deixe o aluno perceber que calibrar 1 único agente de verdade exige critério, contexto e regras claras.",
  },
  {
    id: 7,
    block: 2,
    timeSlot: "09h45 - 10h15",
    badge: "BLOCO 2 · MÃO NA MASSA #1 AO VIVO",
    title: "Construindo do Zero: Agente Prospector & Diagnóstico Comercial",
    subtitle:
      "Copie a especificação e o comando de teste nos botões abaixo, rode na sua máquina e sinta na prática o trabalho de calibrar 1 agente vs. receber 15 prontos.",
    presenterCue:
      "Copie os textos para o chat do Zoom, crie o agente ao vivo no seu PC e rode o teste de clínicas odontológicas. Plante a semente: '1 único agente deu esse trabalho todo, imaginem 15 calibrados de fábrica!'",
    chatAction: "Pedir no chat: quem rodou o comando digita AGENTE PRONTO",
  },
  {
    id: 8,
    block: 3,
    timeSlot: "10h15 - 10h30",
    badge: "BLOCO 3 · MÃO NA MASSA #2: FICHA ESTRATÉGICA DO NEGÓCIO",
    title: "Deixe de responder genérico: conecte a Ficha do Negócio e 3 fotos reais",
    subtitle:
      "Acesse criativoos.com.br/ficha-do-negocio pelo QR Code, gere o Dossiê PDF da marca e suba na pasta do seu projeto com o logotipo.",
    presenterCue:
      "Destaque o gancho B2B da Ficha: na segunda-feira você senta 30 min com um empresário, preenche essa página, gera o PDF executivo e já parece agência de R$ 3.000/mês.",
    chatAction: "Subir PDF da Ficha + 3 fotos reais + logo na pasta da marca",
  },
  {
    id: 9,
    block: 3,
    timeSlot: "10h30 - 11h15",
    badge: "BLOCO 3 · DA FICHA PDF À APROVAÇÃO '1' NO WHATSAPP",
    title: "Plano de 7 dias, 1ª Arte/Carrossel com os 9 Base e resposta '1' no celular",
    subtitle:
      "Aqui acontece a virada real: seu sistema gera a pauta, monta a primeira peça com suas fotos e pede permissão no seu WhatsApp.",
    presenterCue:
      "Execute ao vivo: Ficha -> Plano 7 dias -> Peça do Dia 1 -> Envio no WhatsApp -> Responda '1' na tela dividida. Celebre o Momento Uau com a sala!",
    chatAction: "Validar quem gerou a 1ª peça e conectou o QR Code do WhatsApp",
  },
  {
    id: 10,
    block: 4,
    timeSlot: "11h15 - 11h30",
    badge: "INTERVALO OFICIAL · 15 MINUTOS · DESAFIO NO GRUPO VIP",
    title: "Pausa rápida de 15 min: poste o print da sua 1ª criação no Grupo VIP!",
    subtitle:
      "Na volta às 11h30: destrave o Operador de PC, Nuvem 24h e conheça os 6 Criativos Pro que estavam trancados no Passe Trial.",
    presenterCue:
      "Clique em Iniciar Timer na tela (15:00) e dispare a mensagem G10-B no Grupo VIP de Alunos. Volte elogiando 3 ou 4 prints ao vivo antes do Bloco 4.",
    chatAction: "Disparar mensagem G10-B no Grupo VIP de Alunos",
  },
  {
    id: 11,
    block: 5,
    timeSlot: "11h30 - 11h50",
    badge: "BLOCO 4 · PODERES OPERACIONAIS ALÉM DE CONTEÚDO",
    title: "Operador de Computador, Navegador com Pausa Segura, +253 Apps e Nuvem 24h",
    subtitle:
      "Enquanto ferramentas comuns param no texto, o CriativoOS abre pastas e planilhas locais, pesquisa na web com pausa antes de senhas e roda rotinas na VPS.",
    presenterCue:
      "Demonstre ao vivo no software: Operador mexendo em planilha, Navegador parando antes de login/2FA, lista de +253 apps e agendamento semanal 24h.",
  },
  {
    id: 12,
    block: 5,
    timeSlot: "11h50 - 12h05",
    badge: "BLOCO 4 · O QUE ESTÁ TRANCADO NO SEU PASSE TRIAL DE 7 DIAS",
    title: "Conheça os 6 Criativos Pro mais lucrativos (incluindo os 3 Diretores de Reels)",
    subtitle:
      "Rosto Real preservado, Raio-X de Concorrentes, Entregáveis PDF para clientes e 3 especialistas dedicados para vídeos Reels ficam com cadeado no Trial.",
    presenterCue:
      "Mostre exemplos reais na tela e frise: os 3 Diretores de Vídeos Reels existem exclusivamente na Licença Agência Ilimitada (ou no upgrade do Individual).",
  },
  {
    id: 13,
    block: 5,
    timeSlot: "12h05 - 12h15",
    badge: "BLOCO 4 · MODO AGÊNCIA MULTI-CLIENTES & A CONTA NA TELA",
    title: "Pastas 100% isoladas por cliente: 1 contrato paga a licença Vitalícia 7,5x no 1º mês",
    subtitle:
      "Alterne empresas sem misturar fotos, tom de voz ou senhas e entregue Ficha + Raio-X + 12 a 20 conteúdos/mês aprovados direto no WhatsApp.",
    presenterCue:
      "Alterne 2 marcas ao vivo no software. Faça a conta com calma: 1 cliente R$ 1.500/mês = R$ 18 mil/ano; 5 clientes = R$ 90 mil/ano.",
  },
  {
    id: 14,
    block: 6,
    timeSlot: "12h15 - 12h20",
    badge: "BLOCO 5 · A TRANSIÇÃO NATURAL DO SEU PASSE DE 7 DIAS",
    title: "O que acontece na próxima sexta-feira com tudo o que você configurou hoje?",
    subtitle:
      "Você tem uma decisão simples: manter seu setup intacto, destravar os 6 Criativos Pro e eliminar qualquer prazo de expiração agora.",
    presenterCue:
      "Lembre a turma do que já construíram hoje (1 agente, Ficha PDF, campanha no WhatsApp). Explique que usar o mesmo e-mail converte a chave Trial sem perder nada.",
  },
  {
    id: 15,
    block: 6,
    timeSlot: "12h20 - 12h27",
    badge: "BLOCO 5 · ANCORAGEM DE MERCADO VS. TABELA OFICIAL PÚBLICA",
    title: "Fora daqui custa R$ 59.400+/ano em equipe ou até R$ 997/ano no site público",
    subtitle:
      "Veja o custo de montar essa estrutura fora do CriativoOS e a tabela anual que qualquer visitante encontra hoje em criativoos.com.br.",
    presenterCue:
      "Passe pelos números tradicionais (R$ 59.400+/ano) e apresente os valores oficiais anuais do site (R$ 297, R$ 897 e R$ 997) antes de abrir a condição de aluno.",
  },
  {
    id: 16,
    block: 6,
    timeSlot: "12h27 - 12h36",
    badge: "BLOCO 5 · CONDIÇÃO FECHADA DE ALUNO · LOTE VIRADA 2027 (ATÉ DOMINGO 23H59)",
    title: "Agência Ilimitada VITALÍCIA por 12x de R$ 20,25 ou R$ 197 à vista",
    subtitle:
      "Compare as 3 opções exclusivas para quem está no Workshop: apenas +R$ 2,05/mês (R$ 20 à vista) acima do Agência 10 anual para levar Vitalício + Clientes Ilimitados + Reels.",
    presenterCue:
      "Foque no Decoy (+R$ 2,05/mês entre Agência 10 anual e Ilimitada Vitalícia). Mencione que no Individual há opção no checkout de +R$ 37 para virar Vitalício + 15 criativos (2 marcas).",
  },
  {
    id: 17,
    block: 6,
    timeSlot: "12h36 - 12h42",
    badge: "BLOCO 5 · PACOTE COMPLETO + BÔNUS EXCLUSIVO DE SÁBADO ATÉ 23H59",
    title: "Tudo o Que Você Desbloqueia Hoje + Sessão Ao Vivo de Nuvem 24h & Agência (09/12)",
    subtitle:
      "Quem fechar a Licença Agência Ilimitada Vitalícia hoje até as 23h59 entra na Sessão Coletiva de Quarta-Feira (09/12 às 20h) de VPS 24h e setup multi-clientes.",
    presenterCue:
      "Leia os 8 itens do pacote + destaque o Bônus de Sábado (09/12 às 20h). Aponte para o QR Code direto do Ilimitado Vitalício já visível no card à direita.",
  },
  {
    id: 18,
    block: 6,
    timeSlot: "12h42 - 12h45",
    badge: "BLOCO 5 · RISCO ZERO + MIGRAÇÃO AUTOMÁTICA DO TRIAL",
    title: "7 dias de garantia total, Área de Membros completa e upgrade automático no mesmo e-mail",
    subtitle:
      "Compre com o mesmo e-mail do seu ingresso para sua licença Trial virar Vitalícia na hora sem perder nenhuma pasta, foto ou agente criado hoje.",
    presenterCue:
      "Quebre o medo final: 7 dias de garantia incondicional, aulas gravadas passo a passo, Comunidade Oficial e conversão automática sem retrabalho.",
  },
  {
    id: 19,
    block: 6,
    timeSlot: "12h45 - 13h15",
    badge: "BLOCOS 5 & 6 · CHECKOUT LIBERADO · APONTE A CÂMERA DO CELULAR",
    title: "Escaneie o QR Code do Seu Plano e Converta Sua Chave Agora",
    subtitle:
      "Condição Fechada de Aluno válida até amanhã (Domingo 06/12 às 23h59). Garanta hoje até 23h59 para levar também a Sessão Ao Vivo de Nuvem 24h na quarta (09/12).",
    presenterCue:
      "Dispare a mensagem G11 fixada no Grupo VIP. Deixe os 3 QR Codes na tela em largura total enquanto confirma as compras ao vivo pelo nome!",
    chatAction: "Disparar G11 fixada no Grupo VIP e celebrar compradores ao vivo",
  },
  {
    id: 20,
    block: 6,
    timeSlot: "12h45 - 13h15",
    badge: "BLOCO 6 · TIRA-DÚVIDAS AO VIVO & BOAS-VINDAS AOS NOVOS VITALÍCIOS",
    title: "Respostas Rápidas das 6 Principais Dúvidas Enquanto Você Finaliza Sua Vaga",
    subtitle:
      "Ficou alguma dúvida técnica, de API, de instalação ou de cobrança para clientes? Mande no chat ou escaneie o QR Code à direita para destravar o Ilimitado Vitalício.",
    presenterCue:
      "Use esta tela durante o Q&A final (ou abra a aba '10 Objeções' nas Notas 'N'). Dê boas-vindas em voz alta a cada aluno novo no Ilimitado Vitalício!",
    chatAction: "Responder dúvidas no chat e ler nomes de quem confirmou",
  },
];
