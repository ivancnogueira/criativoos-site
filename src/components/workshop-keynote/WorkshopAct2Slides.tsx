import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Cloud,
  Copy,
  Cpu,
  Globe,
  Instagram,
  Layers,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Unlock,
  Wrench,
} from "lucide-react";
import { CRIATIVOS_15_ROSTER } from "../../data/criativosRoster";
import {
  WORKSHOP_AGENT_BLUEPRINT_COPY,
  WORKSHOP_AGENT_TEST_PROMPT,
} from "../../data/workshopKeynoteData";
import { BorderGlow } from "../fx/BorderGlow";
import { OfferQrCode } from "../keynote/OfferQrCode";

interface Props {
  slideId: number;
}

export const WorkshopAct2Slides: React.FC<Props> = ({ slideId }) => {
  const [copiedSpec, setCopiedSpec] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Timer limpo de 5 minutos (Slide 23)
  const [secondsLeft, setSecondsLeft] = useState(5 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const copyText = async (text: string, target: "spec" | "prompt") => {
    try {
      await navigator.clipboard.writeText(text);
      if (target === "spec") {
        setCopiedSpec(true);
        window.setTimeout(() => setCopiedSpec(false), 2200);
      } else {
        setCopiedPrompt(true);
        window.setTimeout(() => setCopiedPrompt(false), 2200);
      }
    } catch {
      // Clipboard requer contexto seguro
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  // SLIDE 14: DIVISOR DO 2º ATO (LIMPO E DIRETO)
  if (slideId === 14) {
    const roadmap = [
      { num: "01", title: "Guia & Setup" },
      { num: "02", title: "Agente do Zero" },
      { num: "03", title: "Plano 7 Dias" },
      { num: "04", title: "Postagem Auto" },
    ];

    return (
      <div className="mx-auto w-full max-w-5xl space-y-8">
        <div className="font-display text-6xl font-extrabold tracking-tight text-[#B9FC01] sm:text-8xl">
          ATO 02
        </div>
        <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((r) => (
            <div
              key={r.num}
              className="rounded-3xl border border-white/15 bg-[#12151C] p-6"
            >
              <div className="font-mono text-sm font-extrabold text-[#B9FC01]">{r.num}</div>
              <div className="mt-4 font-display text-2xl font-extrabold text-white">{r.title}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SLIDE 15 (MOVIDO): SENHA #2 NO INICIO DO 2º ATO (ANTES DA INSTALACAO) - GUIA DO ALUNO
  if (slideId === 15) {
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
              ENTREGA DO 2º ATO · BAIXE ANTES DE INSTALAR
            </div>

            <div className="mt-5 rounded-2xl border border-[#B9FC01]/45 bg-black/55 px-6 py-5 text-center sm:text-left">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-400">
                SENHA DE DESBLOQUEIO
              </div>
              <div className="mt-1 font-mono text-4xl font-extrabold tracking-widest text-[#B9FC01] sm:text-5xl">
                AGENTE7DIAS
              </div>
            </div>

            <ul className="mt-6 space-y-2.5 text-base font-semibold text-zinc-100">
              <li className="flex items-center gap-2.5">
                <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
                <span>Checklist Pré-Voo + Ativação em 4 Cliques (Passe 7 Dias)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
                <span>Blueprint completo do Agente Consultor &amp; Prospecção</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-5 w-5 shrink-0 text-[#B9FC01]" />
                <span>Comandos exatos de Plano 7 Dias + Postagem com 1 no Zap</span>
              </li>
            </ul>
          </div>
        </BorderGlow>

        <div className="flex flex-col items-center justify-center rounded-3xl border border-white/15 bg-[#12151C] p-6 text-center lg:col-span-4">
          <OfferQrCode
            url="https://criativoos.com.br/entregaveis-workshop"
            label="Baixar Guia do Aluno"
            highlighted
          />
          <div className="mt-4 font-mono text-xs font-extrabold text-[#B9FC01]">
            criativoos.com.br/entregaveis-workshop
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 16: ANATOMIA DE UM AGENTE (4 PILARES CURTOS)
  if (slideId === 16) {
    const pillars = [
      { num: "01", title: "Cargo & Missão", desc: "O que faz e limites claros" },
      { num: "02", title: "Contexto Fixo", desc: "Ficha + arquivos da pasta" },
      { num: "03", title: "Regras & Tom", desc: "Voz da marca sem clichês" },
      { num: "04", title: "Ferramentas & Saída", desc: "Onde busca e como entrega" },
    ];

    return (
      <div className="mx-auto grid w-full max-w-5xl gap-5 text-left sm:grid-cols-2">
        {pillars.map((p) => (
          <div
            key={p.num}
            className="flex items-start gap-5 rounded-3xl border border-white/15 bg-[#12151C] p-7 sm:p-8"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#B9FC01] font-mono text-lg font-extrabold text-[#050608]">
              {p.num}
            </span>
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white">{p.title}</h3>
              <p className="mt-1.5 text-base font-medium text-zinc-300">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // SLIDE 17: PRATICA #1 - AGENTE PROSPECTOR DO ZERO (CLEAN + BOTOES COPIAR)
  if (slideId === 17) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-6 text-left">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-[#B9FC01]/40 bg-[#12180E] p-8">
            <div>
              <div className="flex items-center gap-3">
                <Wrench className="h-6 w-6 text-[#B9FC01]" />
                <span className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
                  AGENTE CRIADO AO VIVO
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Consultor Comercial &amp; Prospecção
              </h3>
              <ul className="mt-6 space-y-3 text-base font-semibold text-zinc-200 sm:text-lg">
                <li className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 text-[#B9FC01]" />
                  <span>Detecta 3 gargalos do perfil</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 text-[#B9FC01]" />
                  <span>Escreve 3 abordagens WhatsApp</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 text-[#B9FC01]" />
                  <span>Monta pauta de reunião (30 min)</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-8">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase text-zinc-400">
                DEMONSTRAÇÃO NO CRIATIVOOS
              </span>
              <h4 className="mt-3 font-display text-2xl font-extrabold text-white">
                Mão na Massa na Tela
              </h4>
              <p className="mt-2 text-base font-medium text-zinc-300">
                Use os botões abaixo para enviar o modelo e o comando de teste para a sala.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => void copyText(WORKSHOP_AGENT_BLUEPRINT_COPY, "spec")}
                className="volt-button inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-extrabold"
              >
                {copiedSpec ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedSpec ? "Blueprint Copiado!" : "Copiar Blueprint do Agente"}
              </button>
              <button
                type="button"
                onClick={() => void copyText(WORKSHOP_AGENT_TEST_PROMPT, "prompt")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                {copiedPrompt ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedPrompt ? "Teste Copiado!" : "Copiar Comando de Teste"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 18: CONTRASTE 1 A MÃO VS 15 PRONTOS
  if (slideId === 18) {
    return (
      <div className="mx-auto grid w-full max-w-5xl gap-6 text-left md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-9">
          <span className="font-mono text-xs font-bold uppercase text-zinc-400">
            FEITO À MÃO AGORA
          </span>
          <div className="my-6 font-display text-7xl font-extrabold text-white sm:text-8xl">
            1
          </div>
          <p className="text-xl font-bold text-zinc-200">
            Exigiu cargo, regras, contexto e teste.
          </p>
        </div>

        <BorderGlow
          backgroundColor="rgba(16, 22, 14, 0.96)"
          colors={["#B9FC01", "#31cf76", "#38bdf8"]}
          borderRadius={24}
          innerClassName="flex h-full flex-col justify-between !p-9"
        >
          <span className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
            CALIBRADOS DE FÁBRICA NO CRIATIVOOS
          </span>
          <div className="my-6 font-display text-7xl font-extrabold text-[#B9FC01] sm:text-8xl">
            15
          </div>
          <p className="text-xl font-bold text-white">
            Prontos, especializados e coordenados entre si.
          </p>
        </BorderGlow>
      </div>
    );
  }

  // SLIDE 19: OS 9 ESPECIALISTAS QUE JÁ VÊM PRONTOS NA EQUIPE BASE
  if (slideId === 19) {
    const baseRoster = CRIATIVOS_15_ROSTER.filter((c) => c.tier === "base");

    return (
      <div className="mx-auto grid w-full max-w-6xl gap-3.5 text-left sm:grid-cols-3">
        {baseRoster.map((spec) => (
          <div
            key={spec.id}
            className="flex items-center gap-4 rounded-2xl border border-white/12 bg-[#12151C] p-4"
          >
            <img
              src={`/images/avatars/${spec.id}.png`}
              alt={spec.nome}
              className="h-16 w-16 shrink-0 rounded-xl bg-black/50 object-contain p-1"
            />
            <div>
              <div className="font-display text-base font-extrabold text-white sm:text-lg">
                {spec.nome}
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-[#B9FC01]">
                {spec.ferramentas.join(" · ")}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // SLIDE 20: COORDENAÇÃO EM EQUIPE + QR DA FICHA DO NEGÓCIO
  if (slideId === 20) {
    const teamFlow = [
      { step: "1. Ficha PDF", actor: "Contexto Único" },
      { step: "2. Estrategista", actor: "Pauta & Ângulo" },
      { step: "3. Copywriter", actor: "Gancho & Legenda" },
      { step: "4. Designers", actor: "Arte + Fotos Reais" },
      { step: "5. Publicador", actor: "Agenda & Dispara" },
    ];

    return (
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 text-left lg:grid-cols-12">
        <div className="grid gap-3 sm:grid-cols-5 lg:col-span-9">
          {teamFlow.map((node, idx) => (
            <div
              key={node.step}
              className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#12151C] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-extrabold text-[#B9FC01]">
                  0{idx + 1}
                </span>
                {idx < 4 && <ArrowRight className="hidden h-4 w-4 text-zinc-500 sm:block" />}
              </div>
              <div className="mt-6">
                <div className="font-display text-lg font-extrabold text-white">{node.step}</div>
                <div className="mt-1 text-xs font-semibold text-zinc-400">{node.actor}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#B9FC01]/40 bg-[#12180E] p-5 text-center lg:col-span-3">
          <OfferQrCode
            url="https://criativoos.com.br/ficha-do-negocio"
            label="Ficha do Negócio"
            highlighted
            compact
          />
          <div className="mt-3 font-mono text-xs font-bold text-[#B9FC01]">
            /ficha-do-negocio
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 21: PRÁTICA #2 - PLANO DE 7 DIAS EM MINUTOS
  if (slideId === 21) {
    const week = [
      { day: "DIA 01", focus: "Quebra de Mito", format: "Carrossel" },
      { day: "DIA 02", focus: "Bastidores Reais", format: "Feed Foto" },
      { day: "DIA 03", focus: "Erro Comum", format: "Reels / Feed" },
      { day: "DIA 04", focus: "Passo a Passo", format: "Carrossel" },
      { day: "DIA 05", focus: "Prova & Caso", format: "Feed + PDF" },
      { day: "DIA 06", focus: "Interação", format: "Stories" },
      { day: "DIA 07", focus: "Oferta Direta", format: "CTA Direct" },
    ];

    return (
      <div className="mx-auto w-full max-w-6xl space-y-5 text-left">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {week.map((d, idx) => (
            <div
              key={d.day}
              className={`flex flex-col justify-between rounded-2xl border p-5 ${
                idx === 0 || idx === 6
                  ? "border-[#B9FC01]/50 bg-[#13190E]"
                  : "border-white/15 bg-[#12151C]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-extrabold text-[#B9FC01]">{d.day}</span>
                <CalendarDays className="h-4 w-4 text-zinc-400" />
              </div>
              <div className="my-5 font-display text-lg font-extrabold text-white">{d.focus}</div>
              <div className="rounded-full bg-white/10 px-2.5 py-1 text-center font-mono text-[11px] font-bold text-zinc-200">
                {d.format}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#B9FC01]/35 bg-[#12180E] px-6 py-4 text-center font-display text-lg font-bold text-white">
          <Sparkles className="mr-2 inline h-5 w-5 text-[#B9FC01]" />1 comando único gera a semana inteira + peças do Dia 1 ao Dia 7.
        </div>
      </div>
    );
  }

  // SLIDE 22: PRÁTICA #3 - POSTAGEM AUTOMÁTICA DIÁRIA + APROVAÇÃO 1 NO ZAP
  if (slideId === 22) {
    return (
      <div className="mx-auto grid w-full max-w-5xl items-stretch gap-6 text-left lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold text-[#B9FC01]">
              <Instagram className="h-4 w-4" />
              ROTINA AUTOMÁTICA DIÁRIA
            </div>
            <h3 className="mt-3 font-display text-3xl font-extrabold text-white">
              Calendário rodando sozinho
            </h3>
          </div>

          <div className="mt-6 space-y-3">
            {[
              { time: "09h00", action: "Publicar Feed / Carrossel" },
              { time: "12h30", action: "Sequência de Stories" },
              { time: "18h00", action: "Publicar Reels + Coletar Métricas" },
            ].map((slot) => (
              <div
                key={slot.time}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3"
              >
                <span className="font-mono text-sm font-extrabold text-[#B9FC01]">{slot.time}</span>
                <span className="text-sm font-bold text-white sm:text-base">{slot.action}</span>
              </div>
            ))}
          </div>
        </div>

        <BorderGlow
          backgroundColor="rgba(16, 22, 14, 0.96)"
          colors={["#B9FC01", "#31cf76", "#38bdf8"]}
          borderRadius={24}
          innerClassName="flex h-full flex-col justify-between !p-8"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold text-[#B9FC01]">
            <MessageSquare className="h-4 w-4" />
            APROVAÇÃO NO WHATSAPP
          </div>

          <div className="my-5 space-y-3 rounded-2xl border border-white/10 bg-black/50 p-5">
            <div className="rounded-xl bg-white/[0.06] p-3 text-sm font-medium text-zinc-200">
              Prévia Dia 01 pronta (Arte + Legenda). Responda <strong className="text-[#B9FC01]">1</strong> para agendar.
            </div>
            <div className="ml-auto w-fit rounded-xl bg-[#B9FC01] px-5 py-2 font-mono text-lg font-extrabold text-[#050608]">
              1
            </div>
            <div className="rounded-xl bg-emerald-500/15 p-3 text-sm font-bold text-emerald-300">
              Agendado e publicado no Instagram oficial!
            </div>
          </div>

          <div className="font-display text-lg font-bold text-white">
            Você controla em 10 segundos do celular.
          </div>
        </BorderGlow>
      </div>
    );
  }

  // SLIDE 23: PAUSA DE 5 MINUTOS + MOTORES DE SEGUNDO PLANO (TIMER LIMPO)
  if (slideId === 23) {
    return (
      <div className="mx-auto grid w-full max-w-5xl items-center gap-6 text-left lg:grid-cols-12">
        <div className="rounded-3xl border border-[#B9FC01]/45 bg-[#12180E] p-8 text-center lg:col-span-5">
          <div className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#B9FC01]">
            INTERVALO RÁPIDO · 5 MIN
          </div>
          <div className="my-5 font-mono text-6xl font-extrabold text-white sm:text-7xl">
            {mins}:{secs}
          </div>
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="volt-button inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-extrabold"
            >
              {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {timerRunning ? "Pausar" : "Iniciar"}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(5 * 60);
              }}
              title="Resetar 05:00"
              className="rounded-full border border-white/15 bg-white/[0.06] p-2.5 text-zinc-200 hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {[
            { icon: Cpu, title: "Operador de PC", sub: "Pastas e planilhas locais" },
            { icon: Globe, title: "Navegador Seguro", sub: "Pausa antes de senhas" },
            { icon: Layers, title: "+253 Aplicativos", sub: "Drive, Gmail, Notion" },
            { icon: Cloud, title: "Nuvem 24h (VPS)", sub: "Rotinas mesmo PC fechado" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl border border-white/15 bg-[#12151C] p-6">
                <Icon className="h-6 w-6 text-[#B9FC01]" />
                <div className="mt-4 font-display text-xl font-extrabold text-white">{item.title}</div>
                <div className="mt-1 text-sm font-medium text-zinc-400">{item.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // SLIDE 24: ENTREGÁVEL SURPRESA PRÉ-PITCH - KIT PROPOSTA COMERCIAL & CONTRATO B2B
  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-6 text-left lg:grid-cols-12">
      <div className="rounded-3xl border-2 border-[#B9FC01] bg-[#13190E] p-8 shadow-[0_0_55px_rgba(185,252,1,0.2)] sm:p-10 lg:col-span-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#B9FC01] px-3.5 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#050608]">
          <Sparkles className="h-4 w-4" />
          PRESENTE SURPRESA · ANTES DO PITCH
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
};
