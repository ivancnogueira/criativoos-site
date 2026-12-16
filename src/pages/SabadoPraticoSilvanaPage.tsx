import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Film,
  Layers,
  MessageCircle,
  MessageSquare,
  MonitorCheck,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Video,
  X,
} from "lucide-react";
import { CriativoSymbol } from "../components/brand/CriativoSymbol";
import { BorderGlow } from "../components/fx/BorderGlow";
import { ElectricBorder } from "../components/fx/ElectricBorder";
import { SILVANA_EVENT_LINKS, SITE_URLS } from "../config/campaignLinks";
import { useSiteVariant } from "../context/SiteVariantContext";

interface AgendaStep {
  code: string;
  timing: string;
  title: string;
  subtitle: string;
  bullets: string[];
  deliverable: string;
  motors: string[];
}

const HERO_CHECKLIST_STEPS = [
  { code: "01", label: "30 dias de ideias e pesquisa pronta", tag: "Dor 1 resolvida" },
  { code: "02", label: "Posts e carrosseis com seu Rosto Real", tag: "Dor 2 resolvida" },
  { code: "03", label: "Roteiros prontos para gravar sem travar", tag: "Dor 3 resolvida" },
  { code: "04", label: "1o Reel editado e legendado no ponto", tag: "Dor 4 resolvida" },
  { code: "05", label: "CRM + Equipe de Prospecção trazendo clientes", tag: "Toque de Midas" },
];

const MARQUEE_PROFILES = [
  "Empresárias",
  "Empreendedoras",
  "Corretoras",
  "Consultoras",
  "Mentoras",
  "Revendedoras",
  "Professoras",
  "Esteticistas",
  "Advogadas",
  "Nutricionistas",
  "Donas de Loja",
  "Infoprodutoras",
];

const FOUR_PAINS = [
  {
    num: "01",
    title: "Você não tem tempo para ficar pesquisando conteúdo toda semana",
    desc: "Abre dezenas de abas, salva referências que nunca usa e, na hora de postar, continua sem saber o que atrai cliente comprador.",
  },
  {
    num: "02",
    title: "Você não tem tempo para criar artes e carrosséis no Canva",
    desc: "Passa horas ajustando fonte, cor e foto para sair algo com cara amadora ou genérica que não representa o seu nível profissional.",
  },
  {
    num: "03",
    title: "Você trava sem saber o que falar nem como roteirizar seus vídeos",
    desc: "Liga a câmera, apaga três vezes e deixa o perfil parado porque falta clareza de gancho, roteiro e chamada para ação.",
  },
  {
    num: "04",
    title: "Não consegue editar do jeito que quer e não sobra verba para pagar alguém",
    desc: "Contratar social media, designer e editor custa facilmente R$ 1.500 a R$ 2.000 por mês, fora o tempo para revisar e cobrar prazos.",
  },
];

const DELIVERABLE_CARDS = [
  {
    num: "01",
    title: "30 dias de ideias e roteiros prontos",
    desc: "Calendário editorial alinhado à sua oferta + roteiros Talking Head (para gravar falando) e Faceless (para dias sem aparecer).",
    image: "/images/partners/silvana/formatos/editorial.jpg",
    badge: "Dores 1 e 3",
  },
  {
    num: "02",
    title: "Posts e carrosséis com seu Rosto Real",
    desc: "Identidade visual travada com as suas cores e preservação real dos seus traços sem precisar fazer ensaio novo toda semana.",
    image: "/images/partners/silvana/formatos/feed.jpg",
    badge: "Dor 2",
  },
  {
    num: "03",
    title: "1o Reel editado e legendado pronto",
    desc: "Montagem vertical 9:16 com cortes, ritmo e legendas dinâmicas sem depender de aplicativos difíceis ou editor terceirizado.",
    image: "/images/partners/silvana/formatos/carrossel.jpg",
    badge: "Dor 4",
  },
  {
    num: "04",
    title: "CRM Completo + Prospecção IA + Direct",
    desc: "Nossa Equipe de Prospecção coloca contatos reais no seu CRM, liga a resposta no Direct e manda prévias para você aprovar com 1 no WhatsApp.",
    image: "/images/partners/silvana/formatos/stories.jpg",
    badge: "Toque de Midas",
  },
];

const AGENDA_STEPS: AgendaStep[] = [
  {
    code: "SEXTA · 19H30",
    timing: "45 minutos · Instalação Sem Medo",
    title: "Pré-Live de Setup: Máquina Pronta Antes de Dormir",
    subtitle: "Para você chegar no Sábado às 09h00 direto na mão na massa, sem travar em tela nenhuma.",
    bullets: [
      "Instalação guiada do CriativoOS em 2 cliques no Windows, Mac ou Linux (zero código e zero tela preta).",
      "Ativação do seu Passe Livre de 96 horas 100% liberado (todos os 18 Criativos + CRM + Equipe de Prospecção IA abertos).",
      "Escolha de uma das 10 IAs gratuitas já inclusas e preenchimento rápido da Ficha Estratégica do seu negócio.",
    ],
    deliverable: "Sistema instalado, Ficha Estratégica em PDF gerada e suas fotos prontas na pasta.",
    motors: ["Instalador 2 Cliques", "10 IAs Gratuitas", "Ficha Estratégica PDF"],
  },
  {
    code: "SÁBADO · BLOCO 1",
    timing: "09h00 às 10h00 · Mata as Dores 1 e 3",
    title: "Adeus Bloqueio: 30 Dias de Pautas e Roteiros no Seu Nicho",
    subtitle: "Fim das horas perdidas caçando o que postar ou tentando adivinhar o que gravar.",
    bullets: [
      "Leitura do seu posicionamento e análise rápida de concorrentes para mapear temas que atraem clientes pagantes.",
      "Geração do calendário completo de 30 dias conectado aos seus produtos, serviços ou infoproduto.",
      "Criação de roteiros prontos para gravar na câmera (Talking Head) e versões sem aparecer (Faceless).",
    ],
    deliverable: "Calendário editorial de 30 dias + 4 roteiros prontos salvos no seu computador.",
    motors: ["Pesquisador de Concorrentes", "Estrategista de Pautas", "Diretores de Roteiro"],
  },
  {
    code: "SÁBADO · BLOCO 2",
    timing: "10h00 às 11h00 · Mata as Dores 2 e 4",
    title: "Artes com Seu Rosto Real + 1o Reel Editado Pronto",
    subtitle: "Vitrine de nível agência sem sofrer no Canva nem gastar com editor de vídeo.",
    bullets: [
      "Padronização automática de cores, tipografia e logo na pasta blindada da sua marca.",
      "Geração de carrossel e post de feed preservando o seu rosto real com coerência visual.",
      "Produção e legendagem do seu primeiro vídeo Reels vertical 9:16 pronto para publicar.",
    ],
    deliverable: "1 Carrossel + 1 Post com Rosto Real + 1o Reel editado e legendado pronto.",
    motors: ["Identidade Visual", "Guardiao Rosto Real", "Editor de Reels"],
  },
  {
    code: "SÁBADO · BLOCO 3",
    timing: "11h10 às 12h05 · O Toque de Midas",
    title: "CRM Completo + Equipe de Prospecção IA + Direct + WhatsApp",
    subtitle: "Post bonito sem cliente no WhatsApp não paga boleto. Aqui você liga a máquina comercial.",
    bullets: [
      "Ativação da Equipe de Prospecção IA para colocar os primeiros 15 a 30 potenciais clientes no seu CRM nativo.",
      "Configuração da automação Comentário para Direct (sem pagar ferramentas externas) ligada ao seu Reel.",
      "Teste real de comando e aprovação pelo WhatsApp respondendo 1 antes de qualquer publicação ir ao ar.",
    ],
    deliverable: "Funil do CRM preenchido com contatos reais + Automação de Direct + Aprovação WhatsApp ativa.",
    motors: ["CRM Completo", "Equipe de Prospecção IA", "Direct + WhatsApp 1"],
  },
  {
    code: "SÁBADO · BLOCO 4",
    timing: "12h05 às 13h00 · Continuidade e Virada",
    title: "Rotina Semanal em 10 Minutos + Condição Fechada de Aluna",
    subtitle: "Como manter sua máquina produzindo e captando clientes toda semana sem voltar ao trabalho braçal.",
    bullets: [
      "Configuração da rotina semanal que prepara novas peças e envia tudo no seu WhatsApp para aprovar em minutos.",
      "Visão da opção em Nuvem 24h para quem quer tudo rodando até com o computador desligado.",
      "Abertura da condição exclusiva de aluna para manter o CriativoOS definitivo antes do Passe Livre encerrar na Terça às 23h59.",
    ],
    deliverable: "Operação semanal configurada e caminho claro para manter seu sistema ativo.",
    motors: ["Rotinas Visuais", "Nuvem 24h Opcional", "Condição Exclusiva"],
  },
];

const PROFILES_GRID = [
  { role: "Corretora de Imóveis", outcome: "Reels de imóveis + Direct qualificado" },
  { role: "Mentora e Consultora", outcome: "Autoridade semanal + agenda cheia" },
  { role: "Empresária e Dona de Loja", outcome: "Vitrine diária sem pagar agência" },
  { role: "Professora / Infoproduto", outcome: "Funil do zero para vender curso" },
  { role: "Revendedora de Produtos", outcome: "Catálogo vivo + CRM de pedidos" },
  { role: "Estética e Beleza", outcome: "Carrosséis com rosto real e oferta" },
  { role: "Advogada e Contadora", outcome: "Conteúdo ético que gera reuniões" },
  { role: "Nutricionista e Saúde", outcome: "Roteiros prontos sem travar na câmera" },
  { role: "Arquiteta e Designer", outcome: "Portfólio editorial consistente" },
  { role: "Psicóloga e Terapeuta", outcome: "Calendário leve com 10 min/semana" },
  { role: "Prestadora de Serviços", outcome: "Prospecção ativa organizada no CRM" },
];

const SILVANA_METRICS = [
  { value: "+25", label: "Especialistas estruturados do zero", icon: Briefcase },
  { value: "+8", label: "Anos atuando e lançando no digital", icon: Rocket },
  { value: "+R$10M", label: "Gerados em lançamentos com clientes", icon: Layers },
  { value: "+1.000", label: "Mentorados e consultores formados", icon: Users },
];

const EVENT_FAQS = [
  {
    q: "Preciso entender de tecnologia, design ou inteligência artificial?",
    a: "Não. Na Pré-Live de Sexta às 19h30 fazemos a instalação em 2 cliques juntas ao vivo, sem código e sem tela preta. Todo o painel do CriativoOS funciona por cliques simples em português claro e comandos pelo WhatsApp.",
  },
  {
    q: "Vou precisar pagar assinatura do ChatGPT, editor ou ManyChat por fora?",
    a: "Não. O CriativoOS já traz 10 inteligências artificiais gratuitas inclusas para começar na hora, além de edição de Reels, Rosto Real, CRM nativo e automação de Comentário para Direct integrados.",
  },
  {
    q: "Consigo participar só pelo celular ou preciso de computador?",
    a: "Você precisa de um computador (Windows, Mac ou Linux) para instalar o CriativoOS na Sexta à noite e executar os blocos práticos no Sábado de manhã. Depois de configurado, você acompanha e aprova publicações pelo WhatsApp do seu celular.",
  },
  {
    q: "O que exatamente vem liberado no Passe Livre de 96 horas?",
    a: "Tudo fica aberto da Sexta às 18h00 até a Terça-feira às 23h59: todos os 18 Criativos (incluindo Social Selling, Rosto Real e Estúdio de Reels + Cenas IA), Ficha Estratégica em PDF, CRM Completo, Equipe de Prospecção IA, Automação de Direct e aprovação pelo WhatsApp.",
  },
  {
    q: "Funciona para quem quer criar um infoproduto ou vender serviços e produtos locais?",
    a: "Sim. Tanto quem vende serviços, consultorias, imóveis ou produtos físicos quanto professoras e especialistas que querem estruturar um infoproduto usam exatamente a mesma base no Sábado: Ficha Estratégica, conteúdo com Rosto Real, Reels e captação no Direct + CRM.",
  },
  {
    q: "O evento fica gravado e tem garantia?",
    a: "O encontro acontece ao vivo no Zoom (Sexta 19h30 e Sábado 09h00 às 13h00). Quem quiser ter a gravação vitalícia para rever no próprio ritmo pode adicionar direto no checkout junto com roteiros extras. Você também conta com garantia incondicional de 7 dias sobre o ingresso simbólico de R$ 9,90.",
  },
];

function formatBrl(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export const SabadoPraticoSilvanaPage: React.FC = () => {
  const variant = useSiteVariant();
  const isSilvanaBrand = variant.id === "silvana" || variant.id === "official";
  const partnerLabel = isSilvanaBrand
    ? "Silvana Rosa"
    : variant.coBranding.label || "Partner Oficial";

  const heroPartnerImg = isSilvanaBrand
    ? "/images/partners/silvana/bio-silvana-rosa.webp"
    : variant.media.formats.feed || "/images/hero-cyber-operator-v2.png";

  const deliverableCardsResolved = DELIVERABLE_CARDS.map((card, idx) => {
    if (isSilvanaBrand) return card;
    const fallbacks = [
      variant.media.formats.editorial || "/images/criativo-ia-operacao-v2-editorial.webp",
      variant.media.formats.feed || "/images/criativo-ia-operacao-v1-dark.webp",
      variant.media.formats.carrossel || "/images/01.webp",
      variant.media.formats.stories || "/images/criativo-ia-stories.webp",
    ];
    return {
      ...card,
      image: fallbacks[idx] || "/images/01.webp",
    };
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHeroStep, setActiveHeroStep] = useState(0);
  const [openAgendaIdx, setOpenAgendaIdx] = useState<number | null>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Calculadora Interativa das 4 Dores
  const [hoursResearch, setHoursResearch] = useState(4);
  const [hoursEdit, setHoursEdit] = useState(5);
  const [monthlyAgencyCost, setMonthlyAgencyCost] = useState(1800);

  const monthlyHoursSaved = (hoursResearch + hoursEdit) * 4;
  const annualSavings = monthlyAgencyCost * 12;

  const hasExternalCheckout =
    Boolean(SILVANA_EVENT_LINKS.ticketCheckoutUrl) &&
    !SILVANA_EVENT_LINKS.ticketCheckoutUrl.startsWith("#");

  const ctaHref = hasExternalCheckout
    ? SILVANA_EVENT_LINKS.ticketCheckoutUrl
    : "#inscricao-sabado-silvana";

  const hasWhatsappSupport =
    Boolean(SILVANA_EVENT_LINKS.whatsappSupportUrl) &&
    !SILVANA_EVENT_LINKS.whatsappSupportUrl.startsWith("#");

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHeroStep((prev) => (prev + 1) % HERO_CHECKLIST_STEPS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#07080c] text-[#f8fafc] selection:bg-[#b9fc01] selection:text-[#07080c]">
      {/* Barra fixa de progresso de leitura estilo editorial-tech */}
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-1 bg-white/5">
        <div
          className="h-full bg-[#b9fc01] shadow-[0_0_12px_rgba(185,252,1,0.75)] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Banner de Urgência */}
      <div className="border-b border-[#b9fc01]/25 bg-[#0d0f17] px-4 py-2.5 text-center font-mono text-[11px] font-bold text-[#b9fc01] sm:text-xs">
        SÁBADO PRÁTICO AO VIVO · {partnerLabel.toUpperCase()} + CRIATIVOOS · SEXTA 19H30 (SETUP) + SÁBADO 09H ÀS 13H · INGRESSO SIMBÓLICO R$ 9,90
      </div>

      {/* Header Sticky Enxuto */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080c]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a href="/" className="flex items-center gap-3 transition hover:opacity-90">
            <img
              src="/logo-criativoos-dark.svg"
              alt="CriativoOS"
              className="h-6 w-auto sm:h-7"
            />
            <span className="hidden rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-3 py-0.5 font-mono text-[11px] font-bold uppercase text-[#b9fc01] sm:inline-flex">
              by {partnerLabel}
            </span>
          </a>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs font-semibold text-zinc-400 md:inline">
              Sexta 19h30 + Sábado 09h às 13h · Zoom
            </span>
            <a
              href={ctaHref}
              target={hasExternalCheckout ? "_blank" : undefined}
              rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
              className="volt-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide sm:text-sm"
            >
              Garantir vaga (R$ 9,90)
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* DOBRA 1: HERO DE CONVERSÃO RÁPIDA (ZERO VSL, 100% ESCANEÁVEL) */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-16 pt-10 sm:pt-14">
        <div className="pointer-events-none absolute -top-24 left-1/3 h-[480px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(185,252,1,0.13)_0%,rgba(0,49,204,0.12)_48%,transparent_72%)] blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Coluna Esquerda: Promessa & CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#b9fc01]/35 bg-[#131622]/90 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-200">
                <CriativoSymbol size={15} color="#B9FC01" />
                <span className="text-[#b9fc01]">Sábado Prático Ao Vivo</span>
                <span className="text-zinc-500">·</span>
                <span>{partnerLabel} + CriativoOS</span>
              </div>

              <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
                Resolva <span className="text-[#b9fc01]">30 dias do seu Instagram</span>, seus Reels e a busca por novos clientes em uma única manhã de Sábado.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
                Sem perder horas pesquisando ideias, travada no Canva, sofrendo para editar vídeos ou pagando R$ 1.500 a R$ 2.000 por mês para agência. Na{" "}
                <strong className="text-white">Sexta às 19h30</strong> você instala tudo em 2 cliques e leva{" "}
                <strong className="text-[#b9fc01]">96 horas de acesso 100% liberado</strong> (todos os 18 Criativos, Rosto Real, Reels, CRM Completo e Equipe de Prospecção IA). No{" "}
                <strong className="text-white">Sábado das 09h às 13h</strong>, construímos juntas tudo pronto no seu computador.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={ctaHref}
                  target={hasExternalCheckout ? "_blank" : undefined}
                  rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
                  className="volt-button inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-extrabold uppercase tracking-wide sm:text-base"
                >
                  Garantir minha vaga por R$ 9,90
                  <ArrowRight className="h-5 w-5" />
                </a>

                <a
                  href="#agenda-sabado"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-bold text-white transition hover:border-[#b9fc01]/50 hover:bg-white/[0.08]"
                >
                  Ver a agenda do Sábado
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5 text-zinc-200">
                  <ShieldCheck className="h-4 w-4 text-[#b9fc01]" />
                  Ingresso simbólico de R$ 9,90 (pagamento único)
                </span>
                <span className="text-zinc-600">·</span>
                <span>Garantia incondicional de 7 dias</span>
              </div>
            </div>

            {/* Coluna Direita: Painel Vivo com Foto da Silvana + Checklist Animado */}
            <div className="lg:col-span-5">
              <BorderGlow
                backgroundColor="rgba(13, 15, 23, 0.96)"
                colors={["#B9FC01", "#31cf76", "#0031CC"]}
                borderRadius={28}
                innerClassName="!p-5 sm:!p-6"
              >
                <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <img
                    src={heroPartnerImg}
                    alt={`${partnerLabel} conduz o Sábado Prático CriativoOS`}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-[#b9fc01]/40 object-cover object-top"
                  />
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#b9fc01]">
                      Trial 96h 100% Liberado
                    </div>
                    <h2 className="mt-1.5 truncate font-display text-lg font-extrabold text-white">
                      Com {partnerLabel} e Ivan
                    </h2>
                    <p className="font-mono text-[11px] text-zinc-400">
                      Sexta 19h30 (Setup) + Sábado 09h às 13h
                    </p>
                  </div>
                </div>

                {/* Checklist dinâmico em loop simulando a manhã de execução */}
                <div className="mt-4 space-y-2.5">
                  {HERO_CHECKLIST_STEPS.map((item, idx) => {
                    const isActive = idx === activeHeroStep;
                    const isDone = idx < activeHeroStep;
                    return (
                      <div
                        key={item.code}
                        className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
                          isActive
                            ? "border-[#b9fc01] bg-[#b9fc01]/12 shadow-[0_0_24px_rgba(185,252,1,0.12)]"
                            : isDone
                            ? "border-[#31cf76]/35 bg-[#31cf76]/8"
                            : "border-white/10 bg-[#07080c]/70"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold ${
                              isActive
                                ? "bg-[#b9fc01] text-[#07080c]"
                                : isDone
                                ? "bg-[#31cf76] text-[#07080c]"
                                : "bg-white/10 text-zinc-400"
                            }`}
                          >
                            {isDone || isActive ? <Check className="h-3.5 w-3.5" /> : item.code}
                          </span>
                          <span className="truncate text-xs font-semibold text-white sm:text-sm">
                            {item.label}
                          </span>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                            isActive
                              ? "bg-[#b9fc01]/20 text-[#b9fc01]"
                              : "bg-white/5 text-zinc-400"
                          }`}
                        >
                          {item.tag}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Rodapé do Card Vivo */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-[#07080c] p-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-zinc-400">Progresso na manhã de Sábado</span>
                    <span className="font-bold text-[#b9fc01]">4 entregas prontas</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#b9fc01] transition-all duration-500"
                      style={{
                        width: `${((activeHeroStep + 1) / HERO_CHECKLIST_STEPS.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </BorderGlow>
            </div>
          </div>

          {/* Faixa inferior de 4 colunas estilo Sling */}
          <div className="mt-12 grid gap-4 rounded-3xl border border-white/10 bg-[#0d0f17] p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
              <div>
                <div className="font-mono text-[11px] font-bold uppercase text-zinc-400">
                  Quando
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  Sexta 19h30 (Setup) + Sábado 09h às 13h
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MonitorCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
              <div>
                <div className="font-mono text-[11px] font-bold uppercase text-zinc-400">
                  Formato
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  Ao vivo no Zoom + Mão na massa no PC
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
              <div>
                <div className="font-mono text-[11px] font-bold uppercase text-zinc-400">
                  Você sai com
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  30 dias + Rosto Real + 1o Reel + CRM
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
              <div>
                <div className="font-mono text-[11px] font-bold uppercase text-zinc-400">
                  Ingresso simbólico
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#b9fc01]">
                  R$ 9,90 · Garantia de 7 dias
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE HORIZONTAL DE PERFIS */}
      <section className="overflow-hidden border-b border-white/10 bg-[#0d0f17] py-4">
        <div className="marquee-track-left items-center">
          {[...MARQUEE_PROFILES, ...MARQUEE_PROFILES].map((profile, idx) => (
            <div
              key={`${profile}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-[#07080c] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-200"
            >
              <span className="h-2 w-2 rounded-full bg-[#b9fc01]" />
              {profile}
            </div>
          ))}
        </div>
      </section>

      {/* SEÇÃO 01: AS 4 DORES EXATAS + O TOQUE DE MIDAS */}
      <section className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              01 · O Ponto de Partida
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Você sabe atender, vender e entregar. O que trava o seu Instagram são estas 4 barreiras:
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {FOUR_PAINS.map((pain) => (
              <div
                key={pain.num}
                className="rounded-3xl border border-white/10 bg-[#0d0f17] p-6 transition hover:border-[#b9fc01]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-black text-[#b9fc01]">
                    DOR {pain.num}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-0.5 font-mono text-[10px] uppercase text-zinc-400">
                    Resolvida no Sábado
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {pain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {pain.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Caixa Destaque: O Toque de Midas */}
          <div className="mt-8 rounded-3xl border border-[#b9fc01]/40 bg-gradient-to-r from-[#13180e] via-[#0d121d] to-[#0d0f17] p-6 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#b9fc01]">
                  <Target className="h-4 w-4" />
                  O Toque de Midas (Nenhuma plataforma de prompts tem isso)
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  Post bonito sem cliente no WhatsApp não paga boleto.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200 sm:text-base">
                  No Sábado, além de criar seus roteiros, artes e Reels, você liga o{" "}
                  <strong className="text-[#b9fc01]">CRM Completo + Equipe de Prospecção com IA</strong>{" "}
                  do CriativoOS, automatiza respostas do comentário para o Direct e aprova novas postagens respondendo apenas{" "}
                  <strong className="text-white">"1" no WhatsApp</strong>.
                </p>
              </div>
              <a
                href={ctaHref}
                target={hasExternalCheckout ? "_blank" : undefined}
                rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
                className="volt-button inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-extrabold uppercase tracking-wide sm:text-sm"
              >
                Quero resolver no Sábado
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 02: VOCÊ NÃO SAI COM ANOTAÇÃO. SAI COM 4 ATIVOS PRONTOS + MOCKUPS VIVOS */}
      <section className="border-b border-white/10 bg-[#0d0f17] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
                02 · Entregas Concretas
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Você não sai com caderno anotado. Sai com estes 4 ativos prontos no seu computador:
              </h2>
            </div>
            <a
              href="#agenda-sabado"
              className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01] hover:underline"
            >
              Ver passo a passo dos blocos →
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliverableCardsResolved.map((card) => (
              <div
                key={card.num}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#07080c] transition hover:border-[#b9fc01]/45"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#131622]">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080c] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 rounded-full border border-[#b9fc01]/40 bg-[#07080c]/85 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#b9fc01]">
                    {card.badge}
                  </div>
                  <div className="absolute bottom-3 left-3 font-mono text-xs font-black text-white">
                    ATIVO {card.num}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-extrabold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mockups Vivos: Mini-Kanban CRM + Aprovação "1" WhatsApp */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Mockup CRM + Prospecção IA */}
            <div className="rounded-3xl border border-white/10 bg-[#07080c] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#b9fc01]" />
                  <span className="font-mono text-xs font-bold uppercase text-white">
                    CRM Nativo + Equipe de Prospecção IA
                  </span>
                </div>
                <span className="rounded-full bg-[#31cf76]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#31cf76]">
                  Liberado no Passe Livre
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#0d0f17] p-3">
                  <div className="font-mono text-[10px] font-bold uppercase text-zinc-400">
                    Prospectados (IA)
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="rounded-lg border border-white/10 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Marina Imóveis</div>
                      <div className="font-mono text-[10px] text-[#b9fc01]">Direct enviado</div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Clínica Essência</div>
                      <div className="font-mono text-[10px] text-[#b9fc01]">Ficha PDF pronta</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#b9fc01]/30 bg-[#13180e]/50 p-3">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#b9fc01]">
                    Em Conversa (Direct)
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="rounded-lg border border-[#b9fc01]/25 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Dra. Camila Odont.</div>
                      <div className="font-mono text-[10px] text-[#31cf76]">Pediu proposta</div>
                    </div>
                    <div className="rounded-lg border border-[#b9fc01]/25 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Studio Bela Forma</div>
                      <div className="font-mono text-[10px] text-[#31cf76]">Agendou call</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#31cf76]/35 bg-[#0f1913] p-3">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#31cf76]">
                    Prontos p/ Fechar
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="rounded-lg border border-[#31cf76]/30 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Carla Consultoria</div>
                      <div className="font-mono text-[10px] text-[#31cf76]">WhatsApp ativo</div>
                    </div>
                    <div className="rounded-lg border border-[#31cf76]/30 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Turma Mentoria</div>
                      <div className="font-mono text-[10px] text-[#31cf76]">Link enviado</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mockup Aprovação "1" no WhatsApp */}
            <div className="rounded-3xl border border-white/10 bg-[#07080c] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-[#31cf76]" />
                  <span className="font-mono text-xs font-bold uppercase text-white">
                    Aprovação em 10 Segundos pelo WhatsApp
                  </span>
                </div>
                <span className="rounded-full bg-[#b9fc01]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#b9fc01]">
                  Zero publicação sem seu OK
                </span>
              </div>

              <div className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-white/10 bg-[#0d0f17] p-3.5 text-zinc-200">
                  <div className="font-mono text-[10px] font-bold text-[#b9fc01]">
                    CriativoOS · Seu Estúdio
                  </div>
                  <p className="mt-1">
                    Prévia da semana pronta: 1 Carrossel com seu Rosto Real + 1 Reel legendado + resposta automática no Direct ativada. Responda <strong className="text-white">1</strong> para publicar no horário programado.
                  </p>
                </div>

                <div className="ml-auto max-w-[60%] rounded-2xl rounded-tr-sm border border-[#31cf76]/40 bg-[#0f1913] px-4 py-2.5 text-right text-white">
                  <span className="font-display text-base font-extrabold text-[#31cf76]">1</span>
                  <div className="font-mono text-[10px] text-zinc-400">
                    Você aprovou do celular
                  </div>
                </div>

                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-[#31cf76]/30 bg-[#0d0f17] p-3 text-zinc-200">
                  <span className="font-mono text-[11px] font-bold text-[#31cf76]">
                    Confirmado!
                  </span>{" "}
                  Peças agendadas na conexão oficial e CRM monitorando novos comentários.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 03: AGENDA ENXUTA EM ACORDEÃO (SEXTA + 4 BLOCOS DE SÁBADO) */}
      <section id="agenda-sabado" className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
                03 · Agenda Enxuta Sem Desgaste
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
                45 minutos na Sexta para instalar. 1 manhã de Sábado para sair com tudo rodando.
              </h2>
            </div>
            <a
              href={ctaHref}
              target={hasExternalCheckout ? "_blank" : undefined}
              rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
              className="volt-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold uppercase tracking-wide"
            >
              Garantir minha vaga (R$ 9,90)
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 space-y-3">
            {AGENDA_STEPS.map((step, idx) => {
              const isOpen = openAgendaIdx === idx;
              return (
                <div
                  key={step.code}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen
                      ? "border-[#b9fc01]/50 bg-[#0d0f17]"
                      : "border-white/10 bg-[#0d0f17]/70 hover:border-white/25"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenAgendaIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase">
                        <span className="rounded-md bg-[#b9fc01]/15 px-2 py-0.5 text-[#b9fc01]">
                          {step.code}
                        </span>
                        <span className="text-zinc-400">{step.timing}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-extrabold text-white sm:text-xl">
                        {step.title}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#b9fc01] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-6 pt-4 sm:px-6">
                      <p className="text-sm font-medium text-zinc-300">{step.subtitle}</p>
                      <ul className="mt-4 space-y-2.5 text-sm text-zinc-200">
                        {step.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#31cf76]/30 bg-[#0f1913] px-4 py-3">
                        <div className="text-xs text-zinc-200 sm:text-sm">
                          <strong className="font-mono uppercase text-[#31cf76]">
                            Entrega pronta:{" "}
                          </strong>
                          {step.deliverable}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {step.motors.map((m) => (
                            <span
                              key={m}
                              className="rounded-full border border-white/10 bg-[#07080c] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-300"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 04: CALCULADORA INTERATIVA DAS 4 DORES (3 SLIDERS ESTILO SLING) */}
      <section className="border-b border-white/10 bg-[#0d0f17] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              04 · Faça Sua Conta Real
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Quanto tempo e dinheiro o Instagram está tirando de você hoje?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
              Arraste os três controles abaixo de acordo com a sua rotina atual e veja o peso real dessas 4 tarefas no seu mês e no seu ano.
            </p>
          </div>

          <ElectricBorder className="mt-10 rounded-3xl">
            <div className="rounded-3xl bg-[#07080c] p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* Sliders */}
                <div className="space-y-6 lg:col-span-7">
                  {/* Slider 1 */}
                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <label htmlFor="slider-research" className="font-semibold text-white">
                        Horas/semana pesquisando ideias e pensando no que gravar (Dores 1 e 3)
                      </label>
                      <span className="shrink-0 font-mono text-base font-extrabold text-[#b9fc01]">
                        {hoursResearch}h/sem
                      </span>
                    </div>
                    <input
                      id="slider-research"
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={hoursResearch}
                      onChange={(e) => setHoursResearch(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#b9fc01]"
                    />
                  </div>

                  {/* Slider 2 */}
                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <label htmlFor="slider-edit" className="font-semibold text-white">
                        Horas/semana sofrendo no Canva e tentando editar vídeos (Dores 2 e 4)
                      </label>
                      <span className="shrink-0 font-mono text-base font-extrabold text-[#b9fc01]">
                        {hoursEdit}h/sem
                      </span>
                    </div>
                    <input
                      id="slider-edit"
                      type="range"
                      min={1}
                      max={12}
                      step={1}
                      value={hoursEdit}
                      onChange={(e) => setHoursEdit(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#b9fc01]"
                    />
                  </div>

                  {/* Slider 3 */}
                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <label htmlFor="slider-agency" className="font-semibold text-white">
                        Quanto custaria pagar social media + editor + CRM/Direct por mês
                      </label>
                      <span className="shrink-0 font-mono text-base font-extrabold text-[#b9fc01]">
                        {formatBrl(monthlyAgencyCost)}/mês
                      </span>
                    </div>
                    <input
                      id="slider-agency"
                      type="range"
                      min={0}
                      max={4000}
                      step={100}
                      value={monthlyAgencyCost}
                      onChange={(e) => setMonthlyAgencyCost(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#b9fc01]"
                    />
                  </div>
                </div>

                {/* Output dinâmico */}
                <div className="rounded-2xl border border-[#b9fc01]/40 bg-[#0d0f17] p-6 lg:col-span-5">
                  <div className="font-mono text-[11px] font-bold uppercase text-zinc-400">
                    Impacto estimado na sua rotina
                  </div>

                  <div className="mt-4 space-y-4">
                    <div className="rounded-xl border border-white/10 bg-[#07080c] p-4">
                      <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                        <Clock className="h-4 w-4 text-[#b9fc01]" />
                        Tempo livre recuperado por mês
                      </div>
                      <div className="mt-1 font-display text-3xl font-black text-[#b9fc01]">
                        {monthlyHoursSaved} horas/mês
                      </div>
                      <div className="mt-1 text-xs text-zinc-400">
                        Para atender clientes, fechar vendas ou viver fora das telas.
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#07080c] p-4">
                      <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                        <Sparkles className="h-4 w-4 text-[#31cf76]" />
                        Economia anual estimada
                      </div>
                      <div className="mt-1 font-display text-3xl font-black text-white">
                        {formatBrl(annualSavings)}/ano
                      </div>
                      <div className="mt-1 text-xs text-zinc-400">
                        Sem mensalidade cara de equipe externa ou assinatura em dólar.
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 font-mono text-[11px] text-zinc-400">
                    Simulação ilustrativa baseada nos dados inseridos acima. Resultados variam conforme sua dedicação e mercado.
                  </p>
                </div>
              </div>
            </div>
          </ElectricBorder>
        </div>
      </section>

      {/* SEÇÃO 05: GRADE DE 11 PERFIS + 12o CARD "VAGA ABERTA · VOCÊ" */}
      <section className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              05 · Para Quem Funciona na Prática
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Se você vende seu trabalho ou conhecimento, o seu negócio cabe aqui:
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {PROFILES_GRID.map((item) => (
              <div
                key={item.role}
                className="rounded-2xl border border-white/10 bg-[#0d0f17] p-5 transition hover:border-[#b9fc01]/35"
              >
                <div className="font-display text-base font-extrabold text-white">
                  {item.role}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {item.outcome}
                </p>
              </div>
            ))}

            {/* 12o Card: Vaga Aberta · Você */}
            <a
              href={ctaHref}
              target={hasExternalCheckout ? "_blank" : undefined}
              rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
              className="flex flex-col justify-between rounded-2xl border-2 border-dashed border-[#b9fc01] bg-[#13180e] p-5 transition hover:bg-[#b9fc01]/15"
            >
              <div>
                <div className="font-mono text-[11px] font-bold uppercase text-[#b9fc01]">
                  Vaga aberta · Turma de Sábado
                </div>
                <div className="mt-1.5 font-display text-lg font-extrabold text-white">
                  O seu negócio aqui
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase text-[#b9fc01]">
                Entrar por R$ 9,90
                <ArrowRight className="h-4 w-4" />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* SEÇÃO 06: QUEM CONDUZ (ESPECÍFICA SILVANA OU DINÂMICA POR PARTNER) */}
      <section className="border-b border-white/10 bg-[#0d0f17] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <BorderGlow
            backgroundColor="rgba(7, 8, 12, 0.96)"
            colors={["#B9FC01", "#10b981", "#38bdf8"]}
            borderRadius={28}
            innerClassName="!p-6 sm:!p-10"
          >
            {isSilvanaBrand ? (
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <div className="relative mx-auto max-w-[380px] overflow-hidden rounded-3xl border border-[#b9fc01]/35 bg-[#07080c] p-2">
                    <img
                      src="/images/partners/silvana/bio-silvana-rosa.webp"
                      alt="Silvana Rosa, Partner Oficial CriativoOS"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                    />
                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#07080c]/92 px-3.5 py-2.5 backdrop-blur-md">
                      <div>
                        <div className="font-display text-sm font-extrabold text-white">
                          Silvana Rosa
                        </div>
                        <div className="font-mono text-[10px] font-bold uppercase text-[#b9fc01]">
                          Partner Oficial CriativoOS
                        </div>
                      </div>
                      <BadgeCheck className="h-5 w-5 text-[#b9fc01]" />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#b9fc01]">
                    <Award className="h-3.5 w-3.5" />
                    Quem conduz o Sábado Prático com você
                  </span>

                  <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
                    Sem palco. <span className="text-[#b9fc01]">Só operação prática.</span>
                  </h2>

                  <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    <p>
                      <strong className="text-white">Silvana Rosa</strong> veio da gestão de logística para o mercado digital em 2017 e já estruturou mais de{" "}
                      <strong className="text-white">25 negócios digitais do zero</strong>, acumulando mais de R$ 10 milhões em lançamentos ao lado de especialistas e mais de 1.000 mentorados formados.
                    </p>
                    <p>
                      Ao lado de <strong className="text-white">Ivan (criador do CriativoOS)</strong>, ela se uniu para tirar mulheres empreendedoras, corretoras, consultoras e mentoras do sufoco operacional: em vez de prometer teoria, os dois sentam com você na Sexta e no Sábado para instalar a máquina no seu computador.
                    </p>
                  </div>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {SILVANA_METRICS.map((m) => {
                      const Icon = m.icon;
                      return (
                        <div
                          key={m.value}
                          className="rounded-2xl border border-white/10 bg-[#0d0f17] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-2xl font-black text-[#b9fc01]">
                              {m.value}
                            </span>
                            <Icon className="h-4 w-4 text-[#b9fc01]" />
                          </div>
                          <div className="mt-1.5 text-xs text-zinc-300">{m.label}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <div className="relative mx-auto max-w-[380px] overflow-hidden rounded-3xl border border-[#b9fc01]/35 bg-[#07080c] p-2">
                    <img
                      src={heroPartnerImg}
                      alt={`${partnerLabel}, Partner Oficial CriativoOS`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                    />
                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#07080c]/92 px-3.5 py-2.5 backdrop-blur-md">
                      <div>
                        <div className="font-display text-sm font-extrabold text-white">
                          {partnerLabel}
                        </div>
                        <div className="font-mono text-[10px] font-bold uppercase text-[#b9fc01]">
                          {variant.coBranding.roleLabel || "Partner Oficial CriativoOS"}
                        </div>
                      </div>
                      <BadgeCheck className="h-5 w-5 text-[#b9fc01]" />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#b9fc01]">
                    <Award className="h-3.5 w-3.5" />
                    Condução Conjunta Ao Vivo
                  </span>

                  <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {partnerLabel} + <span className="text-[#b9fc01]">Ivan (CriativoOS)</span>
                  </h2>

                  <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    <p>
                      Em vez de entregar mais um curso gravado para você acumular teoria,{" "}
                      <strong className="text-white">{partnerLabel}</strong> e{" "}
                      <strong className="text-white">Ivan (criador do CriativoOS)</strong> conduzem você passo a passo na Sexta e no Sábado para instalar o sistema, criar seu conteúdo com rosto real, editar o 1o Reel e ligar o CRM de captação na prática.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </BorderGlow>
        </div>
      </section>

      {/* SEÇÃO 07: É PARA VOCÊ / NÃO É PARA VOCÊ */}
      <section className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#31cf76]/40 bg-[#0f1913] p-6 sm:p-8">
              <div className="font-mono text-xs font-extrabold uppercase text-[#31cf76]">
                É para você se:
              </div>
              <ul className="mt-5 space-y-3.5 text-sm text-zinc-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#31cf76]" />
                  <span>
                    Você quer resolver seu mês de conteúdo, artes com rosto real, Reels e captação no Direct em 1 única manhã prática.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#31cf76]" />
                  <span>
                    Tem um computador (Windows, Mac ou Linux) para instalar o CriativoOS na Sexta à noite com nossa ajuda ao vivo.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#31cf76]" />
                  <span>
                    Quer começar o seu infoproduto ou divulgar seus serviços e produtos sem depender de agência cara todo mês.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#31cf76]" />
                  <span>
                    Está disposta a executar passo a passo ao vivo no Sábado das 09h às 13h.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-red-500/30 bg-[#180d10] p-6 sm:p-8">
              <div className="font-mono text-xs font-extrabold uppercase text-red-400">
                Não é para você se:
              </div>
              <ul className="mt-5 space-y-3.5 text-sm text-zinc-300 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <span>
                    Você procura dinheiro milagroso ou fórmula mágica sem colocar a mão na massa durante o Sábado.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <span>
                    Você não tem acesso a nenhum computador (o sistema é instalado na sua máquina para rodar com segurança local).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <span>
                    Quer apenas assistir passivamente como um vídeo solto no YouTube sem executar as entregas.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 08: INSCRIÇÃO (ANCORAGEM LIMPA SEM PREÇO RISCADO MENTIROSO) */}
      <section
        id="inscricao-sabado-silvana"
        className="border-b border-white/10 bg-[#0d0f17] px-5 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              08 · Inscrição da Turma
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Uma manhã de Sábado. Sua máquina de conteúdo e clientes no ar.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
              Cobramos o valor simbólico de R$ 9,90 apenas para manter a sala cheia de mulheres comprometidas em instalar, criar e colocar para rodar juntas.
            </p>
          </div>

          {/* 3 passos pós-inscrição */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#07080c] p-5">
              <div className="font-mono text-xs font-black text-[#b9fc01]">PASSO 01</div>
              <div className="mt-1.5 font-display text-lg font-bold text-white">
                Você garante sua vaga
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Confirma sua inscrição simbólica de R$ 9,90 por Pix ou cartão e cai direto na página de preparação.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#07080c] p-5">
              <div className="font-mono text-xs font-black text-[#b9fc01]">PASSO 02</div>
              <div className="mt-1.5 font-display text-lg font-bold text-white">
                Entra no Grupo VIP + Pré-Live Sexta
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Sexta às 19h30 instalamos em 2 cliques, ativamos seu Trial 96h 100% liberado e geramos sua Ficha PDF.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#07080c] p-5">
              <div className="font-mono text-xs font-black text-[#b9fc01]">PASSO 03</div>
              <div className="mt-1.5 font-display text-lg font-bold text-white">
                Executa no Sábado das 09h às 13h
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Sai com 30 dias de roteiros, artes com Rosto Real, 1o Reel editado e leads reais no seu CRM.
              </p>
            </div>
          </div>

          {/* Card Escuro de Oferta Principal */}
          <div className="mt-8 rounded-3xl border-2 border-[#b9fc01] bg-[#07080c] p-6 shadow-[0_0_50px_rgba(185,252,1,0.14)] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#b9fc01]/40 bg-[#b9fc01]/12 px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#b9fc01]">
                  Passe Completo da Turma · Acesso Imediato
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Você recebe ao confirmar sua vaga:
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-zinc-200 sm:text-base">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>Pré-Live Ao Vivo na Sexta (19h30): Instalação Sem Medo em 2 cliques</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>Manhã Prática Ao Vivo no Sábado (09h às 13h) com {partnerLabel} e Ivan</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>
                      <strong className="text-white">Trial 96h 100% Liberado</strong> (18 Criativos, Rosto Real, Reels, CRM e Equipe de Prospecção IA abertos até Terça 23h59)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>10 Inteligências Artificiais gratuitas inclusas no aplicativo (zero API paga por fora)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>Acesso ao Grupo VIP da Turma + Ficha Estratégica em PDF do seu negócio</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0d0f17] p-6 text-center lg:col-span-5">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Ingresso Simbólico · Pagamento Único
                </div>
                <div className="mt-2 font-display text-5xl font-black text-[#b9fc01] sm:text-6xl">
                  R$ 9,90
                </div>
                <p className="mt-2 font-mono text-xs text-zinc-300">
                  Pix ou Cartão · Vagas limitadas para manter o suporte na sala
                </p>

                <a
                  href={ctaHref}
                  target={hasExternalCheckout ? "_blank" : undefined}
                  rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
                  className="volt-button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-extrabold uppercase tracking-wide"
                >
                  Garantir minha vaga por R$ 9,90
                  <ArrowRight className="h-4 w-4" />
                </a>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-400">
                  <ShieldCheck className="h-4 w-4 text-[#31cf76]" />
                  <span>Garantia incondicional de 7 dias · Risco zero</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 09: PERGUNTAS FREQUENTES */}
      <section className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              09 · Dúvidas Frequentes
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Perguntas frequentes
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {EVENT_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f17]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-white sm:px-6 sm:text-lg"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#b9fc01] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-zinc-300 sm:px-6">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL + RODAPÉ ENXUTO */}
      <section className="bg-[#0d0f17] px-5 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
            Sábado Prático · {partnerLabel} + CriativoOS
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Na segunda-feira você quer continuar travada nas mesmas 4 tarefas ou com seu mês pronto e clientes no CRM?
          </h2>
          <div className="mt-7 flex justify-center">
            <a
              href={ctaHref}
              target={hasExternalCheckout ? "_blank" : undefined}
              rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
              className="volt-button inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-extrabold uppercase tracking-wide sm:text-base"
            >
              Garantir minha vaga por R$ 9,90
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
          <p className="mt-4 font-mono text-xs text-zinc-400">
            Sexta 19h30 + Sábado 09h às 13h · Garantia de 7 dias · Nenhum resultado financeiro é garantido sem execução.
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#07080c] px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-3">
            <img
              src="/logo-criativoos-dark.svg"
              alt="CriativoOS"
              className="h-5 w-auto"
            />
            <span>· Partner Oficial {partnerLabel}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="hover:text-[#b9fc01]">
              Conhecer a página principal
            </a>
            <a
              href={`${SITE_URLS.domain}/ficha-do-negocio`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#b9fc01]"
            >
              Ficha do Negócio
            </a>
          </div>
        </div>
      </footer>

      {/* Botão flutuante WhatsApp opcional quando configurado */}
      {hasWhatsappSupport && (
        <a
          href={SILVANA_EVENT_LINKS.whatsappSupportUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Tirar dúvidas no WhatsApp"
          className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#31cf76]/50 bg-[#0f1913] px-4 py-3 text-xs font-bold text-[#31cf76] shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition hover:scale-105"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Dúvidas no WhatsApp</span>
        </a>
      )}
    </div>
  );
};

export default SabadoPraticoSilvanaPage;
