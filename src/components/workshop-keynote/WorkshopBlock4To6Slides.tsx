import React from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Cloud,
  Cpu,
  Crown,
  FolderLock,
  Globe,
  Layers,
  Lock,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  getCampaignOfferPlans,
  OFFICIAL_PUBLIC_PLANS,
  WHATSAPP_COMMUNITY_URL,
} from "../../config/campaignLinks";
import { WORKSHOP_OBJECTIONS } from "../../data/workshopKeynoteData";
import { BorderGlow } from "../fx/BorderGlow";
import { OfferQrCode } from "../keynote/OfferQrCode";

interface Props {
  slideId: number;
}

export const WorkshopBlock4To6Slides: React.FC<Props> = ({ slideId }) => {
  const workshopPlans = getCampaignOfferPlans("workshop");
  const heroPlan = workshopPlans[2];

  // SLIDE 11: OPERADOR DE PC + NAVEGADOR + 253 APPS + NUVEM 24H
  if (slideId === 11) {
    const powers = [
      {
        icon: Cpu,
        badge: "LOCAL NO PC",
        title: "Operador de Computador",
        desc: "Abre pastas, lê PDFs de clientes, organiza acervos e atualiza planilhas locais sem você mover o mouse.",
      },
      {
        icon: Globe,
        badge: "SEGURANÇA TOTAL",
        title: "Navegador com Pausa Segura",
        desc: "Faz a parte braçal pesquisando perfis e preços, e pausa chamando você sempre que houver login, senha ou 2FA.",
      },
      {
        icon: Layers,
        badge: "ECOSSISTEMA",
        title: "+253 Aplicativos Conectados",
        desc: "Conecta Google Drive, Planilhas, Notion, Gmail, WordPress e CRMs em rotinas visuais sem pagar Zapier.",
      },
      {
        icon: Cloud,
        badge: "24 HORAS POR DIA",
        title: "Rotinas na Nuvem (VPS)",
        desc: "Gere relatórios semanais, monitoramento de concorrentes e pautas mesmo com o seu notebook fechado.",
      },
    ];

    return (
      <div className="grid w-full gap-5 text-left md:grid-cols-2">
        {powers.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.title}
              className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#B9FC01]/15 px-3 py-1 font-mono text-xs font-extrabold text-[#B9FC01]">
                    {p.badge}
                  </span>
                  <Icon className="h-6 w-6 text-[#B9FC01]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">{p.title}</h3>
                <p className="mt-2 text-base leading-snug text-zinc-300">{p.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // SLIDE 12: OS 6 CRIATIVOS PRO TRANCADOS NO PASSE TRIAL (INDEPENDENTE DE QUEM SO VAI USAR)
  if (slideId === 12) {
    const lockedSix = [
      {
        avatar: "/images/avatars/consistencia_visual.png",
        tier: "PRO · BÔNUS #1",
        title: "Consistência Rosto Real",
        desc: "Preserva o seu rosto real (ou o do cliente) nítido em vários cenários e estilos.",
        videoExclusive: false,
      },
      {
        avatar: "/images/avatars/inteligencia_competitiva.png",
        tier: "PRO · BÔNUS #2",
        title: "Engenharia Reversa de Concorrentes",
        desc: "Disseca perfis rivais reais e acha brechas de posicionamento e ganchos em minutos.",
        videoExclusive: false,
      },
      {
        avatar: "/images/avatars/diretor_entregaveis.png",
        tier: "PRO · BÔNUS #3",
        title: "Gerador de Entregáveis PDF",
        desc: "Transforma campanhas e diagnósticos em dossiês executivos prontos para enviar ao cliente.",
        videoExclusive: false,
      },
      {
        avatar: "/images/avatars/editor_video.png",
        tier: "ESTÚDIO REELS · #4",
        title: "Diretor de Vídeos Reels (Remotion)",
        desc: "Renderiza vídeos verticais com legendas animadas estilo karaokê e ritmo dinâmico.",
        videoExclusive: true,
      },
      {
        avatar: "/images/avatars/roteirista_faceless.png",
        tier: "ESTÚDIO REELS · #5",
        title: "Roteirista Sem Aparecer (Faceless)",
        desc: "Estrutura narrações magnéticas cena a cena para vídeos sem ligar a câmera.",
        videoExclusive: true,
      },
      {
        avatar: "/images/avatars/roteirista_talking_head.png",
        tier: "ESTÚDIO REELS · #6",
        title: "Roteirista Para Câmera",
        desc: "Gera roteiros prontos para teleprompter com gancho forte nos primeiros 3 segundos.",
        videoExclusive: true,
      },
    ];

    return (
      <div className="w-full space-y-5 text-left">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lockedSix.map((item) => (
            <div
              key={item.title}
              className={`relative overflow-hidden rounded-3xl border p-5 ${
                item.videoExclusive
                  ? "border-amber-400/50 bg-[#18150E]"
                  : "border-[#B9FC01]/35 bg-[#121610]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase ${
                      item.videoExclusive
                        ? "bg-amber-400/20 text-amber-300"
                        : "bg-[#B9FC01]/15 text-[#B9FC01]"
                    }`}
                  >
                    <Lock className="h-3 w-3" />
                    {item.tier}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-white sm:text-xl">
                    {item.title}
                  </h3>
                </div>
                <img
                  src={item.avatar}
                  alt={item.title}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-white/10 bg-black/45 object-contain p-1"
                />
              </div>
              <p className="mt-2 text-xs leading-snug text-zinc-300 sm:text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-amber-400/40 bg-amber-400/10 px-5 py-3.5 text-center text-sm font-semibold text-amber-100 sm:text-base">
          <strong className="text-amber-300">Detalhe importante:</strong> Todos os 6 estavam bloqueados no Passe Trial. Os{" "}
          <strong>3 Diretores de Vídeos Reels</strong> vêm liberados direto na{" "}
          <strong className="text-[#B9FC01]">Licença Agência Ilimitada Vitalícia</strong> (ou no opcional do Individual).
        </div>
      </div>
    );
  }

  // SLIDE 13: MODO AGENCIA MULTI-CLIENTES + A CONTA NA TELA
  if (slideId === 13) {
    const mathRows = [
      {
        clients: "1 Cliente",
        ticket: "R$ 1.500/mês",
        annual: "R$ 18.000/ano",
        note: "Paga a licença Vitalícia 7,5x logo no 1º mês!",
        highlight: false,
      },
      {
        clients: "3 Clientes",
        ticket: "R$ 4.500/mês",
        annual: "R$ 54.000/ano",
        note: "Operado em pastas isoladas no seu notebook",
        highlight: false,
      },
      {
        clients: "5 Clientes",
        ticket: "R$ 7.500/mês",
        annual: "R$ 90.000/ano",
        note: "Escalando com Nuvem 24h e aprovação no Zap",
        highlight: true,
      },
    ];

    return (
      <div className="grid w-full items-stretch gap-6 text-left lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-6 sm:p-7 lg:col-span-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold text-[#B9FC01]">
              <FolderLock className="h-4 w-4" />
              ARQUITETURA MULTI-EMPRESAS COM ISOLAMENTO TOTAL
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Alterne entre Marca Própria e Clientes em 1 clique
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#B9FC01]/35 bg-[#11170E] p-4">
                <div className="font-mono text-xs font-bold text-[#B9FC01]">PASTA CLIENTE A</div>
                <div className="mt-1 font-display text-base font-extrabold text-white">
                  Clínica Odontológica
                </div>
                <p className="mt-1 text-xs text-zinc-300">
                  Ficha própria, fotos da equipe, paleta azul-marinho e aprovação no WhatsApp do sócio.
                </p>
              </div>
              <div className="rounded-2xl border border-[#0031CC]/60 bg-[#0D1326] p-4">
                <div className="font-mono text-xs font-bold text-sky-300">PASTA CLIENTE B</div>
                <div className="mt-1 font-display text-base font-extrabold text-white">
                  Escritório de Advocacia
                </div>
                <p className="mt-1 text-xs text-zinc-300">
                  Ficha própria, tom sóbrio, regras OAB e zero cruzamento de dados com outras contas.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-black/45 p-4 text-sm text-zinc-200">
            <strong className="text-[#B9FC01]">Escopo simples que empresas compram rápido:</strong>{" "}
            Ficha Diagnóstico PDF + Raio-X de Concorrentes + 12 a 20 conteúdos/mês aprovados no WhatsApp.
          </div>
        </div>

        <BorderGlow
          backgroundColor="rgba(16, 22, 14, 0.95)"
          colors={["#B9FC01", "#31cf76", "#38bdf8"]}
          borderRadius={24}
          className="lg:col-span-6"
          innerClassName="flex h-full flex-col justify-between !p-6 sm:!p-7"
        >
          <div>
            <div className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
              A CONTA REAL NA TELA · MODELO RECORRENTE
            </div>
            <div className="mt-4 space-y-3">
              {mathRows.map((r) => (
                <div
                  key={r.clients}
                  className={`rounded-2xl border p-4 ${
                    r.highlight
                      ? "border-[#B9FC01] bg-[#B9FC01]/15"
                      : "border-white/10 bg-black/40"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-xl font-extrabold text-white">{r.clients}</span>
                    <div className="text-right font-mono">
                      <span className="text-lg font-extrabold text-[#B9FC01]">{r.ticket}</span>
                      <span className="ml-2 text-xs text-zinc-300">({r.annual})</span>
                    </div>
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-300 sm:text-sm">{r.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-[#B9FC01] px-4 py-3 text-center font-mono text-xs font-extrabold uppercase text-[#050608]">
            NO PLANO ILIMITADO NÃO EXISTE TAXA EXTRA POR CLIENTE NOVO
          </div>
        </BorderGlow>
      </div>
    );
  }

  // SLIDE 14: TRANSICAO DO PASSE TRIAL 7 DIAS PARA LICENCA DEFINITIVA
  if (slideId === 14) {
    return (
      <div className="grid w-full gap-6 text-left lg:grid-cols-2">
        <div className="rounded-3xl border border-amber-400/40 bg-[#17140D] p-7 sm:p-8">
          <div className="font-mono text-xs font-extrabold uppercase text-amber-300">
            ONDE VOCÊ ESTÁ AGORA · PASSE TRIAL 7 DIAS
          </div>
          <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Modo Base com prazo até Sexta-Feira
          </h3>
          <ul className="mt-5 space-y-3 text-base text-zinc-200 sm:text-lg">
            <li>• A chave Trial vence em 7 dias na próxima sexta-feira.</li>
            <li>• Limitado a 1-2 marcas no plano de entrada (Individual).</li>
            <li>• Sem os 6 Criativos Pro: Rosto Real, Raio-X Concorrentes, PDF e 3 Diretores Reels.</li>
            <li>• Se deixar para sexta-feira, entra na tabela pública oficial de até R$ 997/ano.</li>
          </ul>
        </div>

        <BorderGlow
          backgroundColor="rgba(16, 22, 14, 0.95)"
          colors={["#B9FC01", "#FBBF24", "#38bdf8"]}
          borderRadius={24}
          innerClassName="flex h-full flex-col justify-between !p-7 sm:!p-8"
        >
          <div>
            <div className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
              CONVERSÃO INTELIGENTE NO MESMO E-MAIL
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Tudo que você criou hoje vira Vitalício sem perder nada
            </h3>
            <ul className="mt-5 space-y-3 text-base text-zinc-200 sm:text-lg">
              <li>• Mesmo e-mail do ingresso converte sua chave Trial automaticamente.</li>
              <li>• Mantém sua Ficha do Negócio, seu Agente Prospector, fotos e WhatsApp conectados.</li>
              <li>• Destrava os 15 Criativos completos + Clientes Ilimitados + 5 PCs / Nuvem 24h.</li>
              <li>• Nunca mais vence e nunca mais cobra renovação anual.</li>
            </ul>
          </div>
          <div className="mt-6 rounded-2xl bg-black/50 px-5 py-3 font-mono text-xs font-bold text-[#B9FC01] sm:text-sm">
            REGRA DE OURO: USE O MESMO E-MAIL DA INSCRIÇÃO NO CHECKOUT
          </div>
        </BorderGlow>
      </div>
    );
  }

  // SLIDE 15: ANCORAGEM DE MERCADO VS. TABELA OFICIAL PUBLICA
  if (slideId === 15) {
    return (
      <div className="grid w-full gap-6 text-left lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-red-500/35 bg-[#161013] p-6 sm:p-7 lg:col-span-5">
          <div>
            <div className="font-mono text-xs font-bold text-red-400">
              FORA DO CRIATIVOOS (ANUAL)
            </div>
            <div className="mt-4 space-y-3 text-base text-zinc-200">
              <div className="flex justify-between gap-2">
                <span>Social Media mensal</span>
                <span className="font-mono font-bold text-white">R$ 3.000/mês</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Designer + Editor Reels</span>
                <span className="font-mono font-bold text-white">R$ 1.500/mês</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>SaaS e IAs em dólar</span>
                <span className="font-mono font-bold text-white">R$ 450+/mês</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4">
            <span className="font-display text-lg font-extrabold text-white">Total ao ano:</span>
            <span className="font-mono text-2xl font-black text-red-400">R$ 59.400+/ano</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {OFFICIAL_PUBLIC_PLANS.map((p) => (
            <div
              key={p.id}
              className={`flex flex-col justify-between rounded-3xl border p-5 sm:p-6 ${
                p.highlighted
                  ? "border-[#B9FC01]/55 bg-[#13190E]"
                  : "border-white/15 bg-[#12151D]"
              }`}
            >
              <div>
                <div className="font-mono text-[11px] font-bold text-zinc-400">
                  SITE PÚBLICO · ANUAL
                </div>
                <h4 className="mt-1.5 font-display text-xl font-extrabold text-white">{p.name}</h4>
                <div className="mt-3 flex items-baseline gap-1 font-display">
                  <span className="text-sm font-bold text-[#B9FC01]">12x</span>
                  <span className="text-3xl font-extrabold text-white">{p.installmentValue}</span>
                </div>
                <div className="mt-1 text-xs font-semibold text-zinc-300">
                  ou {p.priceCash}/ano
                </div>
              </div>
              <div className="mt-4 border-t border-white/10 pt-3 text-xs font-semibold text-zinc-200">
                {p.brandsLimit} · {p.pcsLimit} · {p.criativosCount}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SLIDE 16: CONDICAO FECHADA DE ALUNO DO WORKSHOP (3 PLANOS + DECOY)
  if (slideId === 16) {
    return (
      <div className="w-full space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#B9FC01] px-5 py-1.5 font-mono text-xs font-extrabold uppercase text-[#0D0D0D]">
            <Sparkles className="h-4 w-4" />
            LOTE FECHADO DE ALUNO DO WORKSHOP · VÁLIDO ATÉ DOMINGO 06/12 ÀS 23H59
          </span>
          <span className="rounded-full border border-amber-400/50 bg-amber-400/15 px-4 py-1.5 font-mono text-xs font-bold text-amber-200">
            DIFERENÇA ENTRE AGÊNCIA 10 ANUAL E ILIMITADA VITALÍCIA: APENAS +R$ 2,05/MÊS (+R$ 20 À VISTA)!
          </span>
        </div>

        <div className="grid w-full gap-5 text-left md:grid-cols-3">
          {workshopPlans.map((plan) => {
            const isHero = Boolean(plan.highlighted);
            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-7 ${
                  isHero
                    ? "border-2 border-[#B9FC01] bg-[#13180E] shadow-[0_0_55px_rgba(185,252,1,0.22)]"
                    : "border-white/15 bg-[#12151D]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-zinc-400">{plan.code}</span>
                    {plan.badge && (
                      <span
                        className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-bold ${
                          isHero
                            ? "bg-[#B9FC01] text-[#0D0D0D]"
                            : "bg-white/10 text-zinc-200"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <h4 className="mt-2 font-display text-2xl font-extrabold text-white">
                    {plan.name}
                  </h4>

                  <div className="mt-3 border-y border-white/10 py-3">
                    {plan.anchorPrice && (
                      <div className="font-mono text-xs text-zinc-500 line-through">
                        Site público: {plan.anchorInstallments} ({plan.anchorPrice}/ano)
                      </div>
                    )}
                    <div className="mt-0.5 flex items-baseline gap-1.5 font-display">
                      <span className="text-lg font-extrabold text-[#B9FC01]">12x de</span>
                      <span className="text-4xl font-extrabold text-white sm:text-5xl">
                        {plan.installmentValue}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-zinc-200">
                      ou <strong className="text-[#B9FC01]">{plan.priceCash} à vista</strong>
                      {plan.vitalicioIncluded ? " · PAGAMENTO ÚNICO VITALÍCIO" : " (anual)"}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-zinc-200">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#B9FC01]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.orderBumpNote && (
                    <div className="mt-4 rounded-xl border border-amber-400/35 bg-amber-400/10 p-3 text-xs font-medium text-amber-200">
                      {plan.orderBumpNote}
                    </div>
                  )}
                </div>

                <a
                  href={plan.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-extrabold transition active:scale-[0.97] ${
                    isHero
                      ? "volt-button"
                      : "border border-white/20 bg-white/[0.06] text-white hover:border-[#B9FC01] hover:bg-white/15"
                  }`}
                >
                  {isHero ? "GARANTIR ILIMITADO + VITALÍCIO" : `Escolher ${plan.name}`}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // SLIDE 17: TUDO QUE DESBLOQUEIA + BONUS DE SABADO (QUARTA 09/12 AS 20H) + QR DIRETO
  if (slideId === 17) {
    const deliverables = [
      {
        title: "Passaporte Vitalício (Zero Anuidade)",
        desc: "Nunca mais pague renovação anual; atualizações da linha v1.x em 1 clique.",
        gold: true,
      },
      {
        title: "Bônus Sábado: Sessão Ao Vivo 09/12 (20h)",
        desc: "Caixa preta de Nuvem 24h (VPS) + setup multi-clientes para quem fechar hoje até 23h59.",
        gold: true,
      },
      {
        title: "Clientes & Marcas Ilimitados (5 PCs)",
        desc: "Atenda quantas empresas quiser em pastas isoladas + computadores ou servidores VPS.",
      },
      {
        title: "Todos os 15 Criativos Completos",
        desc: "9 Base + Rosto Real + Concorrentes + PDF + os 3 Diretores de Vídeos Reels.",
      },
      {
        title: "Operador de PC + Navegador Seguro",
        desc: "Pastas, planilhas locais e pesquisas automáticas com pausa antes de senhas.",
      },
      {
        title: "+253 Apps + WhatsApp 24h + 10 IAs Grátis",
        desc: "Drive, Notion, Gmail, aprovação pelo WhatsApp e zero gasto obrigatório de API.",
      },
    ];

    return (
      <div className="grid w-full items-stretch gap-6 text-left lg:grid-cols-12">
        <BorderGlow
          backgroundColor="rgba(15, 20, 14, 0.94)"
          colors={["#B9FC01", "#FBBF24", "#38bdf8"]}
          borderRadius={26}
          className="lg:col-span-7"
          innerClassName="flex h-full flex-col justify-between !p-6 sm:!p-7"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#B9FC01]/15 px-3.5 py-1 font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
              <Crown className="h-4 w-4" />
              CHECKLIST COMPLETO · ILIMITADO VITALÍCIO + BÔNUS DE SÁBADO
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {deliverables.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-2xl border p-4 ${
                    item.gold
                      ? "border-amber-400/55 bg-amber-400/10"
                      : "border-white/10 bg-black/35"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        item.gold ? "text-amber-300" : "text-[#B9FC01]"
                      }`}
                    />
                    <div>
                      <div
                        className={`font-display text-sm font-extrabold leading-tight sm:text-base ${
                          item.gold ? "text-amber-200" : "text-white"
                        }`}
                      >
                        {item.title}
                      </div>
                      <p className="mt-1 text-xs leading-snug text-zinc-300">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-amber-400/40 bg-black/45 px-4 py-3 text-xs font-semibold text-amber-200 sm:text-sm">
            <CalendarClock className="h-5 w-5 shrink-0 text-amber-300" />
            <span>
              <strong>Bônus de Ação Rápida:</strong> Sessão Coletiva na Quarta (09/12 às 20h) válida só para quem garantir o Agência Ilimitada Vitalícia hoje até 23h59!
            </span>
          </div>
        </BorderGlow>

        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#B9FC01] bg-[#12180E] p-6 shadow-[0_0_65px_rgba(185,252,1,0.22)] lg:col-span-5">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(185,252,1,0.25),transparent_65%)]" />

          <div className="relative z-10 flex h-40 items-end justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/45 pt-3">
            <img
              src="/images/avatars/editor_video.png"
              alt="Diretor de Vídeos Reels"
              className="-mr-8 h-32 w-auto object-contain opacity-90 sm:h-36"
            />
            <img
              src="/images/hero-cyber-operator-v2.png"
              alt="CriativoOS Ilimitado Vitalício"
              className="relative z-10 h-40 w-auto object-contain sm:h-44"
            />
            <img
              src="/images/avatars/consistencia_visual.png"
              alt="Guardiã do Rosto Real"
              className="-ml-8 h-32 w-auto object-contain opacity-90 sm:h-36"
            />
          </div>

          <div className="relative z-10 mt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
                AGÊNCIA ILIMITADA · VITALÍCIO
              </span>
              <span className="rounded-full bg-[#B9FC01] px-3 py-0.5 font-mono text-[11px] font-extrabold text-[#050608]">
                +R$ 2,05/mês vs. Ag. 10
              </span>
            </div>

            <div className="mt-3 grid items-center gap-4 sm:grid-cols-[1fr_auto]">
              <div>
                <span className="font-mono text-xs text-zinc-400 line-through">
                  De 12x de R$ 107,91 (R$ 997/ano)
                </span>
                <div className="mt-1 flex items-baseline gap-2 font-display">
                  <span className="text-xl font-extrabold text-[#B9FC01]">12x de</span>
                  <span className="text-5xl font-extrabold text-white">
                    {heroPlan.installmentValue}
                  </span>
                </div>
                <div className="mt-1 text-sm font-bold text-zinc-100">
                  ou <strong className="text-[#B9FC01]">{heroPlan.priceCash} à vista</strong> · Zero anuidade
                </div>
              </div>

              <div className="flex flex-col items-center gap-1">
                <OfferQrCode
                  url={heroPlan.checkoutUrl}
                  label={heroPlan.name}
                  highlighted
                  compact
                />
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-[#B9FC01]">
                  <QrCode className="h-3 w-3" />
                  QR Checkout Direto
                </span>
              </div>
            </div>

            <a
              href={heroPlan.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="volt-button mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-extrabold transition active:scale-[0.97]"
            >
              GARANTIR ILIMITADO VITALÍCIO AGORA
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 18: RISCO ZERO + MIGRACAO AUTOMATICA DO TRIAL
  if (slideId === 18) {
    return (
      <div className="w-full rounded-3xl border border-[#B9FC01]/50 bg-[#12160F] p-8 sm:p-10">
        <ShieldCheck className="mx-auto h-14 w-14 text-[#B9FC01]" />
        <h3 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">
          Garantia Incondicional de 7 Dias + Upgrade Automático no Mesmo E-mail
        </h3>

        <div className="mx-auto mt-6 grid max-w-5xl gap-4 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-base text-zinc-200">
            <strong className="block font-display text-lg text-[#B9FC01]">
              1. Zero Perda do Trial
            </strong>
            Use o MESMO e-mail do seu ingresso. Seu Trial vira Vitalício preservando Ficha, Agente e pastas.
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-base text-zinc-200">
            <strong className="block font-display text-lg text-[#B9FC01]">
              2. Área de Membros &amp; Grupo
            </strong>
            Todas as aulas gravadas, tutoriais de VPS 24h e Comunidade Oficial do CriativoOS no WhatsApp.
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-base text-zinc-200">
            <strong className="block font-display text-lg text-[#B9FC01]">
              3. Risco Zero Real
            </strong>
            Se dentro de 7 dias você sentir que não é para você, devolvemos 100% sem burocracia.
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={heroPlan.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="volt-button inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-extrabold transition active:scale-[0.97]"
          >
            Garantir Ilimitado VITALÍCIO (12x {heroPlan.installmentValue} ou {heroPlan.priceCash})
            <ArrowUpRight className="h-5 w-5" />
          </a>
          <a
            href={WHATSAPP_COMMUNITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-4 text-sm font-bold text-zinc-100 transition hover:border-[#B9FC01] active:scale-[0.97]"
          >
            <Users className="h-4 w-4 text-[#B9FC01]" />
            Comunidade Oficial
          </a>
        </div>
      </div>
    );
  }

  // SLIDE 19: TELA FINAL FULL-WIDTH COM OS 3 QR CODES DIRETOS DE CHECKOUT
  if (slideId === 19) {
    return (
      <div className="w-full space-y-4">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#B9FC01]/45 bg-[#12180E] px-5 py-2.5 text-center text-xs font-bold text-zinc-100 sm:text-sm">
          <span>
            IMPORTANTE: use o <strong className="text-[#B9FC01]">MESMO E-MAIL DO INGRESSO</strong> para converter seu Trial na hora!
          </span>
          <span className="rounded-full bg-amber-400/20 px-3 py-0.5 font-mono text-xs text-amber-300">
            Bônus VPS 09/12 válido até hoje (Sábado) 23h59
          </span>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 text-left lg:grid-cols-3">
          {workshopPlans.map((plan) => {
            const isHero = Boolean(plan.highlighted);
            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition ${
                  isHero
                    ? "border-2 border-[#B9FC01] bg-[#13180E] shadow-[0_0_60px_rgba(185,252,1,0.24)]"
                    : "border-white/15 bg-[#12151D]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-zinc-400">{plan.code}</span>
                    {plan.badge && (
                      <span
                        className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-extrabold uppercase ${
                          isHero
                            ? "bg-[#B9FC01] text-[#0D0D0D]"
                            : "bg-white/10 text-zinc-200"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-3.5">
                    <div>
                      <h4 className="font-display text-2xl font-extrabold text-white">
                        {plan.name}
                      </h4>
                      <div className="mt-1 text-xs font-medium text-zinc-300 sm:text-sm">
                        {plan.brandsLimit} · {plan.pcsLimit} · {plan.criativosCount}
                      </div>
                    </div>

                    <div className="text-right">
                      {plan.anchorPrice && (
                        <div className="font-mono text-xs text-zinc-500 line-through">
                          {plan.anchorInstallments}
                        </div>
                      )}
                      <div className="flex items-baseline justify-end gap-1 font-display">
                        <span className="text-sm font-extrabold text-[#B9FC01]">12x de</span>
                        <span className="text-3xl font-extrabold text-white">
                          {plan.installmentValue}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-zinc-200 sm:text-sm">
                        ou <strong className="text-[#B9FC01]">{plan.priceCash} à vista</strong>
                        {plan.vitalicioIncluded ? " · VITALÍCIO" : " (anual)"}
                      </div>
                    </div>
                  </div>

                  <div className="my-4 flex flex-col items-center">
                    <OfferQrCode
                      url={plan.checkoutUrl}
                      label={plan.name}
                      highlighted={isHero}
                    />
                    <div className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-200">
                      <QrCode className="h-4 w-4 text-[#B9FC01]" />
                      Aponte a câmera para {plan.name}
                    </div>
                  </div>

                  {plan.orderBumpNote && (
                    <div className="mb-3 rounded-xl border border-amber-400/35 bg-amber-400/10 p-2.5 text-center text-xs font-medium text-amber-200">
                      {plan.orderBumpNote}
                    </div>
                  )}
                </div>

                <a
                  href={plan.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-extrabold transition active:scale-[0.97] ${
                    isHero
                      ? "volt-button"
                      : "border border-white/20 bg-white/[0.07] text-white hover:border-[#B9FC01] hover:bg-white/15"
                  }`}
                >
                  {isHero
                    ? `GARANTIR ILIMITADO VITALÍCIO (12x ${plan.installmentValue})`
                    : `Abrir Checkout ${plan.name} (12x ${plan.installmentValue})`}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // SLIDE 20: TIRA-DUVIDAS AO VIVO (6 PRINCIPAIS OBJECOES + QR CODE FIXO DO ILIMITADO)
  const topSixObjections = WORKSHOP_OBJECTIONS.slice(0, 6);

  return (
    <div className="grid w-full items-stretch gap-6 text-left lg:grid-cols-12">
      <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
        {topSixObjections.map((item) => (
          <div
            key={item.objection}
            className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#12151C] p-4 sm:p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 font-display text-base font-extrabold text-white">
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#B9FC01]" />
                  <span>{item.objection}</span>
                </div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {item.answer}
              </p>
            </div>
            {item.highlight && (
              <div className="mt-3 inline-flex w-fit rounded-full bg-[#B9FC01]/15 px-3 py-0.5 font-mono text-[11px] font-bold text-[#B9FC01]">
                {item.highlight}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center justify-between rounded-3xl border-2 border-[#B9FC01] bg-[#13180E] p-6 text-center shadow-[0_0_55px_rgba(185,252,1,0.2)] lg:col-span-4">
        <div>
          <div className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
            AGÊNCIA ILIMITADA · VITALÍCIO
          </div>
          <div className="mt-2 flex items-baseline justify-center gap-1.5 font-display">
            <span className="text-lg font-extrabold text-[#B9FC01]">12x de</span>
            <span className="text-4xl font-extrabold text-white">{heroPlan.installmentValue}</span>
          </div>
          <div className="text-sm font-bold text-zinc-200">
            ou <strong className="text-[#B9FC01]">{heroPlan.priceCash} à vista</strong> · Pagamento único
          </div>
        </div>

        <div className="my-4 w-full">
          <OfferQrCode url={heroPlan.checkoutUrl} label={heroPlan.name} highlighted />
          <p className="mt-2.5 font-mono text-[11px] font-bold uppercase text-zinc-200">
            Compre com o mesmo e-mail do ingresso
          </p>
        </div>

        <a
          href={heroPlan.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="volt-button inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold transition active:scale-[0.97]"
        >
          GARANTIR VAGA AGORA
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
};
