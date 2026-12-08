import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Globe,
  Loader2,
  Ruler,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { Footer } from "../components/landing/Footer";
import { AdSenseSlot } from "../components/character-sheet/AdSenseSlot";
import { Comparator8kSection } from "../components/character-sheet/Comparator8kSection";
import {
  dispatchLeadCapture,
  LeadCaptureDownloadModal,
  readSavedLead,
} from "../components/character-sheet/LeadCaptureDownloadModal";
import { TechnicalManualSection } from "../components/character-sheet/TechnicalManualSection";
import {
  DEFAULT_BG_COLOR,
  DEFAULT_CHIN_Y,
  DEFAULT_EYE_Y,
  DEFAULT_LABEL_BY_LANG,
  SLOT_CONFIGS,
  UI_COPY,
  type LabelPosition,
  type LoadedSlotImage,
  type SheetLang,
  type SlotTransform,
} from "../components/character-sheet/characterSheetData";
import {
  exportSheet8KWebP,
  hitTestSlot,
  renderMasterSheet,
} from "../components/character-sheet/sheetCanvasEngine";

function createInitialTransforms(): SlotTransform[] {
  return SLOT_CONFIGS.map((slot) => ({
    zoom: slot.defaultZoom,
    panX: 0,
    panY: 0,
  }));
}

export const CharacterSheet8kPage: React.FC = () => {
  const [lang, setLang] = useState<SheetLang>("pt");
  const [charName, setCharName] = useState<string>(DEFAULT_LABEL_BY_LANG.pt);
  const [textPos, setTextPos] = useState<LabelPosition>("top-center");
  const [textOpacity, setTextOpacity] = useState<number>(0.3);
  const [bgColor, setBgColor] = useState<string>(DEFAULT_BG_COLOR);

  const [showGuides, setShowGuides] = useState<boolean>(false);
  const [eyeY, setEyeY] = useState<number>(DEFAULT_EYE_Y);
  const [chinY, setChinY] = useState<number>(DEFAULT_CHIN_Y);

  const [images, setImages] = useState<Array<LoadedSlotImage | null>>(() =>
    Array.from({ length: SLOT_CONFIGS.length }, () => null)
  );
  const [transforms, setTransforms] = useState<SlotTransform[]>(createInitialTransforms);
  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(null);
  const [openPrompts, setOpenPrompts] = useState<Record<number, boolean>>({});
  const [copiedPromptIdx, setCopiedPromptIdx] = useState<number | null>(null);

  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccessInfo, setExportSuccessInfo] = useState<string | null>(null);
  const [exportErrorInfo, setExportErrorInfo] = useState<string | null>(null);
  const [leadModalOpen, setLeadModalOpen] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef(images);
  imagesRef.current = images;

  const dragRef = useRef<{
    slotIndex: number | null;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
  }>({
    slotIndex: null,
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
  });

  const copy = UI_COPY[lang];
  const loadedCount = images.filter(Boolean).length;
  const guideGap = Math.max(0, Math.round(chinY - eyeY));
  const guideCenter = Math.round((eyeY + chinY) / 2);

  // Limpa object URLs ao desmontar
  useEffect(() => {
    return () => {
      for (const item of imagesRef.current) {
        if (item?.objectUrl) URL.revokeObjectURL(item.objectUrl);
      }
    };
  }, []);

  const drawPreview = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = Math.max(320, Math.round(rect.width || 960));
    const cssH = Math.round((cssW * 9) / 16);

    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    renderMasterSheet(ctx, canvas.width, canvas.height, {
      images,
      transforms,
      bgColor,
      charName,
      textPos,
      textOpacity,
      showGuides,
      eyeY,
      chinY,
      activeSlotIndex,
      lang,
      isExport: false,
    });
  }, [
    images,
    transforms,
    bgColor,
    charName,
    textPos,
    textOpacity,
    showGuides,
    eyeY,
    chinY,
    activeSlotIndex,
    lang,
  ]);

  useEffect(() => {
    drawPreview();
  }, [drawPreview]);

  useEffect(() => {
    const onResize = () => drawPreview();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [drawPreview]);

  const handleLanguageChange = (nextLang: SheetLang) => {
    setCharName((prev) => {
      const defaults = Object.values(DEFAULT_LABEL_BY_LANG);
      return defaults.includes(prev) ? DEFAULT_LABEL_BY_LANG[nextLang] : prev;
    });
    setLang(nextLang);
  };

  const handleUploadSlot = (slotIdx: number, file: File | undefined) => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      setImages((prev) => {
        const next = [...prev];
        const previous = next[slotIdx];
        if (previous?.objectUrl) URL.revokeObjectURL(previous.objectUrl);
        next[slotIdx] = {
          img: image,
          objectUrl,
          fileName: file.name,
          width: image.naturalWidth,
          height: image.naturalHeight,
          sizeBytes: file.size,
        };
        return next;
      });
      setActiveSlotIndex(slotIdx);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
    };
    image.src = objectUrl;
  };

  const handleRemoveSlot = (slotIdx: number) => {
    setImages((prev) => {
      const next = [...prev];
      const previous = next[slotIdx];
      if (previous?.objectUrl) URL.revokeObjectURL(previous.objectUrl);
      next[slotIdx] = null;
      return next;
    });
  };

  const updateTransform = (slotIdx: number, patch: Partial<SlotTransform>) => {
    setTransforms((prev) =>
      prev.map((tf, idx) => (idx === slotIdx ? { ...tf, ...patch } : tf))
    );
  };

  const applyPreset = (slotIdx: number, zoom: number, panX: number, panY: number) => {
    updateTransform(slotIdx, { zoom, panX, panY });
    setActiveSlotIndex(slotIdx);
  };

  const togglePrompt = (slotIdx: number) => {
    setOpenPrompts((prev) => ({ ...prev, [slotIdx]: !prev[slotIdx] }));
  };

  const copyPrompt = async (slotIdx: number, promptText: string) => {
    try {
      await navigator.clipboard.writeText(promptText);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = promptText;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopiedPromptIdx(slotIdx);
    window.setTimeout(() => {
      setCopiedPromptIdx((curr) => (curr === slotIdx ? null : curr));
    }, 1800);
  };

  const handleMoveFullCaliper = (nextCenter: number) => {
    const half = (chinY - eyeY) / 2;
    let nextEye = Math.round(nextCenter - half);
    let nextChin = Math.round(nextCenter + half);
    if (nextEye < 100) {
      nextChin += 100 - nextEye;
      nextEye = 100;
    }
    if (nextChin > 4220) {
      nextEye -= nextChin - 4220;
      nextChin = 4220;
    }
    setEyeY(Math.max(100, nextEye));
    setChinY(Math.min(4220, nextChin));
  };

  const getNormalizedCanvasPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return {
      normX: (clientX - rect.left) / rect.width,
      normY: (clientY - rect.top) / rect.height,
      rect,
    };
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getNormalizedCanvasPoint(e.clientX, e.clientY);
    if (!pt) return;
    const slotIdx = hitTestSlot(pt.normX, pt.normY);
    setActiveSlotIndex(slotIdx);
    if (slotIdx === null || !images[slotIdx]) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      slotIndex: slotIdx,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: transforms[slotIdx].panX,
      origPanY: transforms[slotIdx].panY,
    };
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (drag.slotIndex === null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;

    const factor8k = 7680 / rect.width;
    const dx8k = Math.round((e.clientX - drag.startX) * factor8k);
    const dy8k = Math.round((e.clientY - drag.startY) * factor8k);

    const nextPanX = Math.min(1500, Math.max(-1500, drag.origPanX + dx8k));
    const nextPanY = Math.min(1500, Math.max(-1500, drag.origPanY + dy8k));

    updateTransform(drag.slotIndex, { panX: nextPanX, panY: nextPanY });
  };

  const handleCanvasPointerUp = () => {
    dragRef.current.slotIndex = null;
  };

  const handleCanvasWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    const pt = getNormalizedCanvasPoint(e.clientX, e.clientY);
    if (!pt) return;
    const slotIdx = hitTestSlot(pt.normX, pt.normY);
    if (slotIdx === null || !images[slotIdx]) return;

    e.preventDefault();
    const cfg = SLOT_CONFIGS[slotIdx];
    const delta = e.deltaY < 0 ? 0.05 : -0.05;
    const nextZoom = Number(
      Math.min(cfg.maxZoom, Math.max(0.5, transforms[slotIdx].zoom + delta)).toFixed(2)
    );
    setActiveSlotIndex(slotIdx);
    updateTransform(slotIdx, { zoom: nextZoom });
  };

  const runActual8kExport = useCallback(async () => {
    setIsExporting(true);
    setExportErrorInfo(null);
    setExportSuccessInfo(null);
    try {
      const result = await exportSheet8KWebP({
        images,
        transforms,
        bgColor,
        charName,
        textPos,
        textOpacity,
        eyeY,
        chinY,
        lang,
      });
      setExportSuccessInfo(`${result.fileName} (${result.sizeMb} MB)`);
      window.setTimeout(() => setExportSuccessInfo(null), 6000);
    } catch (err) {
      setExportErrorInfo(
        err instanceof Error ? err.message : "Erro ao gerar folha 8K no navegador."
      );
    } finally {
      setIsExporting(false);
    }
  }, [images, transforms, bgColor, charName, textPos, textOpacity, eyeY, chinY, lang]);

  const handleExportButtonClick = async () => {
    const savedLead = readSavedLead();
    if (!savedLead) {
      setLeadModalOpen(true);
      return;
    }

    // Ja cadastrado neste navegador: registra novo download em background e libera imediato
    void dispatchLeadCapture({
      name: savedLead.name,
      email: savedLead.email,
      whatsapp: savedLead.whatsapp,
      asset_label: charName,
      lang,
      slots_loaded: loadedCount,
    });
    await runActual8kExport();
  };

  return (
    <div className="min-h-screen bg-[#07080c] text-slate-100">
      {/* Header fixo da ferramenta */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#07080c]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1640px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3.5">
            <a
              href="/"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5 transition hover:border-[#b9fc01]/40"
              title="Voltar para CriativoOS"
            >
              <img src="/logo-criativoos-dark.svg" alt="CriativoOS" className="h-5 w-auto" />
            </a>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                  {copy.mainTitle}{" "}
                  <span className="text-[#b9fc01]">{copy.mainTitleAccent}</span>
                </h1>
                <span className="hidden rounded-full border border-[#b9fc01]/25 bg-[#b9fc01]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#b9fc01] md:inline-flex">
                  {loadedCount}/7
                </span>
              </div>
              <p className="hidden text-xs text-slate-400 sm:block">{copy.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Seletor de idioma */}
            <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#111420] px-2.5 py-1.5">
              <Globe className="h-3.5 w-3.5 text-slate-400" />
              <select
                id="langSelect"
                aria-label="Idioma da interface"
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as SheetLang)}
                className="bg-transparent font-mono text-xs font-semibold text-slate-200 outline-none cursor-pointer"
              >
                <option value="pt" className="bg-[#111420] text-white">
                  PT-BR
                </option>
                <option value="en" className="bg-[#111420] text-white">
                  English
                </option>
                <option value="es" className="bg-[#111420] text-white">
                  Espanol
                </option>
              </select>
            </div>

            {/* Botao Calibre 8K */}
            <button
              type="button"
              id="btnToggleGuides"
              onClick={() => setShowGuides((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                showGuides
                  ? "border-[#39ff14]/60 bg-[#39ff14]/15 text-[#39ff14] shadow-[0_0_20px_rgba(57,255,20,0.2)]"
                  : "border-white/15 bg-[#131622] text-slate-200 hover:border-white/30"
              }`}
            >
              <Ruler className="h-3.5 w-3.5" />
              <span>{showGuides ? copy.btnGuidesOn : copy.btnGuidesOff}</span>
            </button>

            {/* Botao Exportar 8K WebP */}
            <button
              type="button"
              id="btnExport"
              disabled={isExporting}
              onClick={handleExportButtonClick}
              className="specular-btn specular-btn-volt inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-[#07080c] transition disabled:opacity-60"
            >
              {isExporting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{copy.btnExporting}</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>{copy.btnExport}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Banners discretos de status da exportacao */}
      {(exportSuccessInfo || exportErrorInfo) && (
        <div className="mx-auto max-w-[1640px] px-4 pt-3 sm:px-6">
          {exportSuccessInfo && (
            <div className="rounded-xl border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-4 py-2.5 text-xs font-semibold text-[#b9fc01]">
              Folha 8K exportada com sucesso: {exportSuccessInfo}
            </div>
          )}
          {exportErrorInfo && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-300">
              {exportErrorInfo}
            </div>
          )}
        </div>
      )}

      {/* Workspace principal: Sidebar + Canvas 8K Preview */}
      <main className="mx-auto grid max-w-[1640px] grid-cols-1 gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[420px_minmax(0,1fr)]">
        {/* Sidebar de Configuracao, Calibre e 7 Tomadas */}
        <aside className="space-y-4 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto lg:pr-1">
          {/* Card: Configuracao Master 8K */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#0d0f17] p-4 shadow-xl">
            <div className="mb-3 flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#b9fc01]" />
              <h2 className="font-display text-sm font-bold text-white">{copy.cfgTitle}</h2>
            </div>

            <div className="space-y-3">
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-slate-400">
                  {copy.cfgLabelName}
                </span>
                <input
                  id="charName"
                  type="text"
                  value={charName}
                  onChange={(e) => setCharName(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#131622] px-3 py-2 text-xs font-medium text-white outline-none transition focus:border-[#b9fc01]"
                />
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-slate-400">
                    {copy.cfgLabelPos}
                  </span>
                  <select
                    id="textPos"
                    value={textPos}
                    onChange={(e) => setTextPos(e.target.value as LabelPosition)}
                    className="w-full rounded-xl border border-white/10 bg-[#131622] px-2.5 py-2 text-xs text-white outline-none transition focus:border-[#b9fc01]"
                  >
                    <option value="top-left">{copy.cfgPosOptions["top-left"]}</option>
                    <option value="top-center">{copy.cfgPosOptions["top-center"]}</option>
                    <option value="top-right">{copy.cfgPosOptions["top-right"]}</option>
                    <option value="bottom-center">{copy.cfgPosOptions["bottom-center"]}</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-slate-400">
                    {copy.cfgLabelBg}
                  </span>
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#131622] px-2.5 py-1.5">
                    <input
                      id="bgColor"
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <span className="font-mono text-xs text-slate-300 uppercase">
                      {bgColor}
                    </span>
                    {bgColor.toUpperCase() !== DEFAULT_BG_COLOR && (
                      <button
                        type="button"
                        onClick={() => setBgColor(DEFAULT_BG_COLOR)}
                        className="ml-auto rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300 hover:text-white"
                        title="Restaurar cinza neutro #C5C5C5"
                      >
                        #C5C5C5
                      </button>
                    )}
                  </div>
                </label>
              </div>

              <label className="block">
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-slate-400">{copy.cfgLabelOpacity}</span>
                  <span className="font-mono text-[#b9fc01]">{textOpacity.toFixed(2)}</span>
                </div>
                <input
                  id="textOpacity"
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={textOpacity}
                  onChange={(e) => setTextOpacity(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-[#b9fc01]"
                />
              </label>
            </div>
          </section>

          {/* Painel Condicional: Calibre Biometrico 8K */}
          {showGuides && (
            <section className="rounded-2xl border border-[#39ff14]/35 bg-[#0b1312] p-4 shadow-[0_0_30px_rgba(57,255,20,0.08)]">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-[#39ff14]" />
                  <h2 className="font-display text-sm font-bold text-white">
                    {copy.guidesTitle}
                  </h2>
                </div>
                <span className="rounded-full border border-[#39ff14]/40 bg-[#39ff14]/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#39ff14]">
                  {guideGap}px
                </span>
              </div>
              <p className="mb-3 text-[11px] leading-relaxed text-slate-300">
                {copy.guidesDesc}{" "}
                <strong className="text-[#39ff14]">
                  {copy.guidesGapPrefix}: {guideGap}px
                </strong>
              </p>

              <div className="space-y-3">
                <label className="block">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{copy.guidesMoveLabel}</span>
                    <span className="font-mono text-slate-300">{guideCenter}px</span>
                  </div>
                  <input
                    id="sliderGuideMove"
                    type="range"
                    min={500}
                    max={3800}
                    step={10}
                    value={guideCenter}
                    onChange={(e) => handleMoveFullCaliper(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-[#b9fc01]"
                  />
                </label>

                <label className="block">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#39ff14]">{copy.guidesEyeLabel}</span>
                    <span className="font-mono text-[#39ff14]">{eyeY}px</span>
                  </div>
                  <input
                    id="sliderGuideEye"
                    type="range"
                    min={200}
                    max={3600}
                    step={10}
                    value={eyeY}
                    onChange={(e) => setEyeY(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-[#39ff14]"
                  />
                </label>

                <label className="block">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#00f0ff]">{copy.guidesChinLabel}</span>
                    <span className="font-mono text-[#00f0ff]">{chinY}px</span>
                  </div>
                  <input
                    id="sliderGuideChin"
                    type="range"
                    min={400}
                    max={4200}
                    step={10}
                    value={chinY}
                    onChange={(e) => setChinY(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-[#00f0ff]"
                  />
                </label>
              </div>
            </section>
          )}

          {/* Lista dos 7 Cards de Producao */}
          <section className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-display text-sm font-bold text-white">{copy.slotsTitle}</h2>
              <span className="font-mono text-xs text-slate-400">
                {loadedCount}/7 {copy.statusLoaded}
              </span>
            </div>

            {SLOT_CONFIGS.map((slot) => {
              const loaded = images[slot.index];
              const tf = transforms[slot.index];
              const isPromptOpen = Boolean(openPrompts[slot.index]);
              const isActive = activeSlotIndex === slot.index;
              const isCopied = copiedPromptIdx === slot.index;

              return (
                <article
                  key={slot.index}
                  onMouseEnter={() => setActiveSlotIndex(slot.index)}
                  className={`rounded-2xl border p-3.5 transition ${
                    loaded
                      ? isActive
                        ? "border-[#b9fc01]/60 bg-[#121725]"
                        : "border-emerald-500/35 bg-[#0f141e]"
                      : isActive
                        ? "border-[#b9fc01]/40 bg-[#10131e]"
                        : "border-white/[0.08] bg-[#0d0f17]"
                  }`}
                >
                  <div className="mb-2.5 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-bold text-white">{slot.titles[lang]}</h3>
                      <p className="font-mono text-[10px] text-slate-500">
                        {slot.ratioLabel} · {slot.rect8K.w}x{slot.rect8K.h}px
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                        loaded
                          ? "border border-emerald-400/30 bg-emerald-400/15 text-emerald-300"
                          : "border border-white/10 bg-white/[0.04] text-slate-400"
                      }`}
                    >
                      {loaded ? `${copy.statusLoaded} ✓` : copy.statusEmpty}
                    </span>
                  </div>

                  {/* Upload + Remover */}
                  <div className="flex items-center gap-2">
                    <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-[#131622] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#b9fc01]/60 hover:text-[#b9fc01]">
                      <Upload className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {loaded ? loaded.fileName : slot.fileHints[lang]}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleUploadSlot(slot.index, e.target.files?.[0])}
                      />
                    </label>
                    {loaded && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(slot.index)}
                        title={copy.btnRemovePhoto}
                        aria-label={copy.btnRemovePhoto}
                        className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 transition hover:bg-rose-500/20"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Botao Gaveta de Prompt */}
                  <button
                    type="button"
                    onClick={() => togglePrompt(slot.index)}
                    className="mt-2 flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:border-[#b9fc01]/35 hover:text-white"
                  >
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3 text-[#b9fc01]" />
                      {copy.btnPrompt}
                    </span>
                    {isPromptOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {isPromptOpen && (
                    <div className="mt-2 rounded-xl border border-white/10 bg-[#07080c] p-2.5">
                      <p className="font-mono text-[11px] leading-relaxed text-slate-300 select-all">
                        {slot.prompt}
                      </p>
                      <div className="mt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => void copyPrompt(slot.index, slot.prompt)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                            isCopied
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-[#b9fc01] text-[#07080c] hover:brightness-105"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3" />
                              {copy.btnCopied}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              {copy.btnCopy}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Controles de Enquadramento quando a imagem esta carregada */}
                  {loaded && (
                    <div className="mt-3 space-y-2.5 border-t border-white/[0.08] pt-3">
                      <label className="block">
                        <div className="mb-0.5 flex justify-between text-[11px]">
                          <span className="text-slate-400">{copy.zoomLabel}</span>
                          <span className="font-mono text-[#b9fc01]">
                            {tf.zoom.toFixed(2)}x
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0.5}
                          max={slot.maxZoom}
                          step={0.05}
                          value={tf.zoom}
                          onChange={(e) =>
                            updateTransform(slot.index, { zoom: Number(e.target.value) })
                          }
                          className="h-1.5 w-full cursor-pointer accent-[#b9fc01]"
                        />
                      </label>

                      <div className="grid grid-cols-2 gap-2.5">
                        <label className="block">
                          <div className="mb-0.5 flex justify-between text-[11px]">
                            <span className="text-slate-400">{copy.panXLabel}</span>
                            <span className="font-mono text-slate-300">{tf.panX}px</span>
                          </div>
                          <input
                            type="range"
                            min={-1500}
                            max={1500}
                            step={5}
                            value={tf.panX}
                            onChange={(e) =>
                              updateTransform(slot.index, { panX: Number(e.target.value) })
                            }
                            className="h-1.5 w-full cursor-pointer accent-[#b9fc01]"
                          />
                        </label>

                        <label className="block">
                          <div className="mb-0.5 flex justify-between text-[11px]">
                            <span className="text-slate-400">{copy.panYLabel}</span>
                            <span className="font-mono text-slate-300">{tf.panY}px</span>
                          </div>
                          <input
                            type="range"
                            min={-1500}
                            max={1500}
                            step={5}
                            value={tf.panY}
                            onChange={(e) =>
                              updateTransform(slot.index, { panY: Number(e.target.value) })
                            }
                            className="h-1.5 w-full cursor-pointer accent-[#b9fc01]"
                          />
                        </label>
                      </div>

                      {/* Botoes Preset do Slot */}
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {slot.presets.map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() =>
                              applyPreset(
                                slot.index,
                                preset.zoom,
                                preset.panX,
                                preset.panY
                              )
                            }
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-200 transition hover:border-[#b9fc01]/50 hover:text-[#b9fc01]"
                          >
                            {preset.labels[lang]}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        </aside>

        {/* Area Principal do Canvas 16:9 */}
        <section className="flex flex-col gap-3">
          <div className="relative flex flex-1 flex-col items-center justify-center rounded-3xl border border-white/[0.08] bg-[#0b0d14] p-3 shadow-2xl sm:p-5">
            <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#131622] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <canvas
                ref={canvasRef}
                onPointerDown={handleCanvasPointerDown}
                onPointerMove={handleCanvasPointerMove}
                onPointerUp={handleCanvasPointerUp}
                onPointerCancel={handleCanvasPointerUp}
                onWheel={handleCanvasWheel}
                className="aspect-video w-full cursor-grab active:cursor-grabbing touch-none"
              />
            </div>

            {/* Barra de instrucoes flutuante inferior */}
            <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#111420]/90 px-4 py-2.5 backdrop-blur-md">
              <p className="text-xs text-slate-300">{copy.canvasHint}</p>
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[#b9fc01]">
                  7680 x 4320 px
                </span>
                <span className="rounded-md bg-white/[0.05] px-2 py-0.5">
                  WebP Q98
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Slot opcional de AdSense entre Compositor e Comparador */}
      <AdSenseSlot slot={import.meta.env.VITE_ADSENSE_SLOT_TOP} />

      {/* Comparador Side-by-Side 8K */}
      <Comparator8kSection lang={lang} />

      {/* Slot opcional de AdSense antes do Manual */}
      <AdSenseSlot slot={import.meta.env.VITE_ADSENSE_SLOT_BOTTOM} />

      {/* Manual Tecnico 8K */}
      <TechnicalManualSection lang={lang} />

      {/* Modal de Captura de Lead antes da 1a exportacao */}
      <LeadCaptureDownloadModal
        open={leadModalOpen}
        assetLabel={charName}
        lang={lang}
        slotsLoaded={loadedCount}
        onClose={() => setLeadModalOpen(false)}
        onUnlockedAndExport={runActual8kExport}
      />

      <Footer />
    </div>
  );
};
