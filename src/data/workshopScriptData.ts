import type { WorkshopActNumber } from "./workshopKeynoteData";

export interface WorkshopScriptBlock {
  slideId: number;
  act: WorkshopActNumber;
  timeSlot: string;
  slideTitle: string;
  stageDirection: string;
  chatAction?: string;
  spokenText: string;
}

export interface WorkshopObjectionItem {
  objection: string;
  answer: string;
  highlight?: string;
}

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

export const WORKSHOP_SCRIPT_BLOCKS: readonly WorkshopScriptBlock[] = [
  // 1º ATO
  {
    slideId: 1,
    act: 1,
    timeSlot: "09h00 - 09h04",
    slideTitle: "Capa: Pare de ser Babá da IA",
    stageDirection: "[TELA DE ABERTURA: Deixe a sala entrar com trilha leve e mostre os 3 Atos do dia.]",
    spokenText:
      "Bom dia, pessoal! Hoje é dia de sair do modo conversa solta no ChatGPT para colocar uma operação inteira rodando no seu computador, em 3 atos claros: primeiro vamos entender mercado e como replicar para clientes como consultor, depois vamos construir na prática do agente ao conteúdo automático de 7 dias, e no final abro a condição fechada de aluno para quem quiser manter tudo definitivo.",
  },
  {
    slideId: 2,
    act: 1,
    timeSlot: "09h04 - 09h08",
    slideTitle: "Enquete: Qual é o seu foco hoje?",
    stageDirection: "[INTERAÇÃO: Peça 1, 2 ou 3 no chat e clique nos cards conforme a maioria responde.]",
    chatAction: "Pedir no chat: 1 = Meu Negócio | 2 = Clientes/Agência | 3 = Os Dois",
    spokenText:
      "Antes de abrir o programa, digita aqui no chat: 1 se você veio automatizar o seu próprio negócio, 2 se quer usar IA para atender clientes como consultor ou agência, ou 3 se quer os dois. Vou ler em voz alta para calibrar os exemplos exatamente para a nossa sala.",
  },
  {
    slideId: 3,
    act: 1,
    timeSlot: "09h08 - 09h14",
    slideTitle: "Chat Solto (Babá da IA) vs. Sistema no PC",
    stageDirection: "[PAUSA EMOCIONAL: Olhe para a câmera e descreva a rotina real de 10 abas abertas.]",
    spokenText:
      "Quem aqui já assinou ferramenta de IA, abriu dez abas, pediu texto num chat, copiou pro Canva, caçou foto sem o próprio rosto e colou na planilha? O seu cargo hoje não é dono de negócio com IA: você virou babá de um estagiário sem memória. No CriativoOS você muda a arquitetura: coloca um sistema instalado direto no computador com acesso às suas pastas, memória fixa da marca e rotina contínua.",
  },
  {
    slideId: 4,
    act: 1,
    timeSlot: "09h14 - 09h20",
    slideTitle: "Os 3 Níveis de Uso da IA no Mercado",
    stageDirection: "[PROGRESSÃO: Aponte da esquerda (Curioso) até a direita (Operador de Sistema).]",
    spokenText:
      "Hoje existem três níveis de quem mexe com IA. O Nível 1 joga prompt solto e recebe texto genérico que todo mundo reconhece. O Nível 2 junta ferramentas soltas na mão, pagando várias assinaturas. O dinheiro e o tempo livre estão no Nível 3: operar sistemas com agentes especialistas integrados às suas pastas, aplicativos e WhatsApp.",
  },
  {
    slideId: 5,
    act: 1,
    timeSlot: "09h20 - 09h26",
    slideTitle: "Como Automatizar o Negócio Além de Posts",
    stageDirection: "[DESTAQUE OS 4 MOTORES: Deixe claro que não é apenas gerador de imagem.]",
    spokenText:
      "Prestem muita atenção: automatizar o negócio não é só gerar post bonitinho. Aqui temos quatro motores juntos: o Operador de Computador que abre pastas e atualiza planilhas locais, o Navegador Inteligente que pesquisa concorrentes e pausa quando pede login, mais de 253 aplicativos conectados sem taxa por execução e os 15 Criativos entregando no WhatsApp.",
  },
  {
    slideId: 6,
    act: 1,
    timeSlot: "09h26 - 09h32",
    slideTitle: "A Dupla Oportunidade: Economia ou Ticket B2B",
    stageDirection: "[OLHE PARA OS DOIS NÚMEROS GIGANTES NA TELA.]",
    spokenText:
      "Se você tem negócio próprio, essa estrutura economiza cerca de R$ 4.950 por mês entre social media, designer, editor e assinaturas gringas. Agora, se você quer atender empresas: os empresários querem IA rodando, mas não têm tempo de configurar. Quem entrega diagnóstico pronto, produção com rosto real e aprovação pelo WhatsApp fecha contratos de R$ 1.500 a R$ 3.500 por mês facilmente.",
  },
  {
    slideId: 7,
    act: 1,
    timeSlot: "09h32 - 09h37",
    slideTitle: "Replicação: 1 Sistema, Vários Clientes Isolados",
    stageDirection: "[APONTAR O DIAGRAMA CENTRAL -> PASTAS ISOLADAS.]",
    spokenText:
      "Como você replica isso para outros clientes sem virar bagunça? Dentro do CriativoOS cada empresa ganha um servidor ou pasta 100% isolada. A Ficha, as fotos reais, o tom de voz e o Instagram da clínica nunca encostam nos dados do escritório de advocacia ou da sua marca própria.",
  },
  {
    slideId: 8,
    act: 1,
    timeSlot: "09h37 - 09h42",
    slideTitle: "Esteira do Consultor de IA em 4 Passos",
    stageDirection: "[MOSTRE A SEQUÊNCIA DA ESQUERDA PARA A DIREITA.]",
    spokenText:
      "Na segunda-feira você já consegue aplicar essa esteira de 4 passos: senta 30 minutos com o empresário na Ficha Estratégica do Negócio e gera o PDF; roda o raio-x do mercado dele; gera a semana inteira de conteúdo com o rosto real dele; e coloca o cliente para responder apenas 1 no WhatsApp quando aprovar.",
  },
  {
    slideId: 9,
    act: 1,
    timeSlot: "09h42 - 09h48",
    slideTitle: "A Matemática do Consultor",
    stageDirection: "[DEIXE OS NÚMEROS RESPIRAREM: 1, 3 e 5 clientes.]",
    spokenText:
      "Olha a conta simples: com 1 único cliente pagando R$ 1.500/mês você já faz R$ 18.000 no ano. Com 3 clientes, R$ 54.000. Com 5 clientes, R$ 90.000 no ano operando do mesmo computador com a mesma esteira replicável. Agora vamos sair da teoria e abrir o programa na prática.",
  },

  // 2º ATO
  {
    slideId: 10,
    act: 2,
    timeSlot: "09h48 - 09h55",
    slideTitle: "Transição 2º Ato: Hora da Prática Ao Vivo",
    stageDirection: "[CHECK RÁPIDO: Confirme se todos estão com a chave Trial de 7 dias e IA gratuita ativa.]",
    chatAction: "Confirmar no chat quem já abriu o CriativoOS com o Passe Trial 7 dias ativo",
    spokenText:
      "Entramos no segundo ato: mão na massa. Primeiro confira se o seu CriativoOS já está aberto com o seu Passe de 7 dias e uma das 10 IAs gratuitas selecionada. Nós vamos cumprir exatamente esses quatro passos juntos agora: criar um agente do zero, entender a equipe pronta, coordenar a Ficha e planejar 7 dias deixando automático.",
  },
  {
    slideId: 11,
    act: 2,
    timeSlot: "09h55 - 10h03",
    slideTitle: "Os 4 Pilares de um Agente Profissional",
    stageDirection: "[EXPLICAR ANTES DE ABRIR A TELA DE CRIAÇÃO.]",
    spokenText:
      "Por que todo mundo erra criando agente? Porque escreve só 'aja como um especialista'. Um agente confiável precisa de 4 pilares definidos: Cargo e Missão com limites claros; Contexto fixo lendo a Ficha da marca; Regras de tom e o que nunca escrever; e quais Ferramentas e formato final ele precisa entregar.",
  },
  {
    slideId: 12,
    act: 2,
    timeSlot: "10h03 - 10h30",
    slideTitle: "Prática #1: Criando o Agente Prospector do Zero",
    stageDirection: "[PAUSA NOS SLIDES: Copie pelos botões do slide, cole no chat do Zoom e compartilhe o CriativoOS criando ao vivo!]",
    chatAction: "Enviar blueprint + prompt no chat; pedir para digitarem AGENTE PRONTO ao testar",
    spokenText:
      "Agora vou clicar aqui no slide em Copiar Blueprint e mandar para vocês no chat, e vou compartilhar minha tela dentro do CriativoOS criando o Consultor Comercial & Prospecção passo a passo com vocês. Vamos rodar o teste de diagnóstico ao vivo. Quem conseguir rodar na máquina digita AGENTE PRONTO no chat!",
  },
  {
    slideId: 13,
    act: 2,
    timeSlot: "10h30 - 10h35",
    slideTitle: "Contraste: 1 Agente à Mão vs. 15 Prontos de Fábrica",
    stageDirection: "[SEMENTE ESTRATÉGICA: Faça a turma sentir o valor da engenharia já pronta.]",
    spokenText:
      "Vocês sentiram agora o cuidado necessário para estruturar, dar regras e testar 1 único agente do zero? Pois é. Agora imaginem calibrar 15 especialistas diferentes: estrategista, copywriter, designer de carrossel, stories com zona segura, anúncios, diretor de vídeo e radar de concorrentes. No CriativoOS você já recebe essa equipe calibrada de fábrica.",
  },
  {
    slideId: 14,
    act: 2,
    timeSlot: "10h35 - 10h45",
    slideTitle: "Os 9 Especialistas da Equipe Base",
    stageDirection: "[APRESENTE BREVEMENTE CADA AVATAR E MOSTRE NO APP.]",
    spokenText:
      "Esses são os 9 criativos da Equipe Base que já estão destravados aí para vocês testarem hoje: da Estratégia e Copy até Carrosséis, Posts Individuais, Stories com área de respiro, Anúncios, Guardião da Marca, Publicador do Instagram e Analista de Resultados.",
  },
  {
    slideId: 15,
    act: 2,
    timeSlot: "10h45 - 11h00",
    slideTitle: "Trabalho em Equipe & Coordenação + Ficha do Negócio",
    stageDirection: "[PAUSA AO VIVO: Preencha/mostre criativoos.com.br/ficha-do-negocio e suba o PDF + 3 fotos + logo na pasta da marca.]",
    chatAction: "QR Code na tela para /ficha-do-negocio | Subir PDF + 3 fotos + logo na pasta",
    spokenText:
      "Como esses agentes trabalham em equipe sem você ficar colando coisa de um para outro? Tudo nasce na Ficha Estratégica do Negócio. Quando você sobe esse PDF e suas fotos reais na pasta da marca, o Estrategista lê e passa o bastão para o Copywriter, que entrega estruturado para os Designers e para o Publicador de forma coordenada.",
  },
  {
    slideId: 16,
    act: 2,
    timeSlot: "11h00 - 11h18",
    slideTitle: "Prática #2: Plano Editorial de 7 Dias ao Vivo",
    stageDirection: "[COMPARTILHE O CRIATIVOOS: Peça o plano de 7 dias e gere a primeira peça do Dia 1 ao vivo.]",
    spokenText:
      "Vamos rodar ao vivo agora na minha tela: com a Ficha conectada, eu peço o plano editorial completo dos próximos 7 dias. Reparem como cada dia tem um papel comercial diferente, do gancho de quebra de mito até prova e oferta direta, já com a arte e a legenda do Dia 1 prontas.",
  },
  {
    slideId: 17,
    act: 2,
    timeSlot: "11h18 - 11h38",
    slideTitle: "Prática #3: Postagem Automática Diária + Aprovação 1",
    stageDirection: "[TELA DIVIDIDA: Mostre o agendamento automático diário e responda '1' no WhatsApp ao vivo.]",
    chatAction: "Validar quem conectou o QR Code do WhatsApp e recebeu a prévia",
    spokenText:
      "E aqui acontece a automação completa: você deixa a rotina semanal agendada para rodar e publicar todo dia automaticamente pelo conector oficial do Instagram. Antes de ir para o ar, a prévia chega no seu WhatsApp e você só responde 1 para aprovar. Você não trabalha mais para a ferramenta.",
  },
  {
    slideId: 18,
    act: 2,
    timeSlot: "11h38 - 11h55",
    slideTitle: "Intervalo 15 min + Motores em Segundo Plano",
    stageDirection: "[CLIQUE EM INICIAR TIMER (15:00) E DISPARE G10-B NO GRUPO VIP. NA VOLTA, MOSTRAR OPERADOR DE PC, NAVEGADOR E NUVEM 24H.]",
    chatAction: "Disparar mensagem G10-B no Grupo VIP pedindo prints da tela rodando",
    spokenText:
      "Vamos fazer uma pausa de 15 minutos e quero todo mundo postando o print do CriativoOS rodando lá no Grupo VIP agora! Na volta eu elogio os prints ao vivo e abro a demonstração do Operador de PC, do Navegador Seguro e das rotinas rodando 24h na nuvem antes do nosso último ato.",
  },

  // 3º ATO
  {
    slideId: 19,
    act: 3,
    timeSlot: "11h55 - 12h02",
    slideTitle: "Transição 3º Ato: O Próximo Passo do Setup",
    stageDirection: "[MUDE A ENERGIA PARA DECISÃO MADURA E TRANSPARENTE.]",
    spokenText:
      "Chegamos ao terceiro e último ato. Até aqui você já criou um agente do zero, entendeu os 15 especialistas, gerou seu planejamento de 7 dias e viu como deixar a postagem automática com aprovação pelo WhatsApp. Agora precisamos resolver uma questão prática sobre o que acontece na próxima sexta-feira.",
  },
  {
    slideId: 20,
    act: 3,
    timeSlot: "12h02 - 12h08",
    slideTitle: "Passe Trial 7 Dias vs. Licença Definitiva",
    stageDirection: "[APONTAR O CONTRASTE ENTRE OS DOIS CARDS.]",
    spokenText:
      "Hoje vocês estão com o Passe Trial de 7 dias ativo: ele expira semana que vem, limita o uso a 2 marcas em modo base e mantém trancados os 6 especialistas mais avançados. Ao ativar a licença definitiva com o mesmo e-mail, tudo o que você construiu hoje continua salvo e destrava os recursos Pro.",
  },
  {
    slideId: 21,
    act: 3,
    timeSlot: "12h08 - 12h16",
    slideTitle: "Os 6 Especialistas Pro Liberados no Definitivo",
    stageDirection: "[MOSTRE EXEMPLOS REAIS NO APP ENQUANTO CITA OS 6: ROSTO REAL, CONCORRENTES, PDF E 3 REELS.]",
    spokenText:
      "Vejam o que estava com cadeado no Trial e faz toda diferença tanto para o seu negócio quanto para cobrar R$ 1.500+ de clientes: Consistência de Rosto Real preservado em qualquer cenário, Engenharia Reversa de Concorrentes, Diretor de Entregáveis PDF e os 3 Diretores completos para Vídeos Reels com legenda dinâmica.",
  },
  {
    slideId: 22,
    act: 3,
    timeSlot: "12h16 - 12h22",
    slideTitle: "Tudo O Que Você Recebe (Value Stack)",
    stageDirection: "[PASSE RÁPIDO PELOS 8 ITENS SEM LER DE FORMA ROBÓTICA.]",
    spokenText:
      "Esse é o pacote completo que fica na sua máquina: instalador nativo para Windows, Mac e Linux, 10 IAs gratuitas inclusas, Operador de PC e Navegador Seguro, mais de 253 apps sem custo por execução, equipe até 15 criativos, Área de Membros passo a passo, Comunidade Oficial e atualizador em 1 clique.",
  },
  {
    slideId: 23,
    act: 3,
    timeSlot: "12h22 - 12h28",
    slideTitle: "Ancoragem: Mercado Tradicional vs. Tabela Pública",
    stageDirection: "[CONSTRUA O CONTRASTE DE PREÇO COM CALMA.]",
    spokenText:
      "Montar isso fora custa facilmente mais de R$ 59.400 por ano entre social media, designer, editor de vídeo e ferramentas em dólar. E mesmo entrando direto no site criativoos.com.br depois do evento, os planos anuais públicos custam R$ 297, R$ 897 e R$ 997 por ano com renovação todo ano.",
  },
  {
    slideId: 24,
    act: 3,
    timeSlot: "12h28 - 12h35",
    slideTitle: "Diferença Clara Entre os 3 Planos",
    stageDirection: "[EXPLIQUE A TABELA LINHA POR LINHA PARA NÃO HAVER DÚVIDA DE ESCOLHA.]",
    spokenText:
      "Antes de mostrar os preços de aluno, olha exatamente a diferença técnica dos três planos para você escolher sem erro: o Individual atende 2 marcas em 2 PCs com os 9 Base; o Agência 10 vai a 10 marcas em 3 PCs com 12 Criativos, ainda anual; e o Agência Ilimitada libera clientes ilimitados, 5 PCs, nuvem 24h, todos os 15 criativos com Vídeos Reels e é VITALÍCIO.",
  },
  {
    slideId: 25,
    act: 3,
    timeSlot: "12h35 - 12h44",
    slideTitle: "Condição Fechada de Aluno + Decoy (+R$ 2,05/mês)",
    stageDirection: "[APONTE PARA A DIFERENÇA DE +R$ 2,05/MÊS ENTRE AGÊNCIA 10 E ILIMITADO VITALÍCIO.]",
    spokenText:
      "Como vocês investiram para estar aqui ao vivo hoje, liberei o lote fechado válido até amanhã, domingo, às 23h59: Individual a 12x de R$ 9,97 (com opção no checkout de +R$ 37 para Vitalício em 2 marcas), Agência 10 anual a 12x de R$ 18,20 e Agência Ilimitada VITALÍCIA a 12x de R$ 20,25 ou R$ 197 à vista. Olhem a conta: R$ 2,05 por mês separa um plano anual de 10 clientes do plano VITALÍCIO Ilimitado com Reels.",
  },
  {
    slideId: 26,
    act: 3,
    timeSlot: "12h44 - 12h50",
    slideTitle: "Bônus de Sábado + Garantia 7 Dias + Mesmo E-mail",
    stageDirection: "[REFORCE AS 2 URGÊNCIAS (HOJE 23H59 PARA O BÔNUS E DOMINGO 23H59 PARA O LOTE) E A REGRA DO E-MAIL.]",
    spokenText:
      "Quem fechar o Agência Ilimitada Vitalício ainda hoje até as 23h59 ganha também acesso à Sessão Coletiva Ao Vivo nesta quarta-feira, 09/12 às 20h, onde vou mostrar o setup de Nuvem 24h na VPS e multi-clientes. Você tem 7 dias de garantia incondicional e uma regra de ouro: compre com o mesmo e-mail do seu ingresso para sua chave Trial virar Vitalícia sem perder nada de hoje.",
  },
  {
    slideId: 27,
    act: 3,
    timeSlot: "12h50 - 13h15",
    slideTitle: "QR Codes Liberados & Tira-Dúvidas Ao Vivo",
    stageDirection: "[DISPARE G11 FIXADA NO GRUPO VIP! DEIXE OS 3 QR CODES NA TELA ENQUANTO RESPONDE A TABELA DE 10 OBJEÇÕES ABAIXO.]",
    chatAction: "Disparar G11 no Grupo VIP e dar boas-vindas em voz alta aos novos Vitalícios",
    spokenText:
      "Os 3 QR Codes estão liberados na tela! Pode apontar a câmera do celular ou clicar no link que acabei de soltar no Grupo VIP. Vou ficar aqui respondendo cada dúvida do chat ao vivo e dando boas-vindas para quem garantir a vaga hoje.",
  },
];
