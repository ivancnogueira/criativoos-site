import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Bot,
  Briefcase,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  FolderOpen,
  Layers,
  MessageSquare,
  Pause,
  Play,
  QrCode,
  RotateCcw,
  Sparkles,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import {
  WORKSHOP_AGENT_BLUEPRINT,
  WORKSHOP_AGENT_TEST_PROMPT,
} from "../../data/workshopKeynoteData";
import { BorderGlow } from "../fx/BorderGlow";
import { OfferQrCode } from "../keynote/OfferQrCode";

interface Props {
  slideId: number;
}

export const WorkshopBlock1To3Slides: React.FC<Props> = ({ slideId }) => {
  const [selectedVote, setSelectedVote] = useState<1 | 2 | 3 | null>(null);
  const [copiedSpec, setCopiedSpec] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Timer de 15 minutos do Slide 10 (Intervalo)
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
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
      // Silencioso caso clipboard exija permissao
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  // SLIDE 1: CAPA OFICIAL DO WORKSHOP
  if (slideId === 1) {
    const agendaCards = [
      {
        num: "01",
        time: "09h30",
        title: "Agente do Zero",
        desc: "Crie e calibre seu Agente Prospector ao vivo na máquina.",
      },
      {
        num: "02",
        time: "10h15",
        title: "Ficha + Campanha",
        desc: "Dossiê PDF real vira plano de 7 dias e 1ª arte de estúdio.",
      },
      {
        num: "03",
        time: "10h55",
        title: "Aprovação no Zap",
        desc: "Receba a prévia no celular e responda 1 para confirmar.",
      },
      {
        num: "04",
        time: "11h30",
        title: "Modo Agência B2B",
        desc: "Operador de PC, Nuvem 24h, Vídeos Reels e clientes ilimitados.",
      },
    ];

    return (
      <div className="grid w-full items-stretch gap-6 text-left lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {agendaCards.map((item) => (
              <div
                key={item.num}
                className="rounded-3xl border border-white/15 bg-[#12151C]/90 p-5 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between font-mono text-xs font-bold text-[#B9FC01]">
                  <span>ENTREGA {item.num}</span>
                  <span className="rounded-full bg-[#B9FC01]/15 px-2.5 py-0.5">{item.time}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-extrabold text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-snug text-zinc-300 sm:text-base">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B9FC01]/35 bg-[#11160E]/90 px-5 py-3.5 text-sm font-semibold text-zinc-200 sm:text-base">
            <span>
              <strong className="text-[#B9FC01]">Passe Trial 7 Dias Ativo:</strong> 100% prático até 13h15
            </span>
            <span className="font-mono text-xs font-bold text-[#B9FC01]">
              SEM TELA PRETA · SEM API PAGA OBRIGATÓRIA
            </span>
          </div>
        </div>

        <div className="relative flex min-h-[340px] items-end justify-center overflow-hidden rounded-3xl border border-[#B9FC01]/35 bg-[#0B0E14] px-4 pt-6 sm:min-h-[390px] lg:col-span-5">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(185,252,1,0.28),transparent_65%)]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#090A0D] via-[#090A0D]/70 to-transparent" />

          <img
            src="/images/avatars/estrategista.png"
            alt="Estrategista CriativoOS"
            className="relative z-10 -mr-10 h-56 w-auto object-contain opacity-85 sm:h-64"
          />
          <img
            src="/images/hero-cyber-operator-v2.png"
            alt="Operador Cyber CriativoOS"
            className="relative z-20 h-72 w-auto object-contain drop-shadow-[0_0_32px_rgba(185,252,1,0.3)] sm:h-80"
          />
          <img
            src="/images/avatars/editor_video.png"
            alt="Diretor de Vídeos Reels"
            className="relative z-10 -ml-10 h-56 w-auto object-contain opacity-85 sm:h-64"
          />
        </div>
      </div>
    );
  }

  // SLIDE 2: CONTRATO DE SALA E ENQUETE 1 / 2 / 3
  if (slideId === 2) {
    const votes = [
      {
        num: 1 as const,
        icon: Building2,
        title: "Meu Próprio Negócio",
        desc: "Quero automatizar meu perfil, vender meus produtos/serviços e eliminar trabalho manual.",
      },
      {
        num: 2 as const,
        icon: Briefcase,
        title: "Consultor ou Agência",
        desc: "Quero atender empresas, cobrar recorrência mensal e operar vários clientes sem caos.",
      },
      {
        num: 3 as const,
        icon: Layers,
        title: "Os Dois Objetivos",
        desc: "Quero rodar minha própria marca com IA e também abrir espaço para faturar com clientes.",
      },
    ];

    return (
      <div className="w-full space-y-6 text-left">
        <div className="grid gap-5 md:grid-cols-3">
          {votes.map((v) => {
            const Icon = v.icon;
            const active = selectedVote === v.num;
            return (
              <button
                key={v.num}
                type="button"
                onClick={() => setSelectedVote(v.num)}
                className={`flex flex-col justify-between rounded-3xl border p-6 text-left transition sm:p-7 ${
                  active
                    ? "border-[#B9FC01] bg-[#13190E] shadow-[0_0_40px_rgba(185,252,1,0.22)]"
                    : "border-white/15 bg-[#12151C] hover:border-white/35"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B9FC01] font-display text-2xl font-black text-[#050608]">
                      {v.num}
                    </span>
                    <Icon className="h-7 w-7 text-[#B9FC01]" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-base leading-snug text-zinc-300">{v.desc}</p>
                </div>
                <div className="mt-5 border-t border-white/10 pt-3 font-mono text-xs font-bold uppercase text-[#B9FC01]">
                  Digite {v.num} no chat do Zoom agora
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#0031CC]/50 bg-[#0D1326] px-6 py-4 text-center text-sm font-semibold text-zinc-200 sm:text-base">
          <strong className="text-[#B9FC01]">Combinado do Sábado:</strong> Até 12h15 você monta e roda na sua máquina usando o Passe de 7 dias. No final, abro a condição fechada de aluno para quem quiser manter tudo vitalício e destravar clientes ilimitados.
        </div>
      </div>
    );
  }

  // SLIDE 3: A SINDROME DA "BABA DA IA"
  if (slideId === 3) {
    return (
      <div className="grid w-full gap-6 text-left lg:grid-cols-2">
        <div className="rounded-3xl border border-red-500/40 bg-[#171012]/95 p-7 sm:p-9">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-500/15 px-3.5 py-1 font-mono text-xs font-bold text-red-400">
            <AlertTriangle className="h-4 w-4" />
            SEU CARGO ATUAL: "BABÁ DA IA"
          </div>
          <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Um estagiário desmemoriado em 10 abas soltas
          </h3>
          <ul className="mt-5 space-y-3.5 text-base font-medium leading-snug text-zinc-200 sm:text-lg">
            {[
              "Você pede o texto no ChatGPT e precisa explicar seu negócio toda semana.",
              "Copia o texto para o Canva, caça foto genérica e ajeita fonte manualmente.",
              "Copia tudo para uma planilha, agenda na mão e esquece de responder o cliente.",
              "Quando os créditos em dólar acabam, o processo inteiro para na sua mão.",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3">
                <X className="mt-1 h-5 w-5 shrink-0 text-red-400" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <BorderGlow
          backgroundColor="rgba(16, 22, 14, 0.94)"
          colors={["#B9FC01", "#31cf76", "#38bdf8"]}
          borderRadius={24}
          innerClassName="flex h-full flex-col justify-between !p-7 sm:!p-9"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#B9FC01]/15 px-3.5 py-1 font-mono text-xs font-bold text-[#B9FC01]">
              <Check className="h-4 w-4" />
              O NOVO PADRÃO: SISTEMA OPERACIONAL CRIATIVOOS
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Contexto fixo, pastas reais e equipe que executa
            </h3>
            <ul className="mt-5 space-y-3.5 text-base font-medium leading-snug text-zinc-200 sm:text-lg">
              {[
                "Ficha Estratégica lida automaticamente por todos os agentes da pasta.",
                "Puxa suas fotos reais, logo e paleta da marca sem perder a identidade.",
                "Opera computador, navegador, +253 aplicativos e rotinas 24h na nuvem.",
                "Manda a peça pronta no seu WhatsApp para você só responder 1.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-[#B9FC01]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 rounded-2xl border border-[#B9FC01]/30 bg-black/45 px-5 py-3 font-mono text-xs font-bold text-[#B9FC01] sm:text-sm">
            DE DIGITADOR DE PROMPT PARA DIRETOR DA SUA OPERAÇÃO
          </div>
        </BorderGlow>
      </div>
    );
  }

  // SLIDE 4: DUPLA OPORTUNIDADE 2027 (NEGOCIO PROPRIO VS. CONSULTOR/AGENCIA)
  if (slideId === 4) {
    return (
      <div className="grid w-full gap-6 text-left lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-7 sm:p-9">
          <div>
            <div className="font-mono text-xs font-bold uppercase text-zinc-400">
              CAMINHO 01 · PARA QUEM TEM NEGÓCIO PRÓPRIO
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Economia imediata de <span className="text-[#B9FC01]">R$ 4.950/mês</span>
            </h3>
            <ul className="mt-5 space-y-3 text-base text-zinc-200 sm:text-lg">
              <li>• Substitui social media, designer pontual, editor básico e SaaS em dólar.</li>
              <li>• Produz a semana inteira de posts, carrosséis e Stories em minutos.</li>
              <li>• Preserva seu rosto real e autoridade sem parecer "arte de robô".</li>
              <li>• Você acompanha e aprova tudo direto pelo WhatsApp no meio do dia.</li>
            </ul>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-black/35 px-5 py-3.5 font-mono text-sm font-bold text-zinc-200">
            RESULTADO: PRESENÇA CONSTANTE + CAIXA PRESERVADO
          </div>
        </div>

        <BorderGlow
          backgroundColor="rgba(12, 18, 30, 0.94)"
          colors={["#B9FC01", "#0031CC", "#38bdf8"]}
          borderRadius={24}
          innerClassName="flex h-full flex-col justify-between !p-7 sm:!p-9"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#B9FC01] px-3.5 py-1 font-mono text-xs font-extrabold uppercase text-[#050608]">
              <Sparkles className="h-3.5 w-3.5" />
              CAMINHO 02 · CONSULTOR, SOCIAL MEDIA &amp; AGÊNCIA DE IA
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Contratos de <span className="text-[#B9FC01]">R$ 1.500 a R$ 3.500/mês</span> por cliente
            </h3>
            <ul className="mt-5 space-y-3 text-base text-zinc-200 sm:text-lg">
              <li>• Donos de clínicas, escritórios e lojas querem IA, mas não querem operar ferramenta.</li>
              <li>• Você entrega: Ficha Diagnóstico PDF + Raio-X + Conteúdo com rosto do cliente.</li>
              <li>• Pastas 100% isoladas: zero risco de misturar dados ou arquivos entre empresas.</li>
              <li>• Com rotinas e aprovação no WhatsApp, <strong>você atende 10 clientes com esforço de 1</strong>.</li>
            </ul>
          </div>
          <div className="mt-6 rounded-2xl bg-[#0031CC]/35 px-5 py-3.5 font-mono text-sm font-bold text-[#B9FC01]">
            ALAVANCA B2B: 5 CLIENTES = R$ 7.500/MÊS A R$ 17.500/MÊS
          </div>
        </BorderGlow>
      </div>
    );
  }

  // SLIDE 5: CONFERENCIA DE AMBIENTE (PASSE TRIAL 7 DIAS)
  if (slideId === 5) {
    const steps = [
      {
        num: "01",
        title: "Instalador Nativo",
        desc: "2 cliques no Windows (.exe), Mac (.dmg) ou Linux (.AppImage). Zero tela preta de código.",
      },
      {
        num: "02",
        title: "Chave Trial 7 Dias",
        desc: "Cole o mesmo e-mail do ingresso e sua chave CRIA-IND-... enviada na confirmação.",
      },
      {
        num: "03",
        title: "10 IAs Grátis Inclusas",
        desc: "No Onboarding, selecione uma das 10 IAs gratuitas. Zero cartão em dólar para começar.",
      },
      {
        num: "04",
        title: "Kit da Marca Pronto",
        desc: "Separe uma pasta com 3 a 5 fotos reais (suas ou de cliente) + o arquivo da logo.",
      },
    ];

    return (
      <div className="w-full space-y-6 text-left">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-6"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#B9FC01]/15 font-mono text-sm font-extrabold text-[#B9FC01]">
                  {s.num}
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-snug text-zinc-300 sm:text-base">{s.desc}</p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 font-mono text-xs font-bold text-[#B9FC01]">
                <CheckCircle2 className="h-4 w-4" />
                CHECK AO VIVO
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 rounded-3xl border border-[#B9FC01]/35 bg-[#12170F] p-5 sm:grid-cols-3 sm:items-center">
          <div className="sm:col-span-2">
            <div className="font-mono text-xs font-bold text-[#B9FC01]">
              ATENÇÃO AO PASSE DE TESTE DE HOJE
            </div>
            <p className="mt-1 text-sm font-medium text-zinc-200 sm:text-base">
              Você está operando no modo base de 7 dias: criação de agentes livres + Ficha + 9 Criativos Base + WhatsApp funcionam ao vivo agora. Os 6 Criativos Pro com cadeado abrimos no Bloco 4!
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/45 p-3.5 text-center font-mono text-xs font-bold text-white">
            Válido até Sexta-Feira · Conversão automática no mesmo e-mail
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 6: ANATOMIA DE UM AGENTE PROFISSIONAL (4 PILARES)
  if (slideId === 6) {
    const pillars = [
      {
        num: "01",
        icon: Bot,
        title: "Cargo & Missão Clara",
        desc: "O que esse especialista faz exatamente e o que ele NÃO deve fazer (foco cirúrgico elimina resposta rasa).",
      },
      {
        num: "02",
        icon: FileText,
        title: "Contexto Fixo do Negócio",
        desc: "De onde ele lê oferta, público, promessa e identidade visual (nossa Ficha do Negócio / pasta da marca).",
      },
      {
        num: "03",
        icon: Terminal,
        title: "Regras de Tom & Anti-Padrões",
        desc: "Proibições explícitas ('sem clichês de IA', 'frases curtas') e critérios mensuráveis antes de responder.",
      },
      {
        num: "04",
        icon: Wrench,
        title: "Ferramentas & Ação Final",
        desc: "Qual formato ele precisa entregar pronto para uso (diagnóstico em pontos, script de WhatsApp, pauta de reunião).",
      },
    ];

    return (
      <div className="grid w-full gap-5 text-left md:grid-cols-2">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.num}
              className="rounded-3xl border border-white/15 bg-[#12151C] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#B9FC01]/40 bg-[#B9FC01]/10 px-3 py-1 font-mono text-xs font-extrabold text-[#B9FC01]">
                  PILAR {p.num}
                </span>
                <Icon className="h-6 w-6 text-[#B9FC01]" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-white">{p.title}</h3>
              <p className="mt-2 text-base leading-snug text-zinc-300">{p.desc}</p>
            </div>
          );
        })}
      </div>
    );
  }

  // SLIDE 7: MAO NA MASSA #1 - AGENTE PROSPECTOR & DIAGNOSTICO COMERCIAL
  if (slideId === 7) {
    return (
      <div className="grid w-full items-stretch gap-6 text-left lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-6 sm:p-7 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
                TEMPLATE AO VIVO · AGENTE #1 DO ZERO
              </span>
              <button
                type="button"
                onClick={() => void copyText(WORKSHOP_AGENT_BLUEPRINT.copyText, "spec")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#B9FC01] px-4 py-1.5 font-mono text-xs font-extrabold text-[#050608] transition active:scale-[0.97]"
              >
                {copiedSpec ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedSpec ? "Especificação Copiada!" : "Copiar Especificação Completa"}
              </button>
            </div>

            <h3 className="mt-3 font-display text-2xl font-extrabold text-white">
              {WORKSHOP_AGENT_BLUEPRINT.name}
            </h3>
            <p className="mt-1.5 text-sm leading-snug text-zinc-300 sm:text-base">
              {WORKSHOP_AGENT_BLUEPRINT.role}
            </p>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {WORKSHOP_AGENT_BLUEPRINT.rules.map((r) => (
                <div
                  key={r}
                  className="rounded-2xl border border-white/10 bg-black/40 p-3.5 text-xs leading-snug text-zinc-200 sm:text-sm"
                >
                  {r}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#B9FC01]/35 bg-[#11170E] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-extrabold text-[#B9FC01]">
                COMANDO DE TESTE NA TELA
              </span>
              <button
                type="button"
                onClick={() => void copyText(WORKSHOP_AGENT_TEST_PROMPT, "prompt")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B9FC01]/50 bg-[#B9FC01]/15 px-3 py-1 font-mono text-[11px] font-bold text-[#B9FC01] transition hover:bg-[#B9FC01]/25 active:scale-[0.97]"
              >
                {copiedPrompt ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copiedPrompt ? "Comando Copiado!" : "Copiar Comando"}
              </button>
            </div>
            <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-100 sm:text-sm">
              "{WORKSHOP_AGENT_TEST_PROMPT}"
            </p>
          </div>
        </div>

        <BorderGlow
          backgroundColor="rgba(16, 22, 14, 0.94)"
          colors={["#B9FC01", "#31cf76", "#38bdf8"]}
          borderRadius={24}
          className="lg:col-span-5"
          innerClassName="flex h-full flex-col justify-between !p-6 sm:!p-7"
        >
          <div>
            <div className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
              CHECK DE SALA &amp; A GRANDE REVELAÇÃO
            </div>
            <h4 className="mt-3 font-display text-2xl font-extrabold text-white">
              Rodou no seu PC? Digite <span className="text-[#B9FC01]">AGENTE PRONTO</span> no chat!
            </h4>
            <p className="mt-3 text-base leading-snug text-zinc-200">
              Você acabou de sentir na prática o cuidado necessário para estruturar e testar{" "}
              <strong>1 único especialista</strong> com contexto, regras e formato de saída.
            </p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-black/45 p-4 text-sm leading-snug text-zinc-200">
              <strong className="text-[#B9FC01]">Agora imagine calibrar 15 agentes diferentes:</strong>{" "}
              Copywriter, Designer de Carrossel, Stories com Zona Segura, Rosto Real, Radar de Concorrentes, PDF e 3 Diretores de Vídeos Reels...
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-[#B9FC01] px-4 py-3 text-center font-mono text-xs font-extrabold uppercase text-[#050608]">
            NO CRIATIVOOS COMPLETO OS 15 JÁ VÊM CALIBRADOS DE FÁBRICA
          </div>
        </BorderGlow>
      </div>
    );
  }

  // SLIDE 8: MAO NA MASSA #2 - FICHA DO NEGOCIO + ACERVO REAL
  if (slideId === 8) {
    return (
      <div className="grid w-full items-stretch gap-6 text-left lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-6 sm:p-8 lg:col-span-8">
          <div>
            <div className="font-mono text-xs font-extrabold text-[#B9FC01]">
              PASSO A PASSO · DOSSIÊ ESTRATÉGICO DA MARCA
            </div>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Da página web direto para o cérebro do seu CriativoOS
            </h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <div className="font-mono text-xs font-bold text-[#B9FC01]">01 · 14 PASSOS</div>
                <div className="mt-1.5 font-display text-lg font-bold text-white">Preencha ao vivo</div>
                <p className="mt-1 text-xs text-zinc-300 sm:text-sm">
                  Oferta, cliente ideal, tom de voz, diferenciais e concorrentes.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <div className="font-mono text-xs font-bold text-[#B9FC01]">02 · PDF EXECUTIVO</div>
                <div className="mt-1.5 font-display text-lg font-bold text-white">Gere o Dossiê</div>
                <p className="mt-1 text-xs text-zinc-300 sm:text-sm">
                  Clique em GERAR FICHA DO NEGÓCIO EM PDF e salve na pasta da marca.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                <div className="font-mono text-xs font-bold text-[#B9FC01]">03 · FOTOS + LOGO</div>
                <div className="mt-1.5 font-display text-lg font-bold text-white">Suba o Acervo</div>
                <p className="mt-1 text-xs text-zinc-300 sm:text-sm">
                  Suba 3 a 5 fotos reais e o logotipo para o sistema reconhecer sua estética.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#0031CC]/60 bg-[#0D1326] p-4 sm:p-5">
            <div className="font-mono text-xs font-extrabold text-[#B9FC01]">
              GANCHO DE OURO PARA CONSULTORES &amp; AGÊNCIAS:
            </div>
            <p className="mt-1 text-sm leading-snug text-zinc-100 sm:text-base">
              Na segunda-feira, sente 30 minutos com um empresário, preencha essa página com ele e entregue esse PDF executivo na hora. Ele já passa a enxergar você como{" "}
              <strong className="text-[#B9FC01]">agência de R$ 3.000/mês</strong>.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between rounded-3xl border border-[#B9FC01]/50 bg-[#12170E] p-6 text-center lg:col-span-4">
          <div className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
            ABRA NO NAVEGADOR AGORA
          </div>
          <div className="my-4">
            <OfferQrCode
              url="https://criativoos.com.br/ficha-do-negocio"
              label="Ficha do Negócio"
              highlighted
            />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
              <QrCode className="h-4 w-4 text-[#B9FC01]" />
              criativoos.com.br/ficha-do-negocio
            </div>
            <p className="mt-1.5 text-xs text-zinc-300">
              Escaneie ou digite no navegador e gere o PDF agora
            </p>
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 9: DA FICHA PDF A 1A CAMPANHA + APROVACAO 1 NO WHATSAPP
  if (slideId === 9) {
    const pipeline = [
      {
        icon: FolderOpen,
        step: "1. Pasta da Marca",
        desc: "Ficha PDF + 3 fotos reais + logo carregados no CriativoOS.",
      },
      {
        icon: FileText,
        step: "2. Plano Editorial 7 Dias",
        desc: "Pautas ligadas às dores reais e ofertas da sua Ficha.",
      },
      {
        icon: Camera,
        step: "3. 1ª Arte / Carrossel Base",
        desc: "Os 9 Criativos Base geram visual de estúdio + legenda com Gancho e CTA.",
      },
      {
        icon: MessageSquare,
        step: "4. Resposta '1' no WhatsApp",
        desc: "Prévia chega no seu celular e nada publica sem o seu '1'.",
      },
    ];

    return (
      <div className="grid w-full items-center gap-6 text-left lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-6">
          {pipeline.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-2xl border border-white/15 bg-[#12151C] p-4 sm:p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B9FC01]/15 text-[#B9FC01]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-white sm:text-xl">
                    {item.step}
                  </h3>
                  <p className="mt-0.5 text-sm text-zinc-300 sm:text-base">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#B9FC01]/40 bg-[#0F1218]">
            <img
              src="/images/criativo-ia-operacao-v1-dark.webp"
              alt="Exemplo de criação visual no CriativoOS"
              className="h-60 w-full object-cover object-top sm:h-64"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-emerald-400/40 bg-[#0E1813] p-5">
            <div>
              <div className="font-mono text-xs font-extrabold text-emerald-300">
                EFEITO DOTAÇÃO NO BOLSO · QR CODE WHATSAPP
              </div>
              <p className="mt-1 text-sm font-medium text-zinc-200 sm:text-base">
                Mande áudio da rua e receba a arte pronta no WhatsApp.
              </p>
            </div>
            <div className="rounded-2xl bg-[#B9FC01] px-5 py-2.5 font-mono text-base font-black text-[#050608]">
              Responda: 1
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 10: INTERVALO OFICIAL 15 MIN + DESAFIO DOS PRINTS NO GRUPO VIP
  return (
    <div className="grid w-full items-stretch gap-6 text-left lg:grid-cols-12">
      <BorderGlow
        backgroundColor="rgba(16, 22, 14, 0.95)"
        colors={["#B9FC01", "#FBBF24", "#38bdf8"]}
        borderRadius={26}
        className="lg:col-span-6"
        innerClassName="flex h-full flex-col items-center justify-center text-center !p-8"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-[#B9FC01]/15 px-4 py-1 font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
          <Clock className="h-4 w-4" />
          CRONÔMETRO DE RETORNO · VOLTAMOS ÀS 11H30
        </div>

        <div className="my-6 font-mono text-7xl font-black tracking-tight text-white sm:text-8xl">
          {mins}:{secs}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            className="volt-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition active:scale-[0.97]"
          >
            {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {timerRunning ? "Pausar Timer" : "Iniciar 15:00"}
          </button>

          <button
            type="button"
            onClick={() => {
              setTimerRunning(false);
              setSecondsLeft(15 * 60);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition hover:border-[#B9FC01] active:scale-[0.97]"
          >
            <RotateCcw className="h-4 w-4" />
            Reiniciar
          </button>

          <button
            type="button"
            onClick={() => setSecondsLeft((s) => s + 5 * 60)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-4 py-3 font-mono text-xs font-bold text-zinc-200 transition hover:border-white/40"
          >
            +5 min
          </button>
        </div>
      </BorderGlow>

      <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#12151C] p-7 sm:p-8 lg:col-span-6">
        <div>
          <div className="font-mono text-xs font-extrabold uppercase text-[#B9FC01]">
            DESAFIO DO INTERVALO NO GRUPO VIP DOS ALUNOS
          </div>
          <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Tire uma foto ou print da sua 1ª criação rodando no seu PC!
          </h3>
          <ul className="mt-4 space-y-3 text-base text-zinc-200">
            <li>• Poste agora no Grupo VIP de Alunos no WhatsApp (mensagem G10-B).</li>
            <li>• Vou abrir os melhores prints ao vivo aqui na tela antes de começarmos o Bloco 4.</li>
          </ul>
        </div>

        <div className="mt-6 rounded-2xl border border-[#B9FC01]/35 bg-[#11170E] p-5">
          <div className="font-mono text-xs font-extrabold text-[#B9FC01]">
            NA VOLTA ÀS 11H30 · BLOCO 4 IMPERDÍVEL:
          </div>
          <p className="mt-1.5 text-sm font-medium text-zinc-200 sm:text-base">
            Operador de Computador + Nuvem 24h + os 6 Criativos Pro trancados no Trial (Rosto Real, Concorrentes, PDF e os 3 Diretores de Vídeos Reels) + Matemática de Agência.
          </p>
        </div>
      </div>
    </div>
  );
};
