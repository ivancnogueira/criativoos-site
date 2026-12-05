import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Clock,
  Copy,
  FileText,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  ShieldQuestion,
} from "lucide-react";
import {
  WORKSHOP_ACTS,
  WORKSHOP_AGENT_BLUEPRINT_COPY,
  WORKSHOP_AGENT_TEST_PROMPT,
} from "../data/workshopKeynoteData";
import {
  WORKSHOP_OBJECTIONS,
  WORKSHOP_SCRIPT_BLOCKS,
} from "../data/workshopScriptData";

const SCROLL_INTERVALS_MS = [75, 58, 45, 32, 20] as const;

export const WorkshopScriptPage: React.FC = () => {
  const [tab, setTab] = useState<"script" | "objections" | "copy">("script");
  const [fontSizePx, setFontSizePx] = useState(21);
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState<number>(3);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [runningClock, setRunningClock] = useState(false);
  const [copiedId, setCopiedId] = useState<"blueprint" | "prompt" | null>(null);

  useEffect(() => {
    document.title = "CriativoOS | Roteiro & Teleprompter do Workshop (3 Atos)";
  }, []);

  useEffect(() => {
    if (!runningClock) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [runningClock]);

  useEffect(() => {
    if (!autoScroll) return;
    const intervalMs = SCROLL_INTERVALS_MS[scrollSpeed - 1] ?? 45;
    const id = window.setInterval(() => {
      window.scrollBy({ top: 1, behavior: "auto" });
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [autoScroll, scrollSpeed]);

  const handleCopy = async (text: string, id: "blueprint" | "prompt") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard requer contexto seguro
    }
  };

  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
  const secs = String(elapsedSec % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      {!autoScroll && (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0D0D0D]/95 px-4 py-3 backdrop-blur-xl sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <a
                href="/apresentacao-workshop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-zinc-300 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Abrir Slides
              </a>
              <span className="font-display text-sm font-bold text-[#B9FC01]">
                Roteiro Workshop · 3 Atos
              </span>
            </div>

            <div className="flex items-center rounded-full border border-white/15 bg-white/[0.04] p-1 text-xs">
              <button
                type="button"
                onClick={() => setTab("script")}
                className={`rounded-full px-3 py-1 font-semibold ${
                  tab === "script" ? "bg-[#B9FC01] text-[#0D0D0D]" : "text-zinc-300"
                }`}
              >
                Roteiro ({WORKSHOP_SCRIPT_BLOCKS.length} Slides)
              </button>
              <button
                type="button"
                onClick={() => setTab("objections")}
                className={`rounded-full px-3 py-1 font-semibold ${
                  tab === "objections" ? "bg-[#B9FC01] text-[#0D0D0D]" : "text-zinc-300"
                }`}
              >
                10 Objeções
              </button>
              <button
                type="button"
                onClick={() => setTab("copy")}
                className={`rounded-full px-3 py-1 font-semibold ${
                  tab === "copy" ? "bg-[#B9FC01] text-[#0D0D0D]" : "text-zinc-300"
                }`}
              >
                Prompts Ao Vivo
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[#B9FC01]">
                {mins}:{secs}
              </span>
              <button
                type="button"
                onClick={() => setRunningClock((r) => !r)}
                className="rounded-full border border-white/15 px-3 py-1 hover:bg-white/10"
              >
                {runningClock ? "Pausar Timer" : "Iniciar Timer"}
              </button>
              <button
                type="button"
                onClick={() => setElapsedSec(0)}
                title="Zerar timer"
                className="rounded-full border border-white/15 p-1.5 hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setAutoScroll(true)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 font-semibold hover:border-[#B9FC01] hover:text-[#B9FC01]"
              >
                <Play className="h-3.5 w-3.5" />
                Auto-Scroll
              </button>
              <button
                type="button"
                onClick={() => setFontSizePx((f) => Math.max(16, f - 2))}
                className="rounded-full border border-white/15 px-2.5 py-1"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontSizePx((f) => Math.min(34, f + 2))}
                className="rounded-full border border-white/15 px-2.5 py-1"
              >
                A+
              </button>
              <a
                href="/kit-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className="volt-button inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Kit WhatsApp
              </a>
            </div>
          </div>
        </header>
      )}

      {autoScroll && (
        <aside className="fixed right-3 top-1/2 z-50 flex w-36 -translate-y-1/2 flex-col gap-2 rounded-2xl border border-white/15 bg-[#0D0D0D]/92 p-2.5 shadow-2xl backdrop-blur-xl sm:right-5">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-center font-mono text-sm font-bold text-[#B9FC01]">
            {mins}:{secs}
          </div>
          <button
            type="button"
            onClick={() => setAutoScroll(false)}
            className="volt-button inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-extrabold"
          >
            <Pause className="h-3.5 w-3.5 shrink-0" />
            Pausar
          </button>
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setScrollSpeed((v) => Math.max(1, v - 1))}
              className="rounded-lg border border-white/15 py-1 text-xs font-bold hover:bg-white/10"
            >
              Vel -
            </button>
            <button
              type="button"
              onClick={() => setScrollSpeed((v) => Math.min(5, v + 1))}
              className="rounded-lg border border-white/15 py-1 text-xs font-bold hover:bg-white/10"
            >
              Vel +
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setFontSizePx((f) => Math.max(16, f - 2))}
              className="rounded-lg border border-white/15 py-1.5 text-xs font-bold hover:bg-white/10"
            >
              A-
            </button>
            <button
              type="button"
              onClick={() => setFontSizePx((f) => Math.min(34, f + 2))}
              className="rounded-lg border border-white/15 py-1.5 text-xs font-bold hover:bg-white/10"
            >
              A+
            </button>
          </div>
        </aside>
      )}

      <main
        className={`mx-auto max-w-4xl px-4 pt-8 pb-28 sm:px-8 ${
          autoScroll ? "pr-40 sm:pr-44" : ""
        }`}
      >
        {tab === "script" && (
          <>
            <div className="flex flex-wrap gap-2">
              {WORKSHOP_ACTS.map((act) => (
                <a
                  key={act.act}
                  href={`#workshop-ato-${act.act}`}
                  className="rounded-full border border-white/10 bg-[#141416] px-4 py-1.5 font-mono text-xs text-zinc-300 hover:border-[#B9FC01]"
                >
                  {act.label}
                </a>
              ))}
            </div>

            <div className="mt-8 space-y-6">
              {WORKSHOP_SCRIPT_BLOCKS.map((block, idx) => {
                const showActBanner =
                  idx === 0 || WORKSHOP_SCRIPT_BLOCKS[idx - 1].act !== block.act;
                const actMeta = WORKSHOP_ACTS.find((a) => a.act === block.act);

                return (
                  <React.Fragment key={block.slideId}>
                    {showActBanner && actMeta && (
                      <div
                        id={`workshop-ato-${actMeta.act}`}
                        className="scroll-mt-24 pt-6 font-mono text-xs uppercase tracking-[0.2em] text-[#B9FC01]"
                      >
                        {actMeta.label}
                      </div>
                    )}

                    <article className="rounded-3xl border border-white/10 bg-[#141416] p-6 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                        <span className="font-mono text-xs font-bold text-[#B9FC01]">
                          SLIDE {String(block.slideId).padStart(2, "0")}/{WORKSHOP_SCRIPT_BLOCKS.length} ·{" "}
                          {block.slideTitle}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                          <Clock className="h-3.5 w-3.5 text-[#B9FC01]" />
                          {block.timeSlot}
                        </span>
                      </div>

                      <div className="mt-3 rounded-xl bg-amber-400/10 px-3.5 py-2 font-mono text-xs text-amber-200">
                        {block.stageDirection}
                      </div>

                      {block.chatAction && (
                        <div className="mt-2.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3.5 py-2 font-mono text-xs text-sky-200">
                          CHAT / GRUPO: {block.chatAction}
                        </div>
                      )}

                      <p
                        className="mt-4 leading-relaxed text-zinc-100"
                        style={{ fontSize: `${fontSizePx}px` }}
                      >
                        {block.spokenText}
                      </p>
                    </article>
                  </React.Fragment>
                );
              })}
            </div>
          </>
        )}

        {tab === "objections" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#B9FC01]">
              <ShieldQuestion className="h-4 w-4" />
              Matriz das 10 Objeções para Responder Ao Vivo no Fechamento
            </div>
            {WORKSHOP_OBJECTIONS.map((item, idx) => (
              <div
                key={item.objection}
                className="rounded-3xl border border-white/10 bg-[#141416] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#B9FC01]">
                    OBJEÇÃO #{String(idx + 1).padStart(2, "0")}
                  </span>
                  {item.highlight && (
                    <span className="rounded-full bg-[#B9FC01]/15 px-3 py-0.5 font-mono text-xs font-bold text-[#B9FC01]">
                      {item.highlight}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                  {item.objection}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-zinc-200">{item.answer}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "copy" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-[#141416] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-display text-lg font-extrabold text-white">
                  <FileText className="h-5 w-5 text-[#B9FC01]" />
                  Blueprint Completo do Agente Prospector (Slide 16)
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy(WORKSHOP_AGENT_BLUEPRINT_COPY, "blueprint")}
                  className="volt-button inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold"
                >
                  {copiedId === "blueprint" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedId === "blueprint" ? "Copiado!" : "Copiar Blueprint"}
                </button>
              </div>
              <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-xs leading-relaxed text-zinc-200">
                {WORKSHOP_AGENT_BLUEPRINT_COPY}
              </pre>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#141416] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-display text-lg font-extrabold text-white">
                  Comando de Teste Ao Vivo (Slide 16)
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy(WORKSHOP_AGENT_TEST_PROMPT, "prompt")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-bold text-white hover:bg-white/12"
                >
                  {copiedId === "prompt" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedId === "prompt" ? "Copiado!" : "Copiar Comando"}
                </button>
              </div>
              <p className="mt-4 rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-sm leading-relaxed text-zinc-200">
                {WORKSHOP_AGENT_TEST_PROMPT}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
