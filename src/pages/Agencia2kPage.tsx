import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  MessageCircle,
  MessageSquare,
  MonitorCheck,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { CriativoSymbol } from "../components/brand/CriativoSymbol";
import { BorderGlow } from "../components/fx/BorderGlow";
import { ElectricBorder } from "../components/fx/ElectricBorder";
import { AGENCIA_2K_LINKS, SITE_URLS } from "../config/campaignLinks";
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

const HERO_FUNNEL_STEPS = [
  { code: "01", label: "Prospecção CRM: 42 empresas locais", tag: "Bloco 1" },
  { code: "02", label: "Dossiê Estratégico PDF + Vitrine Web", tag: "Bloco 2" },
  { code: "03", label: "Posts, Reels e Direct pronto em 30 min", tag: "Bloco 3" },
  { code: "04", label: "4 clientes × R$ 500 = R$ 2.000/mês", tag: "Plano 2K" },
];

const NICHES_MARQUEE = [
  "Clínica Estética",
  "Dentista",
  "Hamburgueria",
  "Corretor de Imóveis",
  "Loja de Roupas",
  "Academia e Personal",
  "Advogado",
  "Pet Shop",
  "Barbearia",
  "Pizzaria",
  "Salão de Beleza",
  "Escritório Contábil",
];

const FOUR_ASSETS = [
  {
    num: "01",
    badge: "Pastas Isoladas",
    title: "Agência instalada com pastas por cliente",
    desc: "Cada empresa atendida fica em um ambiente blindado com identidade visual, fotos, logotipo e histórico separados sem misturar nada.",
    image: "/images/perfis/perfil-agencia.webp",
  },
  {
    num: "02",
    badge: "Toque de Midas",
    title: "30 a 50 empresas locais no seu CRM",
    desc: "Em vez de procurar cliente no escuro, a Equipe de Prospecção com IA levanta empresas reais com perfil fraco e organiza no seu CRM.",
    image: "/images/criativo-ia-operacao-v1-dark.webp",
  },
  {
    num: "03",
    badge: "Cavalo de Troia",
    title: "Dossiê PDF + Pacote demonstrativo pronto",
    desc: "Você gera Ficha Estratégica em PDF, Vitrine Web, carrosséis, 1o Reel editado e automação de Direct antes mesmo de pedir reunião.",
    image: "/images/criativo-ia-operacao-v2-editorial.webp",
  },
  {
    num: "04",
    badge: "Mostre Pronto",
    title: "Roteiro comercial para 4 × R$ 500/mês",
    desc: "Scripts prontos para WhatsApp e Direct apresentando o trabalho pronto e fechando pacotes recorrentes sem depender de anúncios.",
    image: "/images/criativo-ia-stories.webp",
  },
];

const AGENDA_STEPS: AgendaStep[] = [
  {
    code: "SEXTA · 19H30",
    timing: "45 minutos · Instalação Sem Medo",
    title: "Pré-Live de Setup: Máquina e 1a Pasta Prontas",
    subtitle: "Para você entrar no Sábado às 09h00 direto na prospecção e entrega comercial.",
    bullets: [
      "Instalação guiada do CriativoOS em 2 cliques no Windows, Mac ou Linux (sem programação nem tela preta).",
      "Ativação do Trial de 96 horas 100% liberado (CRM, Equipe de Prospecção IA, Pastas Isoladas e todos os 18 Criativos abertos).",
      "Seleção de uma das 10 IAs gratuitas inclusas e criação da primeira pasta isolada de demonstração.",
    ],
    deliverable: "Sistema rodando no seu computador e primeira pasta de cliente-alvo criada.",
    motors: ["Instalador 2 Cliques", "10 IAs Gratuitas", "Pastas Isoladas"],
  },
  {
    code: "SÁBADO · BLOCO 1",
    timing: "09h00 às 10h05 · O Toque de Midas",
    title: "Enchendo Seu CRM com 30 a 50 Empresas Locais Reais",
    subtitle: "Post bonito sem cliente pagante não paga boleto. Começamos pelo funil comercial.",
    bullets: [
      "Escolha da sua cidade e de 2 nichos locais com caixa rápido (clínicas, restaurantes, barbearias, corretoras).",
      "Execução da Equipe de Prospecção com IA para encontrar empresas reais que precisam de conteúdo e resposta no Direct.",
      "Organização imediata dos contatos no CRM Completo (Prospectado, Dossiê Enviado, Reunião e Fechado).",
    ],
    deliverable: "Pipeline real no seu CRM com 30 a 50 potenciais clientes prontos para abordagem.",
    motors: ["Equipe de Prospecção IA", "CRM Completo", "Pesquisa de Nicho"],
  },
  {
    code: "SÁBADO · BLOCO 2",
    timing: "10h05 às 11h00 · Cavalo de Troia Irrecusável",
    title: "Dossiê Estratégico PDF + Vitrine Web para o Cliente #1",
    subtitle: "Pare de mandar 'oi, faço social media' e chegue na conversa como consultor.",
    bullets: [
      "Engenharia reversa rápida do perfil da empresa-alvo e dos concorrentes locais dela.",
      "Geração da Ficha Estratégica em PDF apontando gargalos reais e oportunidades de captação no Instagram.",
      "Montagem de Vitrine Web apresentável que eleva o valor percebido do seu serviço logo no primeiro contato.",
    ],
    deliverable: "Dossiê Executivo PDF + Vitrine Web personalizados para disparar na segunda-feira.",
    motors: ["Ficha Estratégica PDF", "Engenharia Reversa", "Diretor de Entregáveis"],
  },
  {
    code: "SÁBADO · BLOCO 3",
    timing: "11h10 às 12h05 · Prova de Escala",
    title: "Pacote de Entrega em 30 Minutos: Posts, Reel, Direct e WhatsApp",
    subtitle: "Veja por que 1 única pessoa consegue atender 4 a 10 empresas sem virar refém do Canva.",
    bullets: [
      "Produção em lote de 1 semana demonstrativa dentro da pasta do cliente: Feed, Carrossel, Stories e Anúncio.",
      "Geração e legendagem de 1 Vídeo Reel editado e demonstração de preservação de Rosto Real.",
      "Ativação da automação Comentário para Direct (economizando ferramenta externa para o cliente) e aprovação respondendo 1 no WhatsApp.",
    ],
    deliverable: "Pacote demonstrativo completo pronto para encantar o empresário no WhatsApp.",
    motors: ["18 Criativos", "Automação Direct", "Aprovação WhatsApp 1"],
  },
  {
    code: "SÁBADO · BLOCO 4",
    timing: "12h05 às 13h00 · Plano 4 × R$ 500 até 10K",
    title: "Scripts 'Mostre Pronto' + Condição Fechada para Continuar",
    subtitle: "Como fechar seus primeiros contratos recorrentes e manter o ecossistema ativo.",
    bullets: [
      "Estrutura dos 3 pacotes da sua agência: Essencial (R$ 500/mês), Pro (R$ 1.000/mês) e Agência Full (R$ 2.000/mês).",
      "Scripts prontos de WhatsApp e Direct para enviar os Dossiês do CRM a partir da segunda-feira de manhã.",
      "Abertura da condição exclusiva da turma para manter clientes e CRMs ilimitados antes do Trial 96h encerrar na Terça às 23h59.",
    ],
    deliverable: "Scripts comerciais copiados e plano semanal para os primeiros 4 contratos.",
    motors: ["Scripts Mostre Pronto", "Multi-CRM Ilimitado", "Nuvem 24h Opcional"],
  },
];

const NICHES_GRID = [
  { niche: "Clínicas de Estética", ticket: "Ticket alto · alta recorrência" },
  { niche: "Consultórios Odontológicos", ticket: "Precisam de pacientes no Direct" },
  { niche: "Hamburguerias e Delivery", ticket: "Cardápio semanal + promoções" },
  { niche: "Corretores e Imobiliárias", ticket: "Reels de imóveis + CRM de leads" },
  { niche: "Lojas de Roupas e Moda", ticket: "Lançamentos diários nos Stories" },
  { niche: "Academias e Estúdios", ticket: "Planos mensais + captação local" },
  { niche: "Advogados e Contadores", ticket: "Autoridade e agenda qualificada" },
  { niche: "Pet Shops e Clínicas Vet", ticket: "Serviços recorrentes no bairro" },
  { niche: "Barbearias e Salões", ticket: "Lotar horários vazios na semana" },
  { niche: "Pizzarias e Restaurantes", ticket: "Cardápio visual + datas especiais" },
  { niche: "Empresas de Serviços Locais", ticket: "Orçamentos direto no WhatsApp" },
];

const COMPARISON_ROWS = [
  {
    item: "Prospecção de empresas e gestão de negociações",
    fragmented: "Planilhas soltas ou CRM pago à parte",
    criativo: "Equipe de Prospecção IA + CRM Completo nativos",
  },
  {
    item: "Diagnóstico comercial (Dossiê PDF + Vitrine Web)",
    fragmented: "Horas montando slides do zero no Canva",
    criativo: "Ficha Estratégica PDF + Vitrine gerados em minutos",
  },
  {
    item: "Produção de posts, carrosséis, Rosto Real e Reels",
    fragmented: "Assinaturas em dólar de IA + editor + banco de imagens",
    criativo: "18 Criativos inclusos + 10 IAs gratuitas sem taxa extra",
  },
  {
    item: "Automação de Comentário para Direct dos clientes",
    fragmented: "Custo extra em dólar por conta conectada",
    criativo: "Automação nativa incluída em pastas isoladas",
  },
  {
    item: "Aprovação do cliente antes de publicar",
    fragmented: "Grupos caóticos de WhatsApp e cobrança de prazo",
    criativo: "Prévia automática no WhatsApp aprovada respondendo 1",
  },
];

const FAQS = [
  {
    q: "Preciso já ter experiência como social media, saber design ou programar?",
    a: "Não. O evento foi desenhado para quem está começando do zero ou quer sair do trabalho braçal no Canva. Na Pré-Live de Sexta (19h30) fazemos a instalação em 2 cliques juntos e no Sábado você opera tudo por painéis simples em português.",
  },
  {
    q: "Por que começar estruturando clientes de R$ 500/mês?",
    a: "Porque R$ 500/mês é uma porta de entrada sem atrito para qualquer comércio local que quer posts consistentes e automação no Direct. Com 4 clientes você já soma R$ 2.000/mês recorrentes e ganha prova real para depois evoluir contratos para R$ 1.000 ou R$ 2.000/mês.",
  },
  {
    q: "Vou precisar gastar com tráfego pago ou aparecer no Instagram para conseguir clientes?",
    a: "Não. O Bloco 1 de Sábado usa a Equipe de Prospecção IA dentro do CriativoOS para encontrar empresas locais da sua cidade e organizar no CRM. Você aborda empresas reais mostrando um Dossiê PDF e pacote demonstrativo pronto, sem precisar gravar vídeos seus nem investir em anúncios.",
  },
  {
    q: "Vou pagar assinatura de ChatGPT, API em dólar ou ManyChat por fora?",
    a: "Não. O CriativoOS já traz 10 inteligências artificiais gratuitas inclusas para começar imediatamente, além de CRM nativo, Equipe de Prospecção, 18 Criativos e automação de Comentário para Direct integrados no mesmo aplicativo.",
  },
  {
    q: "O que precisa para participar? Funciona no celular ou precisa de computador?",
    a: "É necessário ter um computador (Windows, Mac ou Linux) para instalar o CriativoOS na Sexta à noite e construir sua operação no Sábado das 09h às 13h. Todos os recursos ficam 100% liberados durante o Trial de 96 horas até Terça às 23h59.",
  },
  {
    q: "O evento fica gravado e tem garantia?",
    a: "O treinamento é ao vivo no Zoom (Sexta 19h30 e Sábado 09h às 13h). Quem quiser levar a gravação vitalícia junto com o Mini-Playbook Comercial (contrato, proposta editável e scripts) pode adicionar direto no checkout. Seu ingresso de R$ 9,90 ainda tem garantia incondicional de 7 dias.",
  },
];

function formatBrl(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export const Agencia2kPage: React.FC = () => {
  const variant = useSiteVariant();
  const hasPartnerCoBranding =
    variant.coBranding.enabled && Boolean(variant.coBranding.label);
  const partnerLabel = hasPartnerCoBranding ? variant.coBranding.label : "";

  const fourAssetsResolved = FOUR_ASSETS.map((card, idx) => {
    if (!variant.salesPageOnly) return card;
    const partnerImages = [
      variant.media.formats.anuncio || card.image,
      variant.media.formats.editorial || card.image,
      variant.media.formats.carrossel || card.image,
      variant.media.formats.stories || card.image,
    ];
    return {
      ...card,
      image: partnerImages[idx] || card.image,
    };
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHeroStep, setActiveHeroStep] = useState(0);
  const [openAgendaIdx, setOpenAgendaIdx] = useState<number | null>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Calculadora Interativa Plano 2K -> 10K (comeca pe no chao em 4 x R$ 500)
  const [clients500, setClients500] = useState(4);
  const [clients1000, setClients1000] = useState(0);
  const [clients2000, setClients2000] = useState(0);

  const monthlyRevenue = clients500 * 500 + clients1000 * 1000 + clients2000 * 2000;
  const totalClients = clients500 + clients1000 + clients2000;
  const suggestedCrmLeads = Math.max(10, totalClients * 10);
  const estimatedWeeklyHours = Math.max(1, Math.round(totalClients * 0.8));

  const hasExternalCheckout =
    Boolean(AGENCIA_2K_LINKS.ticketCheckoutUrl) &&
    !AGENCIA_2K_LINKS.ticketCheckoutUrl.startsWith("#");

  const ctaHref = hasExternalCheckout
    ? AGENCIA_2K_LINKS.ticketCheckoutUrl
    : "#inscricao-agencia-2k";

  const hasWhatsappSupport =
    Boolean(AGENCIA_2K_LINKS.whatsappSupportUrl) &&
    !AGENCIA_2K_LINKS.whatsappSupportUrl.startsWith("#");

  const applyPreset = (c500: number, c1000: number, c2000: number) => {
    setClients500(c500);
    setClients1000(c1000);
    setClients2000(c2000);
  };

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
      setActiveHeroStep((prev) => (prev + 1) % HERO_FUNNEL_STEPS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#07080c] text-[#f8fafc] selection:bg-[#b9fc01] selection:text-[#07080c]">
      {/* Barra fixa de progresso de leitura */}
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-1 bg-white/5">
        <div
          className="h-full bg-[#b9fc01] shadow-[0_0_12px_rgba(185,252,1,0.75)] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Banner */}
      <div className="border-b border-[#b9fc01]/25 bg-[#0d0f17] px-4 py-2.5 text-center font-mono text-[11px] font-bold text-[#b9fc01] sm:text-xs">
        MINHA AGÊNCIA DE SOCIAL MEDIA COM I.A{hasPartnerCoBranding ? ` · ${partnerLabel.toUpperCase()}` : ""} · PLANO 2K (4 × R$ 500) · SEXTA 19H30 + SÁBADO 09H ÀS 13H · R$ 9,90
      </div>

      {/* Header Sticky */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080c]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a href="/" className="flex items-center gap-3 transition hover:opacity-90">
            <img
              src="/logo-criativoos-dark.svg"
              alt="CriativoOS"
              className="h-6 w-auto sm:h-7"
            />
            <span className="hidden rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-3 py-0.5 font-mono text-[11px] font-bold uppercase text-[#b9fc01] sm:inline-flex">
              {hasPartnerCoBranding ? `Plano 2K · by ${partnerLabel}` : "Plano 2K · Agência IA"}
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
        <div className="pointer-events-none absolute -top-24 left-1/3 h-[480px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(185,252,1,0.14)_0%,rgba(0,49,204,0.14)_48%,transparent_72%)] blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Esquerda: Headline + Subheadline + CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#b9fc01]/35 bg-[#131622]/90 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-200">
                <CriativoSymbol size={15} color="#B9FC01" />
                <span className="text-[#b9fc01]">Minha Agência de Social Media com I.A</span>
                <span className="text-zinc-500">·</span>
                <span>{hasPartnerCoBranding ? `${partnerLabel} + CriativoOS` : "Plano 2K"}</span>
              </div>

              <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
                Monte sua Agência de Social Media com I.A em 1 Sábado e estruture seus primeiros{" "}
                <span className="text-[#b9fc01]">R$ 2.000/mês</span> com apenas 4 clientes.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
                Sem experiência prévia, sem virar refém do Canva e sem gastar R$ 1 em anúncios. No Sábado de manhã (com Pré-Live de instalação na Sexta às 19h30), você ativa o único sistema com{" "}
                <strong className="text-white">Equipe de Prospecção IA + CRM Completo + Pastas Isoladas + 18 Criativos</strong>, prospecta empresas locais reais no seu CRM e sai com o diagnóstico e o pacote demonstrativo prontos para fechar contratos de R$ 500/mês.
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
                  href="#calculadora-agencia"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-bold text-white transition hover:border-[#b9fc01]/50 hover:bg-white/[0.08]"
                >
                  Simular meus clientes
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5 text-zinc-200">
                  <ShieldCheck className="h-4 w-4 text-[#b9fc01]" />
                  Trial 96h 100% liberado incluso (sem cadeados)
                </span>
                <span className="text-zinc-600">·</span>
                <span>Garantia incondicional de 7 dias</span>
              </div>
            </div>

            {/* Direita: Painel Vivo do Funil Agência 2K */}
            <div className="lg:col-span-5">
              <BorderGlow
                backgroundColor="rgba(13, 15, 23, 0.96)"
                colors={["#B9FC01", "#0031CC", "#31cf76"]}
                borderRadius={28}
                innerClassName="!p-5 sm:!p-6"
              >
                <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <img
                    src="/images/hero-cyber-operator-v2.png"
                    alt="Operação CriativoOS Agência com IA"
                    className="h-16 w-16 shrink-0 rounded-2xl border border-[#b9fc01]/40 bg-[#07080c] object-cover"
                  />
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#b9fc01]">
                      CRM + Prospecção + Estúdio
                    </div>
                    <h2 className="mt-1.5 truncate font-display text-lg font-extrabold text-white">
                      Operação Agência de 1 Pessoa
                    </h2>
                    <p className="font-mono text-[11px] text-zinc-400">
                      Sexta 19h30 (Setup) + Sábado 09h às 13h
                    </p>
                  </div>
                </div>

                {/* Passos animados */}
                <div className="mt-4 space-y-2.5">
                  {HERO_FUNNEL_STEPS.map((item, idx) => {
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

                {/* Barra de meta */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-[#07080c] p-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-zinc-400">Meta pé no chão (4 × R$ 500)</span>
                    <span className="font-bold text-[#b9fc01]">R$ 2.000/mês → 10K</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#b9fc01] transition-all duration-500"
                      style={{
                        width: `${((activeHeroStep + 1) / HERO_FUNNEL_STEPS.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </BorderGlow>
            </div>
          </div>

          {/* Faixa inferior de 4 colunas */}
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
                  Ao vivo no Zoom + Execução no PC
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Target className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
              <div>
                <div className="font-mono text-[11px] font-bold uppercase text-zinc-400">
                  Você sai com
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  30 a 50 leads no CRM + Dossiê PDF + Scripts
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

      {/* MARQUEE DE NICHOS LOCAIS */}
      <section className="overflow-hidden border-b border-white/10 bg-[#0d0f17] py-4">
        <div className="marquee-track-left items-center">
          {[...NICHES_MARQUEE, ...NICHES_MARQUEE].map((niche, idx) => (
            <div
              key={`${niche}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-[#07080c] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-200"
            >
              <span className="h-2 w-2 rounded-full bg-[#b9fc01]" />
              {niche}
            </div>
          ))}
        </div>
      </section>

      {/* SEÇÃO 01: O INIMIGO COMUM + O TOQUE DE MIDAS */}
      <section className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              01 · Por Que Tanta Gente Trava Tentando Começar
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              O mercado está cheio de prompts soltos. Mas ninguém fecha contrato mandando "oi, faço social media".
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#0d0f17] p-6 sm:p-7">
              <div className="font-mono text-xs font-black uppercase text-red-400">
                A Porta Fechada do Iniciante
              </div>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                Pedir orçamento frio sem prova nem portfólio
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Empresários recebem dezenas de mensagens genéricas toda semana. Quem tenta vender sem levar algo pronto é ignorado, ou fecha por pouco e passa o domingo inteiro preso no Canva sem tempo de atender novos clientes.
              </p>
            </div>

            <div className="rounded-3xl border border-[#b9fc01]/40 bg-[#13180e]/60 p-6 sm:p-7">
              <div className="font-mono text-xs font-black uppercase text-[#b9fc01]">
                A Virada "Mostre Pronto" (R$ 500 sem atrito)
              </div>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                Chegar na conversa com Dossiê PDF + Vitrine + Amostra pronta
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                No Sábado, você gera em minutos o diagnóstico em PDF e uma semana demonstrativa para a empresa. Oferecer um pacote inicial de R$ 500/mês (com automação de Direct que economiza ferramenta paga) torna o "sim" quase automático, e 4 contratos já somam R$ 2.000/mês.
              </p>
            </div>
          </div>

          {/* Caixa Destaque: Toque de Midas */}
          <div className="mt-8 rounded-3xl border border-[#b9fc01]/45 bg-gradient-to-r from-[#13180e] via-[#0d121d] to-[#0d0f17] p-6 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#b9fc01]">
                  <Sparkles className="h-4 w-4" />
                  O Toque de Midas · Exclusivo do CriativoOS
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  Todo mundo te vende "agente de IA pra criar post". Mas post bonito sem cliente não paga boleto.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200 sm:text-base">
                  O CriativoOS é o único ecossistema que junta na mesma tela{" "}
                  <strong className="text-[#b9fc01]">Equipe de Prospecção com IA + CRM Completo + Pastas Isoladas por Cliente + 18 Criativos + Automação Comentário para Direct</strong>. Você encontra o cliente, fecha, entrega e aprova tudo no WhatsApp com 1.
                </p>
              </div>
              <a
                href={ctaHref}
                target={hasExternalCheckout ? "_blank" : undefined}
                rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
                className="volt-button inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-extrabold uppercase tracking-wide sm:text-sm"
              >
                Quero montar no Sábado
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 02: 4 ATIVOS PRONTOS + MOCKUPS VIVOS (CRM B2B + APROVAÇÃO CLIENTE) */}
      <section className="border-b border-white/10 bg-[#0d0f17] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
                02 · Entregas Práticas do Sábado
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Você não sai com teoria. Sai com estes 4 ativos prontos para fechar clientes:
              </h2>
            </div>
            <a
              href="#agenda-agencia"
              className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01] hover:underline"
            >
              Ver os 4 blocos do Sábado →
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {fourAssetsResolved.map((card) => (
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

          {/* Mockups Vivos: Kanban CRM B2B + Aprovação WhatsApp do Cliente */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Kanban CRM B2B */}
            <div className="rounded-3xl border border-white/10 bg-[#07080c] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#b9fc01]" />
                  <span className="font-mono text-xs font-bold uppercase text-white">
                    CRM de Prospecção Local (Multi-Empresas)
                  </span>
                </div>
                <span className="rounded-full bg-[#31cf76]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#31cf76]">
                  100% Liberado no Trial
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#0d0f17] p-3">
                  <div className="font-mono text-[10px] font-bold uppercase text-zinc-400">
                    Prospectado (IA)
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="rounded-lg border border-white/10 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Odonto Prime</div>
                      <div className="font-mono text-[10px] text-zinc-400">Sem Reels ativos</div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Burger Artesanal</div>
                      <div className="font-mono text-[10px] text-zinc-400">Sem bot no Direct</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#b9fc01]/30 bg-[#13180e]/50 p-3">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#b9fc01]">
                    Dossiê Enviado
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="rounded-lg border border-[#b9fc01]/25 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Clínica Vivace</div>
                      <div className="font-mono text-[10px] text-[#b9fc01]">Abriu PDF + Call</div>
                    </div>
                    <div className="rounded-lg border border-[#b9fc01]/25 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Imob Central</div>
                      <div className="font-mono text-[10px] text-[#b9fc01]">Pediu proposta</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#31cf76]/35 bg-[#0f1913] p-3">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#31cf76]">
                    Fechado (Recorrente)
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="rounded-lg border border-[#31cf76]/30 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Barbearia Alfa</div>
                      <div className="font-mono text-[10px] text-[#31cf76]">R$ 500/mês</div>
                    </div>
                    <div className="rounded-lg border border-[#31cf76]/30 bg-[#07080c] p-2">
                      <div className="font-semibold text-white">Dra. Helena Est.</div>
                      <div className="font-mono text-[10px] text-[#31cf76]">R$ 1.000/mês</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mockup Aprovação WhatsApp pelo Cliente */}
            <div className="rounded-3xl border border-white/10 bg-[#07080c] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-[#31cf76]" />
                  <span className="font-mono text-xs font-bold uppercase text-white">
                    Seu Cliente Aprova Tudo no WhatsApp
                  </span>
                </div>
                <span className="rounded-full bg-[#b9fc01]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#b9fc01]">
                  Pasta 100% isolada
                </span>
              </div>

              <div className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-white/10 bg-[#0d0f17] p-3.5 text-zinc-200">
                  <div className="font-mono text-[10px] font-bold text-[#b9fc01]">
                    Sua Agência via CriativoOS
                  </div>
                  <p className="mt-1">
                    Olá, Dr. Ricardo! Seguem as prévias da semana da clínica (3 posts + 1 Reel + automação do Direct para agendamentos). Responda <strong className="text-white">1</strong> para aprovar a programação.
                  </p>
                </div>

                <div className="ml-auto max-w-[60%] rounded-2xl rounded-tr-sm border border-[#31cf76]/40 bg-[#0f1913] px-4 py-2.5 text-right text-white">
                  <span className="font-display text-base font-extrabold text-[#31cf76]">1</span>
                  <div className="font-mono text-[10px] text-zinc-400">
                    Cliente aprovou em 5s
                  </div>
                </div>

                <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[#31cf76]/30 bg-[#0d0f17] p-3 text-zinc-200">
                  <span className="font-mono text-[11px] font-bold text-[#31cf76]">
                    Publicação agendada!
                  </span>{" "}
                  Semana inteira da pasta Clínica Vivace programada sem reunião longa nem envio de 20 links.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 03: AGENDA EM ACORDEÃO INTERATIVO */}
      <section id="agenda-agencia" className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
                03 · Agenda Prática (Sexta + Sábado)
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
                45 minutos na Sexta para instalar. 1 manhã de Sábado para construir sua operação.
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

      {/* SEÇÃO 04: CALCULADORA INTERATIVA PÉ NO CHÃO (4 x R$ 500 = R$ 2.000 -> 10K) */}
      <section
        id="calculadora-agencia"
        className="border-b border-white/10 bg-[#0d0f17] px-5 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              04 · A Conta Pé No Chão (Do 2K ao 10K)
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Comece pé no chão (4 clientes = R$ 2.000/mês) e arraste para ver sua escala
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
              Escolha um cenário pronto ou ajuste os três pacotes da sua agência para enxergar quantos clientes e quantos leads no CRM você precisa.
            </p>

            {/* 3 Botoes de Preset */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => applyPreset(4, 0, 0)}
                className={`rounded-full border px-4 py-2 font-mono text-xs font-bold transition ${
                  clients500 === 4 && clients1000 === 0 && clients2000 === 0
                    ? "border-[#b9fc01] bg-[#b9fc01] text-[#07080c]"
                    : "border-white/15 bg-[#07080c] text-zinc-200 hover:border-[#b9fc01]/60"
                }`}
              >
                Começo Pé no Chão: R$ 2.000
              </button>
              <button
                type="button"
                onClick={() => applyPreset(4, 3, 0)}
                className={`rounded-full border px-4 py-2 font-mono text-xs font-bold transition ${
                  clients500 === 4 && clients1000 === 3 && clients2000 === 0
                    ? "border-[#b9fc01] bg-[#b9fc01] text-[#07080c]"
                    : "border-white/15 bg-[#07080c] text-zinc-200 hover:border-[#b9fc01]/60"
                }`}
              >
                Mês 2: R$ 5.000
              </button>
              <button
                type="button"
                onClick={() => applyPreset(2, 3, 3)}
                className={`rounded-full border px-4 py-2 font-mono text-xs font-bold transition ${
                  clients500 === 2 && clients1000 === 3 && clients2000 === 3
                    ? "border-[#b9fc01] bg-[#b9fc01] text-[#07080c]"
                    : "border-white/15 bg-[#07080c] text-zinc-200 hover:border-[#b9fc01]/60"
                }`}
              >
                Mês 3+: R$ 10.000
              </button>
            </div>
          </div>

          <ElectricBorder className="mt-8 rounded-3xl">
            <div className="rounded-3xl bg-[#07080c] p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* 3 Sliders */}
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <label htmlFor="slider-500" className="font-semibold text-white">
                        Clientes Pacote Essencial (R$ 500/mês · Posts + Automação Direct)
                      </label>
                      <span className="shrink-0 font-mono text-base font-extrabold text-[#b9fc01]">
                        {clients500} ({formatBrl(clients500 * 500)})
                      </span>
                    </div>
                    <input
                      id="slider-500"
                      type="range"
                      min={0}
                      max={10}
                      step={1}
                      value={clients500}
                      onChange={(e) => setClients500(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#b9fc01]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <label htmlFor="slider-1000" className="font-semibold text-white">
                        Clientes Pacote Pro (R$ 1.000/mês · + Reels + Criativos Anúncio)
                      </label>
                      <span className="shrink-0 font-mono text-base font-extrabold text-[#b9fc01]">
                        {clients1000} ({formatBrl(clients1000 * 1000)})
                      </span>
                    </div>
                    <input
                      id="slider-1000"
                      type="range"
                      min={0}
                      max={10}
                      step={1}
                      value={clients1000}
                      onChange={(e) => setClients1000(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#b9fc01]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <label htmlFor="slider-2000" className="font-semibold text-white">
                        Clientes Pacote Agência (R$ 2.000/mês · Full + CRM + Vitrine PDF)
                      </label>
                      <span className="shrink-0 font-mono text-base font-extrabold text-[#b9fc01]">
                        {clients2000} ({formatBrl(clients2000 * 2000)})
                      </span>
                    </div>
                    <input
                      id="slider-2000"
                      type="range"
                      min={0}
                      max={6}
                      step={1}
                      value={clients2000}
                      onChange={(e) => setClients2000(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#b9fc01]"
                    />
                  </div>
                </div>

                {/* Output dinâmico */}
                <div className="rounded-2xl border border-[#b9fc01]/40 bg-[#0d0f17] p-6 lg:col-span-5">
                  <div className="font-mono text-[11px] font-bold uppercase text-zinc-400">
                    Receita bruta mensal simulada
                  </div>
                  <div className="mt-1 font-display text-4xl font-black text-[#b9fc01] sm:text-5xl">
                    {formatBrl(monthlyRevenue)}
                    <span className="text-lg font-bold text-zinc-300">/mês</span>
                  </div>
                  <div className="mt-1 font-mono text-xs text-zinc-300">
                    Total de {totalClients} cliente{totalClients === 1 ? "" : "s"} em pastas isoladas
                  </div>

                  {/* Bloco Toque de Midas dinâmico */}
                  <div className="mt-5 space-y-2.5 rounded-xl border border-white/10 bg-[#07080c] p-4 text-xs">
                    <div className="font-mono text-[10px] font-bold uppercase text-[#31cf76]">
                      Dimensionamento Toque de Midas:
                    </div>
                    <div className="flex items-center justify-between text-zinc-200">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#b9fc01]" />
                        Empresas locais sugeridas no CRM:
                      </span>
                      <strong className="font-mono text-[#b9fc01]">~{suggestedCrmLeads}</strong>
                    </div>
                    <div className="flex items-center justify-between text-zinc-200">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#b9fc01]" />
                        Produção semanal no CriativoOS:
                      </span>
                      <strong className="font-mono text-white">~{estimatedWeeklyHours}h/sem</strong>
                    </div>
                    <div className="flex items-center justify-between text-zinc-200">
                      <span className="inline-flex items-center gap-1.5">
                        <TrendingUp className="h-3.5 w-3.5 text-[#31cf76]" />
                        Gasto obrigatório com anúncios:
                      </span>
                      <strong className="font-mono text-[#31cf76]">R$ 0</strong>
                    </div>
                  </div>

                  <p className="mt-4 font-mono text-[11px] leading-relaxed text-zinc-400">
                    Simulação ilustrativa de receita bruta. Nenhum resultado financeiro é garantido sem execução comercial, impostos e dedicação.
                  </p>
                </div>
              </div>
            </div>
          </ElectricBorder>
        </div>
      </section>

      {/* SEÇÃO 05: GRADE DE 11 NICHOS + 12o CARD "SUA AGÊNCIA" */}
      <section className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              05 · Onde Estão os Seus Primeiros 4 Clientes
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Empresas do seu bairro ou cidade que fecham rápido com Dossiê pronto:
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {NICHES_GRID.map((item) => (
              <div
                key={item.niche}
                className="rounded-2xl border border-white/10 bg-[#0d0f17] p-5 transition hover:border-[#b9fc01]/35"
              >
                <div className="font-display text-base font-extrabold text-white">
                  {item.niche}
                </div>
                <p className="mt-1.5 text-xs text-zinc-400">{item.ticket}</p>
              </div>
            ))}

            {/* 12o Card */}
            <a
              href={ctaHref}
              target={hasExternalCheckout ? "_blank" : undefined}
              rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
              className="flex flex-col justify-between rounded-2xl border-2 border-dashed border-[#b9fc01] bg-[#13180e] p-5 transition hover:bg-[#b9fc01]/15"
            >
              <div>
                <div className="font-mono text-[11px] font-bold uppercase text-[#b9fc01]">
                  Sua Agência · Plano 2K
                </div>
                <div className="mt-1.5 font-display text-lg font-extrabold text-white">
                  Seus primeiros 4 clientes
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

      {/* SEÇÃO 06: COMPARATIVO LIMPO (PILHA FRAGMENTADA VS CRIATIVOOS) */}
      <section className="border-b border-white/10 bg-[#0d0f17] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              06 · Vantagem de Margem
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Por que uma única pessoa entrega nível de agência inteira
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#07080c]">
            <div className="grid border-b border-white/10 bg-[#131622] px-5 py-3.5 font-mono text-xs font-bold uppercase sm:grid-cols-12">
              <div className="text-zinc-300 sm:col-span-4">Etapa da Agência</div>
              <div className="hidden text-red-400 sm:col-span-4 sm:block">Jeito Picado Tradicional</div>
              <div className="hidden text-[#b9fc01] sm:col-span-4 sm:block">Com CriativoOS</div>
            </div>
            <div className="divide-y divide-white/10">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.item} className="grid gap-3 px-5 py-4 text-sm sm:grid-cols-12 sm:items-center">
                  <div className="font-bold text-white sm:col-span-4">{row.item}</div>
                  <div className="text-xs text-zinc-400 sm:col-span-4">{row.fragmented}</div>
                  <div className="inline-flex items-start gap-2 text-xs font-semibold text-[#b9fc01] sm:col-span-4">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#31cf76]" />
                    <span>{row.criativo}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
                    Quer estruturar um negócio enxuto de serviços com IA (ou fazer transição de carreira) buscando os primeiros 4 clientes recorrentes de R$ 500/mês.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#31cf76]" />
                  <span>
                    Já trabalha como social media, designer ou gestor de tráfego e quer escalar entregas sem aumentar equipe.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#31cf76]" />
                  <span>
                    Tem computador (Windows, Mac ou Linux) para instalar o CriativoOS na Sexta e rodar ao vivo no Sábado.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#31cf76]" />
                  <span>
                    Está disposto a prospectar empresas reais usando o Dossiê PDF pronto já na segunda-feira seguinte.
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
                    Procura dinheiro fácil sem conversar com empresas ou enviar os diagnósticos gerados pela IA.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <span>
                    Não tem computador disponível para instalar o sistema de operação multi-clientes.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <span>
                    Quer colecionar mais um curso teórico gravado em vez de colocar a mão na massa no Sábado.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 08: INSCRIÇÃO R$ 9,90 (SEM PREÇO RISCADO MENTIROSO) */}
      <section
        id="inscricao-agencia-2k"
        className="border-b border-white/10 bg-[#0d0f17] px-5 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              08 · Inscrição da Turma Plano 2K
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Um Sábado de execução. Sua Agência de IA com leads no CRM e pacote pronto.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
              O ingresso simbólico de R$ 9,90 garante que a sala receba apenas operadores comprometidos em instalar o sistema e construir sua carteira inicial.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#07080c] p-5">
              <div className="font-mono text-xs font-black text-[#b9fc01]">PASSO 01</div>
              <div className="mt-1.5 font-display text-lg font-bold text-white">
                Garante sua vaga por R$ 9,90
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Confirma por Pix ou cartão e entra direto no Grupo VIP da turma.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#07080c] p-5">
              <div className="font-mono text-xs font-black text-[#b9fc01]">PASSO 02</div>
              <div className="mt-1.5 font-display text-lg font-bold text-white">
                Instala na Pré-Live de Sexta (19h30)
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Ativamos em 2 cliques seu Trial 96h 100% liberado (tudo aberto até Terça 23h59).
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#07080c] p-5">
              <div className="font-mono text-xs font-black text-[#b9fc01]">PASSO 03</div>
              <div className="mt-1.5 font-display text-lg font-bold text-white">
                Monta sua Agência no Sábado (09h às 13h)
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Sai com 30 a 50 empresas no CRM, Dossiê PDF, pacote pronto e scripts 4 × R$ 500.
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
                  O que você recebe ao confirmar sua inscrição:
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-zinc-200 sm:text-base">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>Pré-Live Ao Vivo na Sexta (19h30): Instalação Sem Medo + 1a pasta de cliente</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>Manhã Prática Ao Vivo no Sábado (09h às 13h): CRM + Dossiê + Entrega + Scripts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>
                      <strong className="text-white">Trial 96h 100% Liberado</strong> (Equipe de Prospecção IA + CRM + 18 Criativos + Rosto Real + Reels abertos até Terça 23h59)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>10 Inteligências Artificiais gratuitas inclusas (zero gasto em dólar)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#b9fc01]" />
                    <span>Grupo VIP da Turma + acesso à Ficha Estratégica do Negócio em PDF</span>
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
                  Pix ou Cartão · Vagas limitadas por turma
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

      {/* SEÇÃO 09: FAQ EXPANSÍVEL */}
      <section className="border-b border-white/10 bg-[#07080c] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
              09 · Perguntas Frequentes
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Dúvidas frequentes
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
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

      {/* CTA FINAL + RODAPÉ */}
      <section className="bg-[#0d0f17] px-5 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
            Minha Agência de Social Media com I.A · Plano 2K
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Na segunda-feira você quer continuar só olhando ou disparando Dossiês prontos para seus primeiros 4 clientes?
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
            Sexta 19h30 + Sábado 09h às 13h · Garantia de 7 dias · Nenhum resultado financeiro é garantido sem execução comercial.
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
            <span>· {hasPartnerCoBranding ? `Partner Oficial ${partnerLabel}` : "Operação Agência 2K"}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="hover:text-[#b9fc01]">
              Conhecer o CriativoOS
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

      {hasWhatsappSupport && (
        <a
          href={AGENCIA_2K_LINKS.whatsappSupportUrl}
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

export default Agencia2kPage;
