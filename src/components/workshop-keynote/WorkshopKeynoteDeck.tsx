import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Maximize2,
  MessageSquare,
  Minimize2,
  NotebookPen,
  ShieldQuestion,
  X,
} from "lucide-react";
import {
  WORKSHOP_BLOCKS,
  WORKSHOP_OBJECTIONS,
  WORKSHOP_SLIDES,
  type WorkshopBlockNumber,
} from "../../data/workshopKeynoteData";
import { WorkshopBlock1To3Slides } from "./WorkshopBlock1To3Slides";
import { WorkshopBlock4To6Slides } from "./WorkshopBlock4To6Slides";

export const WorkshopKeynoteDeck: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notesTab, setNotesTab] = useState<"cue" | "objections">("cue");

  const deckRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const slides = WORKSHOP_SLIDES;
  const currentSlide = slides[currentIdx] ?? slides[0];
  const progressPct = ((currentIdx + 1) / slides.length) * 100;

  const goNext = useCallback(() => {
    setCurrentIdx((prev) => Math.min(slides.length - 1, prev + 1));
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setCurrentIdx((prev) => Math.max(0, prev - 1));
  }, []);

  const jumpToBlock = (blockNum: WorkshopBlockNumber) => {
    const idx = slides.findIndex((s) => s.block === blockNum);
    if (idx >= 0) setCurrentIdx(idx);
  };

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement && deckRef.current) {
      await deckRef.current.requestFullscreen?.();
      setIsFullscreen(true);
    } else if (document.fullscreenElement) {
      await document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toUpperCase() ?? "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === " ") {
        // Permite Espaco acionar botoes focados (como Copiar ou Timer) sem pular slide por acidente
        if (tag === "BUTTON" || tag === "A") return;
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        setNotesOpen((prev) => !prev);
      } else if (e.key === "Escape" && notesOpen) {
        setNotesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, notesOpen, toggleFullscreen]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    gsap.fromTo(
      el,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" }
    );
  }, [currentSlide.id]);

  return (
    <div
      ref={deckRef}
      className="relative flex min-h-screen flex-col justify-between bg-[#07080C] bg-linear-grid bg-volt-radial text-white"
    >
      {/* Topbar dos 6 Blocos Oficiais do Workshop */}
      <header className="border-b border-white/10 bg-[#07080C]/85 px-5 py-3 backdrop-blur-xl sm:px-10 xl:px-14">
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href="/workshop"
              aria-label="Página oficial do Workshop"
              className="transition active:scale-[0.97]"
            >
              <img
                src="/logo-criativoos-dark.svg"
                alt="CriativoOS"
                className="h-7 w-auto"
              />
            </a>
            <span className="rounded-full border border-[#B9FC01]/45 bg-[#B9FC01]/12 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#B9FC01]">
              WORKSHOP 05/12 · 09h-13h15
            </span>
          </div>

          <nav aria-label="Blocos do Workshop" className="flex flex-wrap items-center gap-1.5">
            {WORKSHOP_BLOCKS.map((item) => {
              const active = currentSlide.block === item.block;
              return (
                <button
                  key={item.block}
                  type="button"
                  onClick={() => jumpToBlock(item.block)}
                  title={`${item.label} (${item.timeRange})`}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition duration-150 active:scale-[0.97] ${
                    active
                      ? "bg-[#B9FC01] text-[#050608] shadow-[0_0_20px_rgba(185,252,1,0.35)]"
                      : "bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12] hover:text-white"
                  }`}
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setNotesOpen((prev) => !prev)}
              title="Notas do Apresentador e 10 Objeções (Tecla N)"
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs font-bold transition active:scale-[0.97] ${
                notesOpen
                  ? "border-[#B9FC01] bg-[#B9FC01] text-[#050608]"
                  : "border-white/15 bg-white/[0.05] text-zinc-200 hover:border-[#B9FC01]/50"
              }`}
            >
              <NotebookPen className="h-3.5 w-3.5" />
              <span>Notas (N)</span>
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              title="Tela Cheia (F)"
              className="rounded-full border border-white/15 bg-white/[0.05] p-2.5 text-zinc-200 transition hover:border-white/35 active:scale-[0.97]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Palco Principal do Slide Atual */}
      <main className="flex w-full flex-1 flex-col justify-center px-5 py-5 sm:px-10 sm:py-6 xl:px-14">
        <div ref={stageRef} className="w-full text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-xs font-bold text-zinc-200">
              <Clock className="h-3.5 w-3.5 text-[#B9FC01]" />
              {currentSlide.timeSlot}
            </span>
            <span className="inline-block rounded-full border border-[#B9FC01]/45 bg-[#B9FC01]/12 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#B9FC01]">
              {currentSlide.badge}
            </span>
          </div>

          <h1 className="mx-auto mt-3 max-w-6xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl xl:text-[50px]">
            {currentSlide.title}
          </h1>
          <p className="mx-auto mt-3 max-w-5xl text-base font-medium leading-snug text-zinc-200 sm:text-xl xl:text-[22px]">
            {currentSlide.subtitle}
          </p>

          <div className="mt-7 w-full">
            {currentSlide.id <= 10 ? (
              <WorkshopBlock1To3Slides slideId={currentSlide.id} />
            ) : (
              <WorkshopBlock4To6Slides slideId={currentSlide.id} />
            )}
          </div>
        </div>
      </main>

      {/* Drawer Lateral de Notas do Palco e Matriz das 10 Objecoes (Tecla N) */}
      {notesOpen && (
        <aside
          aria-label="Notas do Apresentador"
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/15 bg-[#0C0E14]/95 shadow-2xl backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <div className="font-mono text-[11px] font-bold uppercase text-[#B9FC01]">
                GUIA PRIVADO DO PALCO · SLIDE {String(currentSlide.id).padStart(2, "0")}
              </div>
              <div className="font-display text-base font-extrabold text-white">
                Notas &amp; Quebra de Objeções
              </div>
            </div>
            <button
              type="button"
              onClick={() => setNotesOpen(false)}
              className="rounded-full border border-white/15 bg-white/[0.06] p-2 text-zinc-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex gap-2 border-b border-white/10 px-5 py-3">
            <button
              type="button"
              onClick={() => setNotesTab("cue")}
              className={`flex-1 rounded-full py-1.5 font-mono text-xs font-bold transition ${
                notesTab === "cue"
                  ? "bg-[#B9FC01] text-[#050608]"
                  : "bg-white/[0.06] text-zinc-300 hover:text-white"
              }`}
            >
              Cola do Slide
            </button>
            <button
              type="button"
              onClick={() => setNotesTab("objections")}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 font-mono text-xs font-bold transition ${
                notesTab === "objections"
                  ? "bg-[#B9FC01] text-[#050608]"
                  : "bg-white/[0.06] text-zinc-300 hover:text-white"
              }`}
            >
              <ShieldQuestion className="h-3.5 w-3.5" />
              10 Objeções
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {notesTab === "cue" ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#B9FC01]/35 bg-[#12170E] p-4">
                  <div className="font-mono text-xs font-bold uppercase text-[#B9FC01]">
                    O QUE FALAR / FAZER NESTE SLIDE ({currentSlide.timeSlot})
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-100">
                    {currentSlide.presenterCue}
                  </p>
                </div>

                {currentSlide.chatAction && (
                  <div className="rounded-2xl border border-[#0031CC]/60 bg-[#0D1326] p-4">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-sky-300">
                      <MessageSquare className="h-4 w-4" />
                      AÇÃO NO CHAT / GRUPO VIP
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-white">
                      {currentSlide.chatAction}
                    </p>
                  </div>
                )}

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-zinc-300">
                  <strong className="block text-white">Dica de Uso no Zoom:</strong>
                  Abra esta aba em outra janela ou pressione <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[#B9FC01]">N</kbd> apenas fora do compartilhamento de tela se quiser ler suas colas sem os alunos verem.
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {WORKSHOP_OBJECTIONS.map((obj, idx) => (
                  <div
                    key={obj.objection}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="font-mono text-[11px] font-bold text-[#B9FC01]">
                      OBJEÇÃO #{String(idx + 1).padStart(2, "0")}
                    </div>
                    <div className="mt-1 font-display text-sm font-extrabold text-white">
                      {obj.objection}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {obj.answer}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Rodape de Navegacao e Progresso */}
      <footer className="border-t border-white/10 bg-[#07080C]/90 px-5 py-3.5 backdrop-blur-xl sm:px-10 xl:px-14">
        <div className="w-full">
          <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#B9FC01] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10 active:scale-[0.97] disabled:opacity-30 sm:text-sm"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </button>

            <div className="text-center font-mono text-xs text-zinc-300 sm:text-sm">
              Slide <strong className="text-white">{String(currentIdx + 1).padStart(2, "0")}</strong> /{" "}
              {slides.length} · <span className="hidden md:inline">← → Navegar · N Notas · F Tela Cheia</span>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={currentIdx === slides.length - 1}
              className="volt-button inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-extrabold transition active:scale-[0.97] disabled:opacity-30 sm:text-sm"
            >
              Próximo
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
