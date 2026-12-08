import React, { useCallback, useEffect, useRef, useState } from "react";
import { Eye, RotateCcw, Search, Upload } from "lucide-react";
import { autoDetectEyeRegion } from "./sheetCanvasEngine";
import { UI_COPY, type SheetLang } from "./characterSheetData";

interface CompImageData {
  img: HTMLImageElement;
  objectUrl: string;
  width: number;
  height: number;
  sizeMb: string;
}

interface Comparator8kSectionProps {
  lang: SheetLang;
}

export const Comparator8kSection: React.FC<Comparator8kSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang];
  const [compZoom, setCompZoom] = useState<number>(4.0);
  const [centerA, setCenterA] = useState<{ x: number; y: number }>({ x: 0.22, y: 0.30 });
  const [centerB, setCenterB] = useState<{ x: number; y: number }>({ x: 0.22, y: 0.30 });
  const [imgA, setImgA] = useState<CompImageData | null>(null);
  const [imgB, setImgB] = useState<CompImageData | null>(null);

  const canvasARef = useRef<HTMLCanvasElement | null>(null);
  const canvasBRef = useRef<HTMLCanvasElement | null>(null);

  const dragStateRef = useRef<{
    side: "A" | "B" | null;
    startX: number;
    startY: number;
    origCenter: { x: number; y: number };
  }>({
    side: null,
    startX: 0,
    startY: 0,
    origCenter: { x: 0.22, y: 0.30 },
  });

  useEffect(() => {
    return () => {
      if (imgA?.objectUrl) URL.revokeObjectURL(imgA.objectUrl);
    };
  }, [imgA]);

  useEffect(() => {
    return () => {
      if (imgB?.objectUrl) URL.revokeObjectURL(imgB.objectUrl);
    };
  }, [imgB]);

  const drawCompViewport = useCallback(
    (
      canvas: HTMLCanvasElement | null,
      data: CompImageData | null,
      center: { x: number; y: number },
      zoom: number,
      emptyText: string
    ) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(280, Math.round(rect.width || 460));
      const cssH = Math.max(340, Math.round(rect.height || 460));
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#090b11";
      ctx.fillRect(0, 0, cssW, cssH);

      if (!data) {
        ctx.strokeStyle = "rgba(255,255,255,0.08)";
        ctx.setLineDash([6, 6]);
        ctx.strokeRect(12, 12, cssW - 24, cssH - 24);
        ctx.setLineDash([]);
        ctx.fillStyle = "rgba(148, 163, 184, 0.72)";
        ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(emptyText, cssW / 2, cssH / 2);
        ctx.restore();
        return;
      }

      ctx.imageSmoothingEnabled = zoom < 2.2;
      ctx.imageSmoothingQuality = "high";

      // Base fit (1.0x cabe inteiro na area disponivel)
      const baseScale = Math.min(cssW / data.width, cssH / data.height);
      const drawW = data.width * baseScale * zoom;
      const drawH = data.height * baseScale * zoom;
      const drawX = cssW / 2 - center.x * drawW;
      const drawY = cssH / 2 - center.y * drawH;

      ctx.drawImage(data.img, drawX, drawY, drawW, drawH);

      // Mira discreta no centro de inspecao
      ctx.strokeStyle = "rgba(185, 252, 1, 0.42)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cssW / 2 - 12, cssH / 2);
      ctx.lineTo(cssW / 2 + 12, cssH / 2);
      ctx.moveTo(cssW / 2, cssH / 2 - 12);
      ctx.lineTo(cssW / 2, cssH / 2 + 12);
      ctx.stroke();

      ctx.restore();
    },
    []
  );

  const renderBoth = useCallback(() => {
    drawCompViewport(canvasARef.current, imgA, centerA, compZoom, copy.compNotLoaded);
    drawCompViewport(canvasBRef.current, imgB, centerB, compZoom, copy.compNotLoaded);
  }, [drawCompViewport, imgA, imgB, centerA, centerB, compZoom, copy.compNotLoaded]);

  useEffect(() => {
    renderBoth();
  }, [renderBoth]);

  useEffect(() => {
    const onResize = () => renderBoth();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [renderBoth]);

  const handleUpload = (side: "A" | "B", file: File | undefined) => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const payload: CompImageData = {
        img: image,
        objectUrl,
        width: image.naturalWidth,
        height: image.naturalHeight,
        sizeMb: (file.size / (1024 * 1024)).toFixed(2),
      };
      if (side === "A") {
        setImgA(payload);
      } else {
        setImgB(payload);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
    };
    image.src = objectUrl;
  };

  const applyTargetPreset = (normX: number, normY: number, targetZoom = 4.5) => {
    setCenterA({ x: normX, y: normY });
    setCenterB({ x: normX, y: normY });
    setCompZoom(targetZoom);
  };

  const handleAutoDetectEyes = () => {
    const sample = imgA || imgB;
    if (!sample) {
      applyTargetPreset(0.22, 0.30, 4.5);
      return;
    }
    const detectedA = imgA ? autoDetectEyeRegion(imgA.img) : null;
    const detectedB = imgB ? autoDetectEyeRegion(imgB.img) : null;
    if (detectedA) setCenterA({ x: detectedA.normX, y: detectedA.normY });
    else if (detectedB) setCenterA({ x: detectedB.normX, y: detectedB.normY });
    if (detectedB) setCenterB({ x: detectedB.normX, y: detectedB.normY });
    else if (detectedA) setCenterB({ x: detectedA.normX, y: detectedA.normY });
    setCompZoom(4.5);
  };

  const handlePointerDown = (side: "A" | "B", e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      side,
      startX: e.clientX,
      startY: e.clientY,
      origCenter: side === "A" ? { ...centerA } : { ...centerB },
    };
  };

  const handlePointerMove = (side: "A" | "B", e: React.PointerEvent<HTMLCanvasElement>) => {
    if (dragStateRef.current.side !== side) return;
    const canvas = side === "A" ? canvasARef.current : canvasBRef.current;
    const data = side === "A" ? imgA : imgB;
    if (!canvas || !data) return;

    const rect = canvas.getBoundingClientRect();
    const baseScale = Math.min(rect.width / data.width, rect.height / data.height);
    const drawW = Math.max(1, data.width * baseScale * compZoom);
    const drawH = Math.max(1, data.height * baseScale * compZoom);

    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;

    const nextX = Math.min(1, Math.max(0, dragStateRef.current.origCenter.x - dx / drawW));
    const nextY = Math.min(1, Math.max(0, dragStateRef.current.origCenter.y - dy / drawH));

    if (side === "A") {
      setCenterA({ x: nextX, y: nextY });
    } else {
      setCenterB({ x: nextX, y: nextY });
    }
  };

  const handlePointerUp = () => {
    dragStateRef.current.side = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.4 : -0.4;
    setCompZoom((prev) => Number(Math.min(12.0, Math.max(1.0, prev + delta)).toFixed(1)));
  };

  return (
    <section className="border-t border-b border-white/[0.08] bg-[#0a0c13] py-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b9fc01]/25 bg-[#b9fc01]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#b9fc01]">
              <Search className="h-3.5 w-3.5" />
              Auditoria 8K A/B
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {copy.compTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{copy.compSubtitle}</p>
          </div>
        </div>

        {/* Barra de ferramentas sincronizada */}
        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#111420]/90 p-3.5 shadow-xl">
          <button
            type="button"
            onClick={handleAutoDetectEyes}
            className="inline-flex items-center gap-2 rounded-xl bg-[#b9fc01] px-3.5 py-2 text-xs font-bold text-[#07080c] transition hover:brightness-105"
          >
            <Eye className="h-3.5 w-3.5" />
            {copy.compAutoEye}
          </button>

          <button
            type="button"
            onClick={() => applyTargetPreset(0.5, 0.5, 1.0)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/[0.08]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {copy.compResetView}
          </button>

          <div className="flex flex-1 flex-wrap items-center gap-3 px-2 min-w-[230px]">
            <label
              htmlFor="sliderCompZoom"
              className="whitespace-nowrap font-mono text-xs font-semibold text-slate-300"
            >
              {copy.compZoomLabel}{" "}
              <span className="text-[#b9fc01]">{compZoom.toFixed(2)}x</span>
            </label>
            <input
              id="sliderCompZoom"
              type="range"
              min={1.0}
              max={12.0}
              step={0.2}
              value={compZoom}
              onChange={(e) => setCompZoom(Number(e.target.value))}
              className="h-1.5 flex-1 cursor-pointer accent-[#b9fc01]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => applyTargetPreset(0.19, 0.30, 4.5)}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-200 transition hover:border-[#b9fc01]/50 hover:text-[#b9fc01]"
            >
              {copy.compPresetLeftEye}
            </button>
            <button
              type="button"
              onClick={() => applyTargetPreset(0.26, 0.30, 4.5)}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-200 transition hover:border-[#b9fc01]/50 hover:text-[#b9fc01]"
            >
              {copy.compPresetRightEye}
            </button>
            <button
              type="button"
              onClick={() => applyTargetPreset(0.22, 0.58, 4.5)}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-200 transition hover:border-[#b9fc01]/50 hover:text-[#b9fc01]"
            >
              {copy.compPresetLips}
            </button>
          </div>
        </div>

        {/* Grid A vs B */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Painel A */}
          <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111420] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#161a29] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#b9fc01]" />
                <span className="font-mono text-xs font-bold text-white">
                  {copy.compHeaderA}
                </span>
              </div>
              <span className="rounded-full border border-white/10 bg-black/30 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                {imgA ? `A: ${imgA.width}x${imgA.height} (${imgA.sizeMb} MB)` : copy.compNotLoaded}
              </span>
            </div>
            <div className="border-b border-white/[0.06] px-4 py-2.5">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#b9fc01]/50 hover:bg-[#b9fc01]/5">
                <Upload className="h-3.5 w-3.5 text-[#b9fc01]" />
                <span>{copy.compUploadA}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleUpload("A", e.target.files?.[0])}
                />
              </label>
            </div>
            <div className="relative h-[440px] w-full bg-[#090b11]">
              <canvas
                ref={canvasARef}
                onPointerDown={(e) => handlePointerDown("A", e)}
                onPointerMove={(e) => handlePointerMove("A", e)}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onWheel={handleWheel}
                className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
              />
            </div>
          </div>

          {/* Painel B */}
          <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111420] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#161a29] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                <span className="font-mono text-xs font-bold text-white">
                  {copy.compHeaderB}
                </span>
              </div>
              <span className="rounded-full border border-white/10 bg-black/30 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                {imgB ? `B: ${imgB.width}x${imgB.height} (${imgB.sizeMb} MB)` : copy.compNotLoaded}
              </span>
            </div>
            <div className="border-b border-white/[0.06] px-4 py-2.5">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:bg-sky-400/5">
                <Upload className="h-3.5 w-3.5 text-sky-400" />
                <span>{copy.compUploadB}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleUpload("B", e.target.files?.[0])}
                />
              </label>
            </div>
            <div className="relative h-[440px] w-full bg-[#090b11]">
              <canvas
                ref={canvasBRef}
                onPointerDown={(e) => handlePointerDown("B", e)}
                onPointerMove={(e) => handlePointerMove("B", e)}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onWheel={handleWheel}
                className="h-full w-full cursor-grab active:cursor-grabbing touch-none"
              />
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">{copy.compHint}</p>
      </div>
    </section>
  );
};
