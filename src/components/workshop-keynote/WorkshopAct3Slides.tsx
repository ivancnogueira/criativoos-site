import React from "react";
import {
  ArrowUpRight,
  BadgePercent,
  CalendarClock,
  Check,
  Crown,
  Lock,
  QrCode,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import {
  getCampaignOfferPlans,
  OFFICIAL_PUBLIC_PLANS,
} from "../../config/campaignLinks";
import { BorderGlow } from "../fx/BorderGlow";
import { OfferQrCode } from "../keynote/OfferQrCode";

interface Props {
  slideId: number;
}

export const WorkshopAct3Slides: React.FC<Props> = ({ slideId }) => {
  const workshopPlans = getCampaignOfferPlans("workshop");

  // SLIDE 24: DIVISOR DO 3º ATO
  if (slideId === 24) {
    const questions = [
      { num: "01", label: "O que acontece na sexta?" },
      { num: "02", label: "O que você recebe hoje?" },
      { num: "03", label: "Qual plano escolher?" },
    ];

    return (
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <div className="font-display text-6xl font-extrabold tracking-tight text-[#B9FC01] sm:text-8xl">
          ATO 03
        </div>
        <div className="grid gap-5 text-left md:grid-cols-3">
          {questions.map((q) => (
            <div key={q.num} className="rounded-3xl border border-white/15 bg-[#12151C] p-7">
              <div className="font-mono text-sm font-extrabold text-[#B9FC01]">{q.num}</div>
              <div className="mt-4 font-display text-2xl font-extrabold text-white">{q.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SLIDE 25: PASSE TRIAL 7 DIAS VS. LICENÇA COMPLETA
  if (slideId === 25) {
    return (
      <div className="mx-auto grid w-full max-w-5xl gap-6 text-left lg:grid-cols-2">
        <div className="rounded-3xl border border-zinc-700/70 bg-[#12141B] p-8 sm:p-10">
          <div className="font-mono text-xs font-extrabold uppercase text-zinc-400">
            HOJE · PASSE TRIAL 7 DIAS
          </div>
          <h3 className="mt-3 font-display text-3xl font-extrabold text-zinc-200">
            Expira sexta-feira
          </h3>
          <ul className="mt-7 space-y-4 text-lg font-semibold text-zinc-300">
            {[
              "Validade de 7 dias",
              "Até 2 marcas / 2 PCs",
              "Escopo reduzido para testes",
              "Recursos de escala bloqueados",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Lock className="h-5 w-5 shrink-0 text-amber-300" />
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
            <div className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
              LICENÇA DEFINITIVA · MESMO E-MAIL
            </div>
            <h3 className="mt-3 font-display text-3xl font-extrabold text-white">
              Setup salvo e destravado
            </h3>
            <ul className="mt-7 space-y-4 text-lg font-semibold text-white">
              {[
                "Converte chave sem perder nada",
                "Marcas e VPS ilimitados (no Ilimitado)",
                "Todos os 18 Agentes + VPS 24h",
                "Pagamento único (no Vitalício)",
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

  // SLIDE 26: OS 9 ESPECIALISTAS QUE COMPLETAM OS 18 NO DEFINITIVO
  if (slideId === 26) {
    const proNine = [
      {
        avatar: "/images/avatars/sdr_prospector.png",
        title: "SDR & Prospector",
        tag: "Qualificação no Direct e WhatsApp",
      },
      {
        avatar: "/images/avatars/closer_comercial.png",
        title: "Closer Comercial",
        tag: "Follow-ups e fechamento no CRM",
      },
      {
        avatar: "/images/avatars/consistencia_visual.png",
        title: "Consistência Rosto Real",
        tag: "Seu rosto fiel em várias cenas",
      },
      {
        avatar: "/images/avatars/inteligencia_competitiva.png",
        title: "Radar de Concorrentes",
        tag: "Engenharia reversa de perfis",
      },
      {
        avatar: "/images/avatars/diretor_entregaveis.png",
        title: "Diretor de Entregáveis",
        tag: "Dossiês PDF para clientes",
      },
      {
        avatar: "/images/avatars/editor_video.png",
        title: "Editor de Vídeo Reels",
        tag: "Legendas karaokê estilo estúdio",
      },
      {
        avatar: "/images/avatars/roteirista_faceless.png",
        title: "Roteirista Faceless",
        tag: "Reels cinematográficos sem aparecer",
      },
      {
        avatar: "/images/avatars/roteirista_talking_head.png",
        title: "Roteirista Talking Head",
        tag: "Teleprompter e ganchos de câmera",
      },
      {
        avatar: "/images/avatars/produtor_cenas_ia.png",
        title: "Produtor de Cenas IA",
        tag: "39 técnicas cinematográficas + fluxo contínuo",
      },
    ];

    return (
      <div className="mx-auto grid w-full max-w-6xl gap-3.5 text-left sm:grid-cols-2 lg:grid-cols-3">
        {proNine.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3.5 rounded-3xl border border-[#B9FC01]/30 bg-[#12151C] p-4"
          >
            <img
              src={item.avatar}
              alt={item.title}
              className="h-16 w-16 shrink-0 rounded-2xl bg-black/50 object-contain p-1"
            />
            <div>
              <div className="font-display text-base font-extrabold text-white">{item.title}</div>
              <div className="mt-1 text-xs font-medium text-zinc-300 sm:text-sm">{item.tag}</div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // SLIDE 27: VALUE STACK - TUDO O QUE VOCE RECEBE
  if (slideId === 27) {
    const stack = [
      "App nativo Windows, Mac & Linux",
      "10 IAs gratuitas já inclusas",
      "Operador de PC + Navegador Seguro",
      "+266 Apps sem taxa por execução",
      "Todos os 18 Especialistas + VPS 24h",
      "Área de Membros passo a passo",
      "Comunidade Oficial WhatsApp",
      "Atualizações v1.x em 1 clique",
    ];

    return (
      <div className="mx-auto grid w-full max-w-5xl gap-4 text-left sm:grid-cols-2">
        {stack.map((item) => (
          <div
            key={item}
            className="flex items-center gap-4 rounded-2xl border border-white/15 bg-[#12151C] px-6 py-5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B9FC01] text-[#050608]">
              <Check className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-extrabold text-white sm:text-xl">
              {item}
            </span>
          </div>
        ))}
      </div>
    );
  }

  // SLIDE 28: ANCORAGEM FORA VS TABELA OFICIAL
  if (slideId === 28) {
    return (
      <div className="mx-auto grid w-full max-w-5xl gap-6 text-left md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-3xl border border-red-500/30 bg-[#161013] p-8 sm:p-10">
          <div className="font-mono text-xs font-extrabold text-red-400">
            FORA DO CRIATIVOOS (EQUIPE + SAAS)
          </div>
          <div className="my-6 font-display text-5xl font-extrabold text-white sm:text-6xl">
            R$ 59.400+<span className="text-xl text-red-400">/ano</span>
          </div>
          <ul className="space-y-2 text-base font-semibold text-zinc-300">
            <li>• Social Media: R$ 3.000/mês</li>
            <li>• Designer + Editor: R$ 1.500/mês</li>
            <li>• SaaS em dólar: R$ 450+/mês</li>
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-8 sm:p-10">
          <div className="font-mono text-xs font-extrabold text-zinc-400">
            TABELA PÚBLICA · CRIATIVOOS.COM.BR
          </div>
          <div className="my-6 space-y-3">
            {OFFICIAL_PUBLIC_PLANS.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-5 py-3.5"
              >
                <span className="font-display text-lg font-extrabold text-white">{p.name}</span>
                <span className="font-mono text-lg font-extrabold text-zinc-200">
                  {p.priceCash}/ano
                </span>
              </div>
            ))}
          </div>
          <div className="font-mono text-xs font-bold uppercase text-zinc-400">
            Renovação anual padrão fora deste evento
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 29: DIFERENCA ENTRE OS 3 PLANOS (TABELA VISUAL LIMPA)
  if (slideId === 29) {
    const rows = [
      { label: "Marcas / Clientes", ind: "Até 2", ag10: "Até 10", ilim: "ILIMITADOS" },
      { label: "Computadores & VPS", ind: "2 PCs + VPS 24h", ag10: "3 PCs + VPS 24h", ilim: "5 PCs + VPS Ilimitada" },
      { label: "Criativos de IA", ind: "Todos os 18", ag10: "Todos os 18", ilim: "Todos os 18" },
      { label: "Social Selling & Reels", ind: true, ag10: true, ilim: true },
      { label: "Acesso Vitalício", ind: "Bump +R$ 37*", ag10: false, ilim: "INCLUSO" },
    ];

    const renderCell = (val: string | boolean, highlight = false) => {
      if (val === true) {
        return <Check className="mx-auto h-5 w-5 text-[#B9FC01]" />;
      }
      if (val === false) {
        return <X className="mx-auto h-5 w-5 text-zinc-500" />;
      }
      return (
        <span className={highlight ? "font-extrabold text-[#B9FC01]" : "font-bold text-zinc-200"}>
          {val}
        </span>
      );
    };

    return (
      <div className="mx-auto w-full max-w-5xl space-y-4">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#12151C]">
          <table className="w-full text-center text-sm sm:text-base">
            <thead>
              <tr className="border-b border-white/10 bg-black/40 font-display text-base font-extrabold text-white sm:text-lg">
                <th className="px-6 py-4 text-left">Recurso</th>
                <th className="px-4 py-4">Individual</th>
                <th className="px-4 py-4">Agência 10</th>
                <th className="bg-[#B9FC01]/15 px-4 py-4 text-[#B9FC01]">Agência Ilimitada</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-white/10 last:border-b-0">
                  <td className="px-6 py-4 text-left font-bold text-white">{row.label}</td>
                  <td className="px-4 py-4">{renderCell(row.ind)}</td>
                  <td className="px-4 py-4">{renderCell(row.ag10)}</td>
                  <td className="bg-[#B9FC01]/[0.06] px-4 py-4">
                    {renderCell(row.ilim, true)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-center font-mono text-xs font-semibold text-zinc-400">
          *No checkout do Individual há opção de +R$ 37 para virar Vitalício (todos os 18 Criativos + VPS já vêm liberados).
        </div>
      </div>
    );
  }

  // SLIDE 30: CONDICAO FECHADA DE ALUNO (3 CARDS DE PRECO + DECOY)
  if (slideId === 30) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-5 text-left">
        <div className="grid gap-5 md:grid-cols-3">
          {workshopPlans.map((plan) => {
            const isHero = Boolean(plan.highlighted);
            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-3xl border p-7 ${
                  isHero
                    ? "border-[#B9FC01] bg-[#13190E] shadow-[0_0_55px_rgba(185,252,1,0.2)]"
                    : "border-white/15 bg-[#12151C]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-zinc-400">{plan.code}</span>
                    {plan.vitalicioIncluded && (
                      <span className="rounded-full bg-[#B9FC01] px-3 py-0.5 font-mono text-[11px] font-extrabold text-[#050608]">
                        VITALÍCIO
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-extrabold text-white">
                    {plan.name}
                  </h3>

                  {plan.anchorPrice && (
                    <div className="mt-2 font-mono text-xs text-zinc-400 line-through">
                      De {plan.anchorPrice}/ano
                    </div>
                  )}

                  <div className="mt-2 flex items-baseline gap-1.5 font-display">
                    <span className="text-base font-bold text-[#B9FC01]">12x</span>
                    <span className="text-4xl font-extrabold text-white sm:text-5xl">
                      {plan.installmentValue}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-zinc-200">
                    ou {plan.priceCash} à vista
                  </div>
                </div>

                <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm font-bold text-zinc-200">
                  <div>{plan.brandsLimit} · {plan.pcsLimit}</div>
                  <div className={isHero ? "text-[#B9FC01]" : "text-zinc-300"}>
                    {plan.criativosCount}
                  </div>
                  <div className={isHero ? "text-emerald-300" : "text-zinc-400"}>
                    {plan.billingCycle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#B9FC01]/40 bg-[#12180E] px-6 py-4 text-center font-display text-lg font-extrabold text-white">
          <Sparkles className="mr-2 inline h-5 w-5 text-[#B9FC01]" />
          Apenas <span className="text-[#B9FC01]">+R$ 2,16/mês (ou R$ 20 à vista)</span> separa o Anual 10 do <span className="text-[#B9FC01]">VITALÍCIO ILIMITADO (CLIENTES &amp; VPS SEM LIMITE)</span>.
        </div>
      </div>
    );
  }

  // SLIDE 31: BONUS DE ACAO RAPIDA + GARANTIA + MESMO E-MAIL
  if (slideId === 31) {
    const pillars = [
      {
        icon: CalendarClock,
        tag: "BÔNUS HOJE ATÉ 23H59",
        title: "Sessão Nuvem 24h & Agência",
        desc: "Quarta 09/12 às 20h ao vivo para setup de VPS e multi-clientes no Ilimitado.",
        accent: true,
      },
      {
        icon: ShieldCheck,
        tag: "RISCO ZERO",
        title: "7 Dias de Garantia Total",
        desc: "Teste os 18 agentes na rotina. Não curtiu, devolvemos 100%.",
        accent: false,
      },
      {
        icon: Users,
        tag: "REGRA DE OURO",
        title: "Use o Mesmo E-mail",
        desc: "Seu Passe de 7 dias vira Vitalício na hora mantendo agentes e pastas.",
        accent: false,
      },
    ];

    return (
      <div className="mx-auto grid w-full max-w-6xl gap-5 text-left md:grid-cols-3">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.title}
              className={`flex flex-col justify-between rounded-3xl border p-8 ${
                p.accent
                  ? "border-[#B9FC01] bg-[#13190E] shadow-[0_0_45px_rgba(185,252,1,0.16)]"
                  : "border-white/15 bg-[#12151C]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-[#B9FC01]">{p.tag}</span>
                  <Icon className="h-6 w-6 text-[#B9FC01]" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-white">{p.title}</h3>
              </div>
              <p className="mt-6 text-base font-medium leading-snug text-zinc-200">{p.desc}</p>
            </div>
          );
        })}
      </div>
    );
  }

  // SLIDE 32: PROGRAMA OFICIAL DE AFILIADOS CRIATIVOOS (ATÉ 30%)
  if (slideId === 32) {
    const benefits = [
      {
        icon: Share2,
        title: "Link Próprio",
        desc: "Ative direto no painel após garantir sua licença.",
      },
      {
        icon: Wallet,
        title: "Payback Rápido",
        desc: "Indicações da tabela oficial já pagam seu investimento.",
      },
      {
        icon: Users,
        title: "Renda Paralela",
        desc: "Recomende para empresários, amigos e outros alunos.",
      },
    ];

    return (
      <div className="mx-auto w-full max-w-5xl space-y-5 text-left">
        <div className="grid items-stretch gap-6 md:grid-cols-12">
          <BorderGlow
            backgroundColor="rgba(16, 22, 14, 0.96)"
            colors={["#B9FC01", "#31cf76", "#38bdf8"]}
            borderRadius={24}
            className="md:col-span-5"
            innerClassName="flex h-full flex-col justify-between !p-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
                <BadgePercent className="h-4 w-4" />
                BENEFÍCIO DE LICENCIADO
              </div>
              <div className="mt-5 font-display text-6xl font-extrabold text-[#B9FC01] sm:text-7xl">
                30%
              </div>
              <div className="mt-1 font-display text-xl font-extrabold text-white">
                de comissão até este teto
              </div>
            </div>
            <p className="mt-6 text-sm font-semibold text-zinc-200">
              Quem garante o CriativoOS pode se tornar Afiliado Oficial e transformar recomendações em caixa direto.
            </p>
          </BorderGlow>

          <div className="grid gap-4 md:col-span-7">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="flex items-center gap-5 rounded-2xl border border-white/15 bg-[#12151C] px-6 py-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#B9FC01]/15 text-[#B9FC01]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-white">{b.title}</h3>
                    <p className="mt-0.5 text-sm font-medium text-zinc-300">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#B9FC01]/40 bg-[#12180E] px-6 py-4 text-center font-display text-lg font-bold text-white">
          Além de economizar ou faturar com clientes, sua própria indicação pode zerar 100% do seu investimento.
        </div>
      </div>
    );
  }

  // SLIDE 33 (MOVIDO): 3º BÔNUS SURPRESA LIBERADO NO FINAL (ANTES DOS QR CODES)
  if (slideId === 33) {
    return (
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 text-left lg:grid-cols-12">
        <div className="rounded-3xl border-2 border-[#B9FC01] bg-[#13190E] p-8 shadow-[0_0_55px_rgba(185,252,1,0.2)] sm:p-10 lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#B9FC01] px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#050608]">
            <Sparkles className="h-4 w-4" />
            3º BÔNUS SURPRESA · PARA QUEM FICOU ATÉ O FINAL
          </div>

          <div className="mt-5 rounded-2xl border border-[#B9FC01]/50 bg-black/60 px-6 py-5 text-center sm:text-left">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-400">
              SENHA DE DESBLOQUEIO DO 3º MATERIAL
            </div>
            <div className="mt-1 font-mono text-4xl font-extrabold tracking-widest text-[#B9FC01] sm:text-5xl">
              PROPOSTAB2B
            </div>
          </div>

          <ul className="mt-6 space-y-2.5 text-base font-semibold text-white">
            <li className="flex items-center gap-2.5">
              <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
              <span>Carta-Proposta B2B pronta (1 página com ancoragem CLT x Agência)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
              <span>Cláusulas Brasil: LGPD, limite de alterações e posse dos ativos</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
              <span>Prompt Mestre para gerar propostas sob medida em 2 minutos</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#B9FC01]/45 bg-[#12151C] p-6 text-center lg:col-span-4">
          <OfferQrCode
            url="https://criativoos.com.br/entregaveis-workshop"
            label="Baixar Kit Surpresa"
            highlighted
          />
          <div className="mt-4 font-mono text-xs font-extrabold text-[#B9FC01]">
            criativoos.com.br/entregaveis-workshop
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 34: TELA FINAL DOS 3 QR CODES DIRETOS (LIMPA E ESCANEÁVEL)
  return (
    <div className="mx-auto w-full max-w-6xl space-y-5">
      <div className="grid gap-5 md:grid-cols-3">
        {workshopPlans.map((plan) => {
          const isHero = Boolean(plan.highlighted);
          return (
            <div
              key={plan.id}
              className={`flex flex-col items-center justify-between rounded-3xl border p-6 text-center ${
                isHero
                  ? "border-[#B9FC01] bg-[#13190E] shadow-[0_0_55px_rgba(185,252,1,0.24)]"
                  : "border-white/15 bg-[#12151C]"
              }`}
            >
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
                  {isHero ? <Crown className="h-4 w-4" /> : <QrCode className="h-4 w-4" />}
                  {isHero ? "RECOMENDADO · VITALÍCIO" : plan.code}
                </div>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                  {plan.name}
                </h3>
                <div className="mt-1 font-display text-2xl font-extrabold text-[#B9FC01]">
                  {plan.installmentsText}
                </div>
                <div className="text-xs font-semibold text-zinc-300">
                  ou {plan.priceCash} à vista
                </div>
              </div>

              <div className="my-5">
                <OfferQrCode
                  url={plan.checkoutUrl}
                  label={plan.name}
                  highlighted={isHero}
                />
              </div>

              <a
                href={plan.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                  isHero
                    ? "volt-button"
                    : "border border-white/20 bg-white/[0.06] text-white hover:bg-white/12"
                }`}
              >
                Abrir Checkout
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs font-bold text-zinc-300 sm:text-sm">
        <span>Lote fechado até Domingo 06/12 às 23h59</span>
        <span>·</span>
        <span className="text-[#B9FC01]">Bônus Quarta 09/12 válido até Hoje 23h59</span>
        <span>·</span>
        <span>Compre com o mesmo e-mail do ingresso</span>
      </div>
    </div>
  );
};
