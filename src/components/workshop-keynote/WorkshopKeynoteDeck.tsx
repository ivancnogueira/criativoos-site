import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";
import {
  WORKSHOP_ACTS,
  WORKSHOP_SLIDES,
  type WorkshopActNumber,
} from "../../data/workshopKeynoteData";
import { WorkshopAct1Slides } from "./WorkshopAct1Slides";
import { WorkshopAct2Slides } from "./WorkshopAct2Slides";
import { WorkshopAct3Slides } from "./WorkshopAct3Slides";

export const WorkshopKeynoteDeck: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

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

  const jumpToAct = (actNum: WorkshopActNumber) => {
    const idx = slides.findIndex((s) => s.act === actNum);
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
        if (tag === "BUTTON" || tag === "A") return;
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        void toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, toggleFullscreen]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    gsap.fromTo(
      el,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" }
    );
  }, [currentSlide.id]);

  return (
    <div
      ref={deckRef}
      className="flex min-h-screen flex-col justify-between bg-[#07080C] bg-linear-grid bg-volt-radial text-white"
    >
      {/* Topbar Limpa: Logo + 3 Atos + Tela Cheia (Sem notas na tela projetada) */}
      <header className="border-b border-white/10 bg-[#07080C]/85 px-5 py-3 backdrop-blur-xl sm:px-10 xl:px-16">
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
            <span className="rounded-full border border-[#B9FC01]/40 bg-[#B9FC01]/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#B9FC01]">
              WORKSHOP AO VIVO
            </span>
          </div>

          <nav aria-label="Atos do Workshop" className="flex flex-wrap items-center gap-2">
            {WORKSHOP_ACTS.map((item) => {
              const active = currentSlide.act === item.act;
              return (
                <button
                  key={item.act}
                  type="button"
                  onClick={() => jumpToAct(item.act)}
                  title={item.label}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-bold transition duration-150 active:scale-[0.97] ${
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
      </header>

      {/* Palco Principal */}
      <main className="flex w-full flex-1 flex-col justify-center px-5 py-6 sm:px-10 sm:py-8 xl:px-16">
        <div ref={stageRef} className="w-full text-center">
          <span className="inline-block rounded-full border border-[#B9FC01]/45 bg-[#B9FC01]/12 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#B9FC01]">
            {currentSlide.badge}
          </span>

          <h1 className="mx-auto mt-4 max-w-5xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl xl:text-[54px]">
            {currentSlide.title}
          </h1>

          {currentSlide.subtitle && (
            <p className="mx-auto mt-3 max-w-4xl text-base font-medium leading-snug text-zinc-300 sm:text-xl">
              {currentSlide.subtitle}
            </p>
          )}

          <div className="mt-8 w-full">
            {currentSlide.act === 1 && <WorkshopAct1Slides slideId={currentSlide.id} />}
            {currentSlide.act === 2 && <WorkshopAct2Slides slideId={currentSlide.id} />}
            {currentSlide.act === 3 && <WorkshopAct3Slides slideId={currentSlide.id} />}
          </div>
        </div>
      </main>

      {/* Rodape Minimalista */}
      <footer className="border-t border-white/10 bg-[#07080C]/90 px-5 py-3.5 backdrop-blur-xl sm:px-10 xl:px-16">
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

            <div className="text-center font-mono text-xs text-zinc-400 sm:text-sm">
              Slide <strong className="text-white">{String(currentIdx + 1).padStart(2, "0")}</strong> /{" "}
              {slides.length}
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
