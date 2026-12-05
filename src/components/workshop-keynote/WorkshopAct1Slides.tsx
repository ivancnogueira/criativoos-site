import React, { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  Check,
  Cloud,
  Cpu,
  FileText,
  FolderLock,
  Globe,
  KeyRound,
  Layers,
  Lock,
  MessageSquare,
  PenTool,
  Sparkles,
  Unlock,
  UserCheck,
  Users,
  Video,
  X,
} from "lucide-react";
import { BorderGlow } from "../fx/BorderGlow";
import { OfferQrCode } from "../keynote/OfferQrCode";

interface Props {
  slideId: number;
}

export const WorkshopAct1Slides: React.FC<Props> = ({ slideId }) => {
  const [selectedVote, setSelectedVote] = useState<1 | 2 | 3 | null>(null);

  // SLIDE 1: CAPA LIMPA DE PALCO
  if (slideId === 1) {
    const acts = [
      { num: "1º ATO", label: "Mercado & Consultoria" },
      { num: "2º ATO", label: "Prática & Automação" },
      { num: "3º ATO", label: "Oferta & Planos" },
    ];

    return (
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 text-left lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="grid gap-3">
            {acts.map((item, idx) => (
              <div
                key={item.num}
                className={`flex items-center justify-between rounded-2xl border px-5 py-4 backdrop-blur-xl ${
                  idx === 0
                    ? "border-[#B9FC01]/45 bg-[#12180E]/90"
                    : "border-white/12 bg-[#11141B]/90"
                }`}
              >
                <span className="font-mono text-xs font-extrabold tracking-widest text-[#B9FC01]">
                  {item.num}
                </span>
                <span className="font-display text-lg font-extrabold text-white sm:text-xl">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-zinc-300">
            <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
              Windows · Mac · Linux
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
              10 IAs Gratuitas
            </span>
            <span className="rounded-full border border-[#B9FC01]/35 bg-[#B9FC01]/10 px-3.5 py-1.5 text-[#B9FC01]">
              3 Materiais Desbloqueados Ao Vivo
            </span>
          </div>
        </div>

        {/* Palco Visual Cyberpunk */}
        <div className="relative flex min-h-[340px] items-end justify-center overflow-hidden rounded-3xl border border-[#B9FC01]/30 bg-[#0B0E14] px-4 pt-6 sm:min-h-[390px] lg:col-span-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(185,252,1,0.25),transparent_65%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#07080C] via-[#07080C]/75 to-transparent" />
          <img
            src="/images/avatars/estrategista.png"
            alt="Estrategista Editorial"
            className="relative z-10 -mr-10 h-52 w-auto object-contain opacity-90 sm:h-64"
          />
          <img
            src="/images/hero-cyber-operator-v2.png"
            alt="Operadora Cyber CriativoOS"
            className="relative z-20 h-72 w-auto object-contain drop-shadow-[0_0_32px_rgba(185,252,1,0.3)] sm:h-84"
          />
          <img
            src="/images/avatars/editor_video.png"
            alt="Editor de Video"
            className="relative z-10 -ml-10 h-52 w-auto object-contain opacity-90 sm:h-64"
          />
        </div>
      </div>
    );
  }

  // SLIDE 2 (NOVO): AVISO DOS 3 ENTREGAVEIS COM SENHA AO VIVO
  if (slideId === 2) {
    const deliverables = [
      {
        badge: "1º ATO",
        title: "Playbook Consultor & Agência B2B",
        sub: "Benchmarks Brasil, Call 30 min, 5 scripts e SLAs",
        highlight: false,
      },
      {
        badge: "2º ATO",
        title: "Guia Oficial do Aluno (7 Dias)",
        sub: "Checklist 4 cliques, blueprint e comandos prontos",
        highlight: false,
      },
      {
        badge: "ATÉ O FINAL · SURPRESA",
        title: "3º Bônus Surpresa Exclusivo",
        sub: "Liberado só no final para quem ficar até a reta decisiva",
        highlight: true,
      },
    ];

    return (
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 text-left lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-9">
          {deliverables.map((item) => (
            <div
              key={item.title}
              className={`flex flex-col justify-between rounded-3xl border p-6 ${
                item.highlight
                  ? "border-[#B9FC01] bg-[#13190E] shadow-[0_0_40px_rgba(185,252,1,0.16)]"
                  : "border-white/15 bg-[#12151C]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-extrabold ${
                      item.highlight
                        ? "bg-[#B9FC01] text-[#050608]"
                        : "bg-white/10 text-[#B9FC01]"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <Lock className="h-5 w-5 text-zinc-400" />
                </div>
                <h3 className="mt-5 font-display text-xl font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-zinc-300">{item.sub}</p>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-xl border border-white/10 bg-black/45 px-3.5 py-2.5 font-mono text-xs font-bold text-zinc-400">
                <KeyRound className="h-4 w-4 text-[#B9FC01]" />
                <span>SENHA REVELADA AO VIVO</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#B9FC01]/45 bg-[#12180E] p-6 text-center lg:col-span-3">
          <OfferQrCode
            url="https://criativoos.com.br/entregaveis-workshop"
            label="Cofre de Entregáveis"
            highlighted
            compact
          />
          <div className="mt-3 font-mono text-xs font-extrabold text-[#B9FC01]">
            /entregaveis-workshop
          </div>
          <p className="mt-1 text-xs font-medium text-zinc-300">
            Salve esta página aberta para digitar cada senha
          </p>
        </div>
      </div>
    );
  }

  // SLIDE 3: CHECK-IN DA SALA (LIMPO E INTERATIVO)
  if (slideId === 3) {
    const options = [
      {
        num: 1 as const,
        icon: UserCheck,
        title: "Meu Negócio",
        tag: "Automatizar minha rotina",
      },
      {
        num: 2 as const,
        icon: Briefcase,
        title: "Atender Clientes",
        tag: "Consultor ou Agência",
      },
      {
        num: 3 as const,
        icon: Building2,
        title: "Os Dois",
        tag: "Escala própria + B2B",
      },
    ];

    return (
      <div className="mx-auto grid w-full max-w-5xl gap-6 text-left md:grid-cols-3">
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = selectedVote === opt.num;
          return (
            <button
              key={opt.num}
              type="button"
              onClick={() => setSelectedVote(opt.num)}
              className={`flex flex-col justify-between rounded-3xl border p-8 text-left transition duration-200 active:scale-[0.98] ${
                active
                  ? "border-[#B9FC01] bg-[#13190E] shadow-[0_0_45px_rgba(185,252,1,0.22)]"
                  : "border-white/15 bg-[#12151C] hover:border-white/35"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B9FC01] font-display text-3xl font-extrabold text-[#050608]">
                  {opt.num}
                </span>
                <Icon className="h-7 w-7 text-[#B9FC01]" />
              </div>

              <div className="mt-10">
                <h3 className="font-display text-3xl font-extrabold text-white">{opt.title}</h3>
                <p className="mt-2 font-mono text-sm font-bold text-[#B9FC01]">{opt.tag}</p>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  // SLIDE 4: BABÁ DA IA VS. SISTEMA OPERACIONAL NO PC
  if (slideId === 4) {
    return (
      <div className="mx-auto grid w-full max-w-5xl gap-6 text-left lg:grid-cols-2">
        <div className="rounded-3xl border border-red-500/35 bg-[#171012] p-8 sm:p-10">
          <div className="font-mono text-xs font-extrabold tracking-widest text-red-400">
            MODELO COMUM · BABÁ DA IA
          </div>
          <h3 className="mt-3 font-display text-3xl font-extrabold text-white">
            Chat solto no navegador
          </h3>
          <ul className="mt-8 space-y-4 text-lg font-semibold text-zinc-200 sm:text-xl">
            {[
              "10 abas abertas",
              "Copiar e colar manual",
              "Sem memória da marca",
              "Créditos travados em dólar",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <X className="h-5 w-5 shrink-0 text-red-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <BorderGlow
          backgroundColor="rgba(16, 22, 14, 0.96)"
          colors={["#B9FC01", "#31cf76", "#38bdf8"]}
          borderRadius={24}
          innerClassName="flex h-full flex-col justify-between !p-8 sm:!p-10"
        >
          <div>
            <div className="font-mono text-xs font-extrabold tracking-widest text-[#B9FC01]">
              ARQUITETURA CRIATIVOOS
            </div>
            <h3 className="mt-3 font-display text-3xl font-extrabold text-white">
              Sistema no seu PC
            </h3>
            <ul className="mt-8 space-y-4 text-lg font-semibold text-white sm:text-xl">
              {[
                "Pastas e arquivos reais",
                "Memória fixa do negócio",
                "Equipe coordenada",
                "Rotinas rodando 24h",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </BorderGlow>
      </div>
    );
  }

  // SLIDE 5: O PESO REAL DA OPERAÇÃO ATUAL (4 A 6 ESPECIALISTAS POR CONTA)
  if (slideId === 5) {
    const roles = [
      { icon: FileText, title: "Estratégia & Pauta", sub: "Calendário, ofertas e SEO" },
      { icon: PenTool, title: "Copy & Ganchos", sub: "Legendas, ads e retenção" },
      { icon: Video, title: "Design & Cortes", sub: "Carrosséis, Reels e motion" },
      { icon: BarChart3, title: "Automação & Dados", sub: "WhatsApp, CRM e métricas" },
    ];

    return (
      <div className="mx-auto w-full max-w-6xl space-y-6 text-left">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl border border-[#B9FC01]/45 bg-[#12180E] p-8 sm:p-10 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#B9FC01]">
                OPERAÇÃO DIGITAL HOJE
              </span>
              <Users className="h-6 w-6 text-[#B9FC01]" />
            </div>
            <div className="my-6 font-display text-6xl font-extrabold text-white sm:text-7xl">
              4 a 6
            </div>
            <div className="font-display text-2xl font-extrabold text-[#B9FC01]">
              especialistas por conta
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {roles.map((r) => {
              const Icon = r.icon;
              return (
                <div
                  key={r.title}
                  className="rounded-2xl border border-white/15 bg-[#12151C] p-6"
                >
                  <Icon className="h-6 w-6 text-[#B9FC01]" />
                  <h3 className="mt-4 font-display text-xl font-extrabold text-white">
                    {r.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-zinc-400">{r.sub}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-center font-display text-lg font-bold text-zinc-200">
          Sem um sistema central, você vira essa equipe inteira ou paga caro por ela.
        </div>
      </div>
    );
  }

  // SLIDE 6: OS 3 NÍVEIS DE USO DA IA NO MERCADO
  if (slideId === 6) {
    const levels = [
      {
        step: "NÍVEL 01",
        title: "Curioso",
        bullets: ["Prompts soltos no chat", "Textos genéricos", "Zero padrão visual"],
        highlight: false,
      },
      {
        step: "NÍVEL 02",
        title: "Usuário",
        bullets: ["Ferramentas isoladas", "Canva + Chat + Planilha", "Trabalho braçal seu"],
        highlight: false,
      },
      {
        step: "NÍVEL 03",
        title: "Operador de Sistema",
        bullets: ["Agentes + Pastas + Apps", "Aprovação no WhatsApp", "Escala com clientes"],
        highlight: true,
      },
    ];

    return (
      <div className="mx-auto grid w-full max-w-6xl gap-5 text-left md:grid-cols-3">
        {levels.map((lvl) => (
          <div
            key={lvl.step}
            className={`flex flex-col justify-between rounded-3xl border p-8 ${
              lvl.highlight
                ? "border-[#B9FC01] bg-[#13190E] shadow-[0_0_45px_rgba(185,252,1,0.16)]"
                : "border-white/12 bg-[#12151C]"
            }`}
          >
            <div>
              <span
                className={`inline-block rounded-full px-3.5 py-1 font-mono text-xs font-extrabold ${
                  lvl.highlight ? "bg-[#B9FC01] text-[#050608]" : "bg-white/10 text-zinc-400"
                }`}
              >
                {lvl.step}
              </span>
              <h3 className="mt-5 font-display text-3xl font-extrabold text-white">{lvl.title}</h3>
            </div>

            <ul className="mt-8 space-y-3 text-base font-semibold text-zinc-200 sm:text-lg">
              {lvl.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      lvl.highlight ? "bg-[#B9FC01]" : "bg-zinc-500"
                    }`}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  // SLIDE 7: 4 PILARES DE AUTOMAÇÃO DO NEGÓCIO
  if (slideId === 7) {
    const pillars = [
      {
        icon: Cpu,
        title: "Operador de PC",
        bullets: ["Abre pastas locais", "Atualiza planilhas"],
      },
      {
        icon: Globe,
        title: "Navegador Seguro",
        bullets: ["Pesquisa concorrentes", "Pausa antes de senhas"],
      },
      {
        icon: Layers,
        title: "+253 Aplicativos",
        bullets: ["Drive, Gmail, Notion", "Zero taxa por execução"],
      },
      {
        icon: Bot,
        title: "15 Criativos + Zap",
        bullets: ["Conteúdo com rosto real", "Publica respondendo 1"],
      },
    ];

    return (
      <div className="mx-auto grid w-full max-w-5xl gap-5 text-left sm:grid-cols-2">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-7 sm:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B9FC01]/15 text-[#B9FC01]">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-2xl font-extrabold text-white">{item.title}</h3>
              </div>
              <ul className="mt-6 space-y-2 text-base font-semibold text-zinc-200 sm:text-lg">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#B9FC01]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    );
  }

  // SLIDE 8: QUANTO CUSTA MANTER MARKETING NO BRASIL HOJE (SEM MIDIA PAGA)
  if (slideId === 8) {
    const benchmarks = [
      {
        tag: "1 ANALISTA CLT · CAGED",
        title: "Contratação Interna",
        cost: "~R$ 4.900",
        unit: "/mês",
        line1: "Salário base R$ 2.900 + encargos",
        line2: "1 pessoa cobrindo todas as frentes",
        highlight: false,
      },
      {
        tag: "PME / NEGÓCIO LOCAL",
        title: "Enxuto a Estruturado",
        cost: "R$ 2.800 a 12 mil",
        unit: "/mês",
        line1: "Equipe / agência: R$ 2,5k a 12k",
        line2: "Ferramentas avulsas: R$ 300 a 800",
        highlight: true,
      },
      {
        tag: "EMPREENDEDOR DIGITAL",
        title: "Enxuto ao Squad de Escala",
        cost: "R$ 5.600 a 37 mil+",
        unit: "/mês",
        line1: "Equipe + cortes: R$ 5k a 35k+",
        line2: "Stack IA & tokens: R$ 600 a 2.000",
        highlight: false,
      },
    ];

    return (
      <div className="mx-auto w-full max-w-6xl space-y-5 text-left">
        <div className="grid gap-5 md:grid-cols-3">
          {benchmarks.map((b) => (
            <div
              key={b.tag}
              className={`flex flex-col justify-between rounded-3xl border p-7 ${
                b.highlight
                  ? "border-[#B9FC01]/50 bg-[#12180E]"
                  : "border-white/15 bg-[#12151C]"
              }`}
            >
              <div>
                <div className="font-mono text-xs font-extrabold text-[#B9FC01]">{b.tag}</div>
                <div className="mt-2 font-display text-lg font-bold text-zinc-200">{b.title}</div>
                <div className="mt-5 font-display text-3xl font-extrabold text-white sm:text-4xl">
                  {b.cost}
                  <span className="text-lg text-zinc-400">{b.unit}</span>
                </div>
              </div>

              <div className="mt-6 space-y-1.5 border-t border-white/10 pt-4 text-sm font-semibold text-zinc-300">
                <div>• {b.line1}</div>
                <div>• {b.line2}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-center font-mono text-xs font-bold text-zinc-300 sm:text-sm">
          Stack separado de IA e automações (DM, agendamento, fluxos):{" "}
          <span className="text-[#B9FC01]">R$ 300 a R$ 2.000/mês</span> adicionais.
        </div>
      </div>
    );
  }

  // SLIDE 9: OPORTUNIDADE 2027 (COM LASTRO REAL CAGED + ECONOMIA DA PME)
  if (slideId === 9) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-5 text-left">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-8 sm:p-10">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-zinc-400">
              CAMINHO 01 · SEU NEGÓCIO
            </span>
            <div className="mt-6 font-display text-5xl font-extrabold text-white sm:text-6xl">
              R$ 4.900+<span className="text-2xl text-zinc-400">/mês</span>
            </div>
            <p className="mt-4 text-lg font-semibold text-zinc-300">
              Economia frente a 1 CLT (CAGED) ou operação PME enxuta + stack de IA
            </p>
          </div>

          <BorderGlow
            backgroundColor="rgba(16, 22, 14, 0.96)"
            colors={["#B9FC01", "#31cf76", "#38bdf8"]}
            borderRadius={24}
            innerClassName="flex h-full flex-col justify-between !p-8 sm:!p-10"
          >
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#B9FC01]">
              CAMINHO 02 · CONSULTOR / AGÊNCIA
            </span>
            <div className="mt-6 font-display text-4xl font-extrabold text-[#B9FC01] sm:text-5xl">
              R$ 1.500 a R$ 3.500
              <span className="text-xl text-zinc-200">/mês por cliente</span>
            </div>
            <p className="mt-4 text-lg font-semibold text-white">
              Metade do custo tradicional de uma PME, entregando sistema + WhatsApp
            </p>
          </BorderGlow>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-center font-display text-lg font-bold text-zinc-200">
          Para o empresário é redução de custo. Para você é receita recorrente.
        </div>
      </div>
    );
  }

  // SLIDE 10: REPLICAÇÃO EM PASTAS ISOLADAS
  if (slideId === 10) {
    const workspaces = [
      { name: "Sua Marca", tag: "Operação Própria", accent: true },
      { name: "Clínica Odonto", tag: "Cliente 01", accent: false },
      { name: "Advocacia", tag: "Cliente 02", accent: false },
      { name: "+ Ilimitados", tag: "Clientes B2B", accent: true },
    ];

    return (
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <div className="mx-auto inline-flex items-center gap-3 rounded-2xl border border-[#B9FC01] bg-[#13190E] px-8 py-4 shadow-[0_0_40px_rgba(185,252,1,0.18)]">
          <Cloud className="h-6 w-6 text-[#B9FC01]" />
          <span className="font-display text-xl font-extrabold text-white">
            1 Instalação CriativoOS
          </span>
        </div>

        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {workspaces.map((ws) => (
            <div
              key={ws.name}
              className={`rounded-3xl border p-6 ${
                ws.accent
                  ? "border-[#B9FC01]/45 bg-[#12180E]"
                  : "border-white/15 bg-[#12151C]"
              }`}
            >
              <FolderLock className="h-6 w-6 text-[#B9FC01]" />
              <div className="mt-5 font-mono text-xs font-bold text-zinc-400">{ws.tag}</div>
              <div className="mt-1 font-display text-xl font-extrabold text-white">{ws.name}</div>
              <div className="mt-4 space-y-1 text-xs font-semibold text-zinc-300">
                <div>• Ficha própria</div>
                <div>• Fotos &amp; tom isolados</div>
                <div>• Zero mistura</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SLIDE 11 (MOVIDO): SENHA #1 DO 1º ATO - PLAYBOOK CONSULTOR & AGENCIA DE IA (LOGO APOS SLIDE 10)
  if (slideId === 11) {
    return (
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 text-left lg:grid-cols-12">
        <BorderGlow
          backgroundColor="rgba(16, 22, 14, 0.96)"
          colors={["#B9FC01", "#31cf76", "#38bdf8"]}
          borderRadius={28}
          className="lg:col-span-8"
          innerClassName="flex flex-col justify-between !p-8 sm:!p-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-widest text-[#B9FC01]">
              <Unlock className="h-4 w-4" />
              ENTREGA DO 1º ATO · DOWNLOAD LIBERADO
            </div>

            <div className="mt-5 rounded-2xl border border-[#B9FC01]/45 bg-black/55 px-6 py-5 text-center sm:text-left">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-400">
                SENHA DE DESBLOQUEIO
              </div>
              <div className="mt-1 font-mono text-4xl font-extrabold tracking-widest text-[#B9FC01] sm:text-5xl">
                CONSULTOR2027
              </div>
            </div>

            <ul className="mt-6 space-y-2.5 text-base font-semibold text-zinc-100">
              <li className="flex items-center gap-2.5">
                <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
                <span>Benchmarks Brasil + Margem B2B vs. agências tradicionais</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
                <span>Call Diagnóstica de 30 min + 5 Scripts + 5 Objeções</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
                <span>Pacotes R$ 1.200 a R$ 6.000/mês + Onboarding 14d &amp; SLAs</span>
              </li>
            </ul>
          </div>
        </BorderGlow>

        <div className="flex flex-col items-center justify-center rounded-3xl border border-white/15 bg-[#12151C] p-6 text-center lg:col-span-4">
          <OfferQrCode
            url="https://criativoos.com.br/entregaveis-workshop"
            label="Baixar Playbook"
            highlighted
          />
          <div className="mt-4 font-mono text-xs font-extrabold text-[#B9FC01]">
            criativoos.com.br/entregaveis-workshop
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 12: ESTEIRA DO CONSULTOR B2B EM 4 PASSOS
  if (slideId === 12) {
    const steps = [
      { num: "01", icon: FileText, title: "Diagnóstico", detail: "Ficha PDF em 30 min" },
      { num: "02", icon: Globe, title: "Raio-X", detail: "Brechas de concorrentes" },
      { num: "03", icon: Sparkles, title: "Produção", detail: "Posts + Rosto Real" },
      { num: "04", icon: MessageSquare, title: "Aprovação", detail: "Cliente responde 1" },
    ];

    return (
      <div className="mx-auto grid w-full max-w-6xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={s.num}
              className="relative flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-extrabold text-[#B9FC01]">{s.num}</span>
                {idx < 3 && (
                  <ArrowRight className="hidden h-5 w-5 text-zinc-500 lg:block" />
                )}
              </div>
              <div className="my-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B9FC01]/15 text-[#B9FC01]">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">{s.title}</h3>
                <p className="mt-1.5 text-sm font-semibold text-zinc-300">{s.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // SLIDE 13: A MATEMÁTICA DO CONSULTOR + CONTRASTE REAL DE MARGEM
  const tiers = [
    { clients: "1 Cliente", monthly: "R$ 1.500/mês", yearly: "R$ 18.000/ano", hero: false },
    { clients: "3 Clientes", monthly: "R$ 4.500/mês", yearly: "R$ 54.000/ano", hero: false },
    { clients: "5 Clientes", monthly: "R$ 7.500/mês", yearly: "R$ 90.000/ano", hero: true },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 text-left">
      <div className="grid gap-5 md:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.clients}
            className={`flex flex-col justify-between rounded-3xl border p-7 ${
              t.hero
                ? "border-[#B9FC01] bg-[#13190E] shadow-[0_0_50px_rgba(185,252,1,0.18)]"
                : "border-white/15 bg-[#12151C]"
            }`}
          >
            <div className="font-mono text-sm font-extrabold text-[#B9FC01]">{t.clients}</div>
            <div className="my-5 font-display text-4xl font-extrabold text-white sm:text-5xl">
              {t.yearly}
            </div>
            <div className="text-base font-bold text-zinc-300">{t.monthly}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-red-500/30 bg-[#161013] px-5 py-4 font-mono text-xs font-bold text-zinc-200 sm:text-sm">
          <span className="text-red-400">Consultor tradicional:</span> 30% a 45% + R$ 1.500 a
          4.500/cliente em parceiros
        </div>
        <div className="rounded-2xl border border-[#B9FC01]/45 bg-[#12180E] px-5 py-4 font-mono text-xs font-bold text-white sm:text-sm">
          <span className="text-[#B9FC01]">Com CriativoOS:</span> sem custo de social media,
          designer e editor por cliente
        </div>
      </div>
    </div>
  );
};
