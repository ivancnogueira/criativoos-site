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
      "Você usa a própria /ficha-do-negocio + o Agente Prospector que criamos hoje + o Kit Proposta Comercial B2B que desbloqueamos agora há pouco + o Gerador de Entregáveis PDF do Ilimitado. O próprio sistema gera o diagnóstico que vende por você.",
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
      "Sim, em até 12x de R$ 21,32 no Agência Ilimitada Vitalício, cerca de R$ 0,70 por dia.",
    highlight: "12x de R$ 21,32",
  },
];

export const WORKSHOP_SCRIPT_BLOCKS: readonly WorkshopScriptBlock[] = [
  // 1º ATO (1-13)
  {
    slideId: 1,
    act: 1,
    timeSlot: "09h00 - 09h02",
    slideTitle: "Capa: Pare de ser Babá da IA",
    stageDirection: "[TELA DE ABERTURA: Deixe a sala entrar com trilha leve e mostre os 3 Atos do dia.]",
    spokenText:
      "Bom dia, pessoal! Hoje é dia de sair do modo conversa solta no ChatGPT para colocar uma operação inteira rodando no seu computador, em 3 atos claros: primeiro vamos olhar o mercado real no Brasil e como replicar para clientes como consultor, depois vamos construir na prática do agente ao conteúdo automático de 7 dias, e no final abro a condição fechada de aluno.",
  },
  {
    slideId: 2,
    act: 1,
    timeSlot: "09h02 - 09h05",
    slideTitle: "Cofre do Workshop: 3 Materiais Desbloqueados Ao Vivo",
    stageDirection: "[AVISO INICIAL: Mostre o QR Code de /entregaveis-workshop e explique a dinâmica das 3 senhas sem revelar ainda.]",
    chatAction: "Enviar https://criativoos.com.br/entregaveis-workshop no chat para deixarem aberto",
    spokenText:
      "Antes de entrar no conteúdo, prestem atenção nisso: eu preparei três materiais executivos densos para vocês saírem com tudo pronto depois da aula. Os links ficam dentro desse Cofre em criativoos.com.br/entregaveis-workshop, mas cada arquivo abre com uma senha revelada ao vivo. No 1º Ato entrego o Playbook de Consultor & Agência B2B; no início do 2º Ato entrego o Guia Prático do Aluno; e o terceiro bônus surpresa eu só vou liberar no finalzinho da aula, logo antes da abertura dos QR Codes, para premiar quem ficar comigo até o final! Deixem o link aberto!",
  },
  {
    slideId: 3,
    act: 1,
    timeSlot: "09h05 - 09h08",
    slideTitle: "Enquete: Qual é o seu foco hoje?",
    stageDirection: "[INTERAÇÃO: Peça 1, 2 ou 3 no chat e clique nos cards conforme a maioria responde.]",
    chatAction: "Pedir no chat: 1 = Meu Negócio | 2 = Clientes/Agência | 3 = Os Dois",
    spokenText:
      "Agora digita aqui no chat para eu calibrar os exemplos para vocês: 1 se você veio automatizar o seu próprio negócio, 2 se quer usar IA para atender clientes como consultor ou agência, ou 3 se quer os dois.",
  },
  {
    slideId: 4,
    act: 1,
    timeSlot: "09h08 - 09h13",
    slideTitle: "Chat Solto (Babá da IA) vs. Sistema no PC",
    stageDirection: "[PAUSA EMOCIONAL: Olhe para a câmera e descreva a rotina real de 10 abas abertas.]",
    spokenText:
      "Quem aqui já assinou ferramenta de IA, abriu dez abas, pediu texto num chat, copiou pro Canva, caçou foto sem o próprio rosto e colou na planilha? O seu cargo hoje não é dono de negócio com IA: você virou babá de um estagiário sem memória. No CriativoOS você muda a arquitetura: coloca um sistema instalado direto no computador com acesso às suas pastas, memória fixa da marca e rotina contínua.",
  },
  {
    slideId: 5,
    act: 1,
    timeSlot: "09h13 - 09h18",
    slideTitle: "Por que 1 pessoa trava sem sistema (4 a 6 especialistas)",
    stageDirection: "[DADO DE MERCADO: Explique por que marketing hoje exige funções especializadas demais para prompts soltos.]",
    spokenText:
      "E olha por que quem tenta fazer tudo no improviso trava rápido: hoje uma operação digital completa envolve estratégia e SEO, copywriter, roteirista de retenção, designer, editor de cortes, automação de Direct e análise de dados. Em agências estruturadas no Brasil, de 4 a 6 especialistas diferentes encostam em uma única conta. Sem um sistema central orquestrando essas funções, ou você vira essa equipe inteira ou gasta caro todo mês.",
  },
  {
    slideId: 6,
    act: 1,
    timeSlot: "09h18 - 09h22",
    slideTitle: "Os 3 Níveis de Uso da IA no Mercado",
    stageDirection: "[PROGRESSÃO: Aponte da esquerda (Curioso) até a direita (Operador de Sistema).]",
    spokenText:
      "Hoje existem três níveis de quem mexe com IA. O Nível 1 joga prompt solto e recebe texto genérico que todo mundo reconhece. O Nível 2 junta ferramentas soltas na mão, pagando várias assinaturas. O dinheiro e o tempo livre estão no Nível 3: operar sistemas com agentes especialistas integrados às suas pastas, aplicativos e WhatsApp.",
  },
  {
    slideId: 7,
    act: 1,
    timeSlot: "09h22 - 09h27",
    slideTitle: "Como Automatizar o Negócio Além de Posts",
    stageDirection: "[DESTAQUE OS 4 MOTORES: Deixe claro que não é apenas gerador de imagem.]",
    spokenText:
      "Prestem muita atenção: automatizar o negócio não é só gerar post bonitinho. Aqui temos quatro motores juntos: o Operador de Computador que abre pastas e atualiza planilhas locais, o Navegador Inteligente que pesquisa concorrentes e pausa quando pede login, mais de 266 aplicativos conectados sem taxa por execução e os 18 Criativos entregando e vendendo pelo Direct e WhatsApp.",
  },
  {
    slideId: 8,
    act: 1,
    timeSlot: "09h27 - 09h33",
    slideTitle: "Quanto custa manter marketing no Brasil hoje",
    stageDirection: "[DADOS BRASIL DEZ/2026: Ressalve que todos esses números são ANTES da verba de tráfego pago.]",
    spokenText:
      "Vamos olhar os números reais no Brasil hoje, fora a verba de anúncios. Segundo os dados do CAGED, 1 único analista de redes sociais CLT ganha perto de R$ 2.900 de salário, custando cerca de R$ 4.900 por mês para a empresa. Para um negócio local PME, entre equipe enxuta e ferramentas avulsas de IA e automação, o custo vai de R$ 2.800 a R$ 12.000 por mês. E num empreendedor digital vai de R$ 5.600 no enxuto até R$ 37.000+ por mês em um squad de escala, pagando ainda R$ 300 a R$ 2.000 só de assinaturas avulsas.",
  },
  {
    slideId: 9,
    act: 1,
    timeSlot: "09h33 - 09h37",
    slideTitle: "Dois Caminhos: Economia Real ou Ticket B2B",
    stageDirection: "[CONEXÃO ECONÔMICA: Mostre por que R$ 1.500 a R$ 3.500 é barato para a PME e lucrativo para você.]",
    spokenText:
      "Isso cria dois caminhos óbvios na nossa frente. Se você tem negócio próprio, essa estrutura elimina um custo equivalente a mais de R$ 4.900 por mês entre contratação CLT ou terceirização e stack fragmentado. Agora, se você atende empresas: uma PME pagaria de R$ 2.800 a R$ 5.800 fora para ter equipe enxuta e ferramentas. Quando você chega cobrando R$ 1.500 a R$ 3.500 por mês entregando diagnóstico, conteúdo com rosto real e aprovação no Zap, o empresário economiza e você fatura alto.",
  },
  {
    slideId: 10,
    act: 1,
    timeSlot: "09h37 - 09h41",
    slideTitle: "Replicação: 1 Sistema, Vários Clientes Isolados",
    stageDirection: "[APONTAR O DIAGRAMA CENTRAL -> PASTAS ISOLADAS.]",
    spokenText:
      "Como você replica isso para outros clientes sem virar bagunça? Dentro do CriativoOS cada empresa ganha um servidor ou pasta 100% isolada. A Ficha, as fotos reais, o tom de voz e o Instagram da clínica nunca encostam nos dados do escritório de advocacia ou da sua marca própria.",
  },
  {
    slideId: 11,
    act: 1,
    timeSlot: "09h41 - 09h45",
    slideTitle: "SENHA #1 LIBERADA: Playbook Consultor & Agência",
    stageDirection: "[ENTREGA NO MEIO DO 1º ATO: Anuncie a senha CONSULTOR2027 logo antes de mostrar a esteira de atendimento de clientes.]",
    chatAction: "Mandar no chat: SENHA #1: CONSULTOR2027 em https://criativoos.com.br/entregaveis-workshop",
    spokenText:
      "E antes de eu mostrar os 4 passos exatos de como você atende clientes na prática, já vou liberar a primeira senha do nosso Cofre! Entrem em criativoos.com.br/entregaveis-workshop ou apontem a câmera pro QR Code e digitem CONSULTOR2027 tudo junto. Vocês acabaram de desbloquear o Playbook Oficial Consultor & Agência de IA de 8 páginas, com os benchmarks do Brasil, roteiro da Call de 30 minutos, 3 pacotes B2B, 5 scripts, quebra de 5 objeções, onboarding de 14 dias e SLAs. Baixem aí que já vamos entrar no passo a passo!",
  },
  {
    slideId: 12,
    act: 1,
    timeSlot: "09h45 - 09h49",
    slideTitle: "Esteira do Consultor de IA em 4 Passos",
    stageDirection: "[MOSTRE A SEQUÊNCIA DA ESQUERDA PARA A DIREITA CONECTANDO COM O PLAYBOOK QUE ACABARAM DE BAIXAR.]",
    spokenText:
      "Seguindo exatamente o que está no Playbook que vocês acabaram de baixar, na segunda-feira você aplica essa esteira de 4 passos: senta 30 minutos com o empresário na Ficha Estratégica do Negócio e gera o PDF; roda o raio-x do mercado dele; gera a semana inteira de conteúdo com o rosto real dele; e coloca o cliente para responder apenas 1 no WhatsApp quando aprovar.",
  },
  {
    slideId: 13,
    act: 1,
    timeSlot: "09h49 - 09h54",
    slideTitle: "A Matemática e a Margem Real do Consultor",
    stageDirection: "[DESTAQUE A BARRA INFERIOR: Compare a margem tradicional (30% a 45% + custo por conta) vs. CriativoOS.]",
    spokenText:
      "Olha a conta com pé no chão: 1 cliente a R$ 1.500/mês já dá R$ 18.000 no ano. 3 clientes dão R$ 54.000. 5 clientes, R$ 90.000 no ano. E aqui está o segredo que quase ninguém vê: um consultor tradicional com parceiros paga R$ 1.500 a R$ 4.500 por conta entre social media, designer e editor, perdendo 30% a 45% de cada contrato, fora a estrutura fixa. Com o CriativoOS rodando no seu PC, o seu custo variável por cliente é próximo de zero.",
  },

  // 2º ATO (14-24)
  {
    slideId: 14,
    act: 2,
    timeSlot: "09h54 - 09h57",
    slideTitle: "Transição 2º Ato: Hora da Prática Ao Vivo",
    stageDirection: "[ABERTURA DO 2º ATO: Mostre os 4 marcos da prática começando pelo Guia e Instalação.]",
    spokenText:
      "Agora sim: entramos no segundo ato, mão na massa! Nós vamos cumprir exatamente esses quatro passos juntos agora: pegar o Guia com o passo a passo da instalação, construir 1 agente do zero, coordenar a equipe com a Ficha e planejar 7 dias deixando tudo postando sozinho.",
  },
  {
    slideId: 15,
    act: 2,
    timeSlot: "09h57 - 10h03",
    slideTitle: "SENHA #2 LIBERADA ANTES DA INSTALAÇÃO: Guia Oficial do Aluno",
    stageDirection: "[ENTREGA NO INÍCIO DO 2º ATO: Libere AGENTE7DIAS antes de instalar/abrir o CriativoOS para todos acompanharem pelo Guia.]",
    chatAction: "Mandar no chat: SENHA #2: AGENTE7DIAS em https://criativoos.com.br/entregaveis-workshop",
    spokenText:
      "Antes de abrirmos o programa para instalar, ativar a chave Trial de 7 dias e montar nosso primeiro agente, quero todo mundo com o manual de bolso na mão! Entrem no Cofre em /entregaveis-workshop e digitem AGENTE7DIAS! Esse Guia Oficial do Aluno traz o checklist de instalação em 4 cliques, o blueprint do agente que vamos criar agora e todos os comandos exatos da aula. Quem já abriu o Guia e está com o CriativoOS pronto digita TUDO PRONTO no chat!",
  },
  {
    slideId: 16,
    act: 2,
    timeSlot: "10h03 - 10h09",
    slideTitle: "Os 4 Pilares de um Agente Profissional",
    stageDirection: "[EXPLICAR ANTES DE ABRIR A TELA DE CRIAÇÃO.]",
    spokenText:
      "Por que todo mundo erra criando agente? Porque escreve só 'aja como um especialista'. Um agente confiável precisa de 4 pilares definidos: Cargo e Missão com limites claros; Contexto fixo lendo a Ficha da marca; Regras de tom e o que nunca escrever; e quais Ferramentas e formato final ele precisa entregar.",
  },
  {
    slideId: 17,
    act: 2,
    timeSlot: "10h09 - 10h34",
    slideTitle: "Prática #1: Criando o Agente Prospector do Zero",
    stageDirection: "[PAUSA NOS SLIDES: Copie pelos botões do slide, cole no chat do Zoom e compartilhe o CriativoOS criando ao vivo!]",
    chatAction: "Enviar blueprint + prompt no chat; pedir para digitarem AGENTE PRONTO ao testar",
    spokenText:
      "Agora vou clicar aqui no slide em Copiar Blueprint e mandar para vocês no chat, e vou compartilhar minha tela dentro do CriativoOS criando o Consultor Comercial & Prospecção passo a passo com vocês. Vamos rodar o teste de diagnóstico ao vivo. Quem conseguir rodar na máquina digita AGENTE PRONTO no chat!",
  },
  {
    slideId: 18,
    act: 2,
    timeSlot: "10h34 - 10h39",
    slideTitle: "Contraste: 1 Agente à Mão vs. 18 Prontos de Fábrica",
    stageDirection: "[SEMENTE ESTRATÉGICA: Faça a turma sentir o valor da engenharia já pronta.]",
    spokenText:
      "Vocês sentiram agora o cuidado necessário para estruturar, dar regras e testar 1 único agente do zero? Pois é. Agora imaginem calibrar 18 especialistas diferentes: estrategista, copywriter, designer de carrossel, stories com zona segura, anúncios, SDR, Closer comercial, produtor de cenas IA, diretor de vídeo e radar de concorrentes. No CriativoOS você já recebe essa equipe calibrada de fábrica.",
  },
  {
    slideId: 19,
    act: 2,
    timeSlot: "10h39 - 10h49",
    slideTitle: "Os 9 Especialistas da Equipe Base",
    stageDirection: "[APRESENTE BREVEMENTE CADA AVATAR E MOSTRE NO APP.]",
    spokenText:
      "Esses são os 9 criativos da Equipe Base que já estão destravados aí para vocês testarem hoje: da Estratégia e Copy até Carrosséis, Posts Individuais, Stories com área de respiro, Anúncios, Guardião da Marca, Publicador do Instagram e Analista de Resultados.",
  },
  {
    slideId: 20,
    act: 2,
    timeSlot: "10h49 - 11h04",
    slideTitle: "Trabalho em Equipe & Coordenação + Ficha do Negócio",
    stageDirection: "[PAUSA AO VIVO: Preencha/mostre criativoos.com.br/ficha-do-negocio e suba o PDF + 3 fotos + logo na pasta da marca.]",
    chatAction: "QR Code na tela para /ficha-do-negocio | Subir PDF + 3 fotos + logo na pasta",
    spokenText:
      "Como esses agentes trabalham em equipe sem você ficar colando coisa de um para outro? Tudo nasce na Ficha Estratégica do Negócio. Quando você sobe esse PDF e suas fotos reais na pasta da marca, o Estrategista lê e passa o bastão para o Copywriter, que entrega estruturado para os Designers e para o Publicador de forma coordenada.",
  },
  {
    slideId: 21,
    act: 2,
    timeSlot: "11h04 - 11h22",
    slideTitle: "Prática #2: Plano Editorial de 7 Dias ao Vivo",
    stageDirection: "[COMPARTILHE O CRIATIVOOS: Peça o plano de 7 dias e gere a primeira peça do Dia 1 ao vivo.]",
    spokenText:
      "Vamos rodar ao vivo agora na minha tela: com a Ficha conectada, eu peço o plano editorial completo dos próximos 7 dias. Reparem como cada dia tem um papel comercial diferente, do gancho de quebra de mito até prova e oferta direta, já com a arte e a legenda do Dia 1 prontas.",
  },
  {
    slideId: 22,
    act: 2,
    timeSlot: "11h22 - 11h42",
    slideTitle: "Prática #3: Postagem Automática Diária + Aprovação 1",
    stageDirection: "[TELA DIVIDIDA: Mostre o agendamento automático diário e responda '1' no WhatsApp ao vivo.]",
    chatAction: "Validar quem conectou o QR Code do WhatsApp e recebeu a prévia",
    spokenText:
      "E aqui acontece a automação completa: você deixa a rotina semanal agendada para rodar e publicar todo dia automaticamente pelo conector oficial do Instagram. Antes de ir para o ar, a prévia chega no seu WhatsApp e você só responde 1 para aprovar. Você não trabalha mais para a ferramenta.",
  },
  {
    slideId: 23,
    act: 2,
    timeSlot: "11h42 - 11h59",
    slideTitle: "Intervalo 5 min + Motores em Segundo Plano",
    stageDirection: "[CLIQUE EM INICIAR TIMER (05:00) E DISPARE G10-B NO GRUPO VIP. NA VOLTA, MOSTRAR OPERADOR DE PC, NAVEGADOR E NUVEM 24H.]",
    chatAction: "Disparar mensagem G10-B no Grupo VIP pedindo prints da tela rodando",
    spokenText:
      "Vamos fazer uma pausa rápida de 5 minutos para tomar uma água e quero todo mundo postando o print do CriativoOS rodando lá no Grupo VIP agora! Em 5 minutinhos eu volto elogiando os prints ao vivo e abrindo a demonstração do Operador de PC, do Navegador Seguro e das rotinas rodando 24h na nuvem antes do nosso último ato.",
  },

  // 3º ATO (24-34)
  {
    slideId: 24,
    act: 3,
    timeSlot: "11h59 - 12h05",
    slideTitle: "Transição 3º Ato: O Próximo Passo do Setup",
    stageDirection: "[MUDE A ENERGIA PARA DECISÃO MADURA E TRANSPARENTE. Lembre que no final desse bloco sairá a 3ª senha surpresa.]",
    spokenText:
      "Agora entramos no terceiro e último ato. Até aqui você já criou um agente do zero, entendeu os 18 especialistas, gerou seu planejamento de 7 dias e viu a postagem automática com os dois primeiros guias já baixados. Agora vamos resolver o que acontece na próxima sexta-feira e, no finalzinho antes de abrir os QR Codes, eu libero o nosso 3º bônus surpresa prometido!",
  },
  {
    slideId: 25,
    act: 3,
    timeSlot: "12h05 - 12h11",
    slideTitle: "Passe Trial 7 Dias vs. Licença Definitiva",
    stageDirection: "[APONTAR O CONTRASTE ENTRE OS DOIS CARDS.]",
    spokenText:
      "Hoje vocês estão com o Passe Trial de 7 dias ativo: ele expira semana que vem, limita o uso a 2 marcas para teste e mantém os recursos de escala bloqueados. Ao ativar a licença definitiva com o mesmo e-mail, tudo o que você construiu hoje continua salvo e destrava os 18 especialistas + VPS 24h.",
  },
  {
    slideId: 26,
    act: 3,
    timeSlot: "12h11 - 12h19",
    slideTitle: "Os 9 Especialistas de Escala, Vídeo & Social Selling Liberados",
    stageDirection: "[MOSTRE EXEMPLOS REAIS NO APP ENQUANTO CITA OS 9: SDR, CLOSER, ROSTO REAL, CONCORRENTES, PDF, 3 REELS E CENAS IA.]",
    spokenText:
      "Vejam o que faz toda diferença tanto para o seu negócio quanto para cobrar R$ 1.500+ de clientes na licença definitiva: SDR & Prospector + Closer Comercial no Direct e WhatsApp, Consistência de Rosto Real em qualquer cenário, Engenharia Reversa de Concorrentes, Diretor de Entregáveis PDF, os 3 Diretores de Vídeo Reels com legenda dinâmica e o Produtor de Cenas IA.",
  },
  {
    slideId: 27,
    act: 3,
    timeSlot: "12h19 - 12h25",
    slideTitle: "Tudo O Que Você Recebe (Value Stack)",
    stageDirection: "[PASSE RÁPIDO PELOS 8 ITENS SEM LER DE FORMA ROBÓTICA.]",
    spokenText:
      "Esse é o pacote completo que fica na sua máquina: instalador nativo para Windows, Mac e Linux, 10 IAs gratuitas inclusas, Operador de PC e Navegador Seguro, mais de 266 apps sem custo por execução, todos os 18 criativos + VPS 24h em qualquer plano, Área de Membros passo a passo, Comunidade Oficial e atualizador em 1 clique.",
  },
  {
    slideId: 28,
    act: 3,
    timeSlot: "12h25 - 12h31",
    slideTitle: "Ancoragem: Mercado Tradicional vs. Tabela Pública",
    stageDirection: "[CONSTRUA O CONTRASTE DE PREÇO COM CALMA.]",
    spokenText:
      "Como acabamos de ver nos dados de mercado do Brasil, montar essa equipe e o stack de ferramentas fora custa facilmente R$ 59.400 ou muito mais por ano. E mesmo entrando direto no site criativoos.com.br depois do evento, os planos anuais públicos custam R$ 297, R$ 897 e R$ 997 por ano com renovação todo ano.",
  },
  {
    slideId: 29,
    act: 3,
    timeSlot: "12h31 - 12h37",
    slideTitle: "Diferença Clara Entre os 3 Planos",
    stageDirection: "[EXPLIQUE A TABELA LINHA POR LINHA PARA NÃO HAVER DÚVIDA DE ESCOLHA.]",
    spokenText:
      "Antes de mostrar os preços de aluno, olha exatamente a diferença técnica dos três planos para você escolher sem erro: os 18 Criativos e o uso em servidor VPS 24h já vêm liberados em TODOS os planos! O que muda é só a escala e o tempo de acesso: o Individual atende 2 marcas/VPS em 2 PCs; o Agência 10 vai a 10 marcas/VPS em 3 PCs, ainda anual; e o Agência Ilimitada libera clientes e servidores VPS ilimitados, 5 PCs e é VITALÍCIO.",
  },
  {
    slideId: 30,
    act: 3,
    timeSlot: "12h37 - 12h44",
    slideTitle: "Condição Fechada de Aluno + Decoy (+R$ 2,16/mês)",
    stageDirection: "[APONTE PARA A DIFERENÇA DE +R$ 2,16/MÊS ENTRE AGÊNCIA 10 E ILIMITADO VITALÍCIO.]",
    spokenText:
      "Como vocês investiram para estar aqui ao vivo hoje, liberei o lote fechado válido até amanhã, domingo, às 23h59: Individual a 12x de R$ 10,50 (com opção no checkout de +R$ 37 para Vitalício em 2 marcas), Agência 10 anual a 12x de R$ 19,16 e Agência Ilimitada VITALÍCIA a 12x de R$ 21,32 ou R$ 197 à vista. Olhem a conta: R$ 2,16 por mês separa um plano anual de 10 clientes do plano VITALÍCIO Ilimitado com Reels.",
  },
  {
    slideId: 31,
    act: 3,
    timeSlot: "12h44 - 12h49",
    slideTitle: "Bônus de Sábado + Garantia 7 Dias + Mesmo E-mail",
    stageDirection: "[REFORCE AS 2 URGÊNCIAS (HOJE 23H59 PARA O BÔNUS E DOMINGO 23H59 PARA O LOTE) E A REGRA DO E-MAIL.]",
    spokenText:
      "Quem fechar o Agência Ilimitada Vitalício ainda hoje até as 23h59 ganha também acesso à Sessão Coletiva Ao Vivo nesta quarta-feira, 09/12 às 20h, onde vou mostrar o setup de Nuvem 24h na VPS e multi-clientes. Você tem 7 dias de garantia incondicional e uma regra de ouro: compre com o mesmo e-mail do seu ingresso para sua chave Trial virar Vitalícia sem perder nada de hoje.",
  },
  {
    slideId: 32,
    act: 3,
    timeSlot: "12h49 - 12h54",
    slideTitle: "Programa Oficial de Afiliados (Até 30% de Comissão)",
    stageDirection: "[DESTAQUE: Mostre que até sem atender clientes B2B, o aluno pode recuperar 100% do valor indicando.]",
    spokenText:
      "E tem um detalhe poderoso antes dos links: além de usar no seu negócio ou fechar clientes de R$ 1.500 a R$ 3.500 por mês, quem garante sua licença definitiva do CriativoOS pode se cadastrar como Afiliado Oficial com até 30% de comissão por indicação! Poucas recomendações já recuperam 100% do seu investimento e geram uma nova renda paralela.",
  },
  {
    slideId: 33,
    act: 3,
    timeSlot: "12h54 - 12h59",
    slideTitle: "3º BÔNUS SURPRESA LIBERADO NO FINAL: Kit Proposta Comercial B2B",
    stageDirection: "[CLÍMAX DE RETENÇÃO ANTES DO QR CODE: Premie quem ficou até o final revelando PROPOSTAB2B e imediatamente passe para os QR Codes.]",
    chatAction: "Mandar no chat: SENHA #3 SURPRESA: PROPOSTAB2B em https://criativoos.com.br/entregaveis-workshop",
    spokenText:
      "E agora, como prometido desde as nove horas da manhã para quem ficasse até o final comigo: aqui está a senha do terceiro presente surpresa! Entrem em /entregaveis-workshop e digitem PROPOSTAB2B. Esse é o Kit Proposta Comercial & Blindagem Contratual B2B completo: carta-proposta em 1 página com os números reais do Brasil, limites de alterações, cláusulas LGPD e um Prompt Mestre para o CriativoOS gerar propostas fechadoras em 2 minutos. Aproveitem esse material e agora sim, vamos abrir os links!",
  },
  {
    slideId: 34,
    act: 3,
    timeSlot: "12h59 - 13h15",
    slideTitle: "QR Codes Liberados & Tira-Dúvidas Ao Vivo",
    stageDirection: "[DISPARE G11 FIXADA NO GRUPO VIP! DEIXE OS 3 QR CODES NA TELA ENQUANTO RESPONDE A TABELA DE 10 OBJEÇÕES ABAIXO.]",
    chatAction: "Disparar G11 no Grupo VIP e dar boas-vindas em voz alta aos novos Vitalícios",
    spokenText:
      "Os 3 QR Codes estão liberados na tela! Pode apontar a câmera do celular ou clicar no link que acabei de soltar no Grupo VIP. Vou ficar aqui respondendo cada dúvida do chat ao vivo e dando boas-vindas para quem garantir a vaga hoje.",
  },
];
