import {
  SHEET_HEIGHT,
  SHEET_WIDTH,
  SLOT_CONFIGS,
  type LabelPosition,
  type LoadedSlotImage,
  type SheetLang,
  type SlotTransform,
} from "./characterSheetData";

export interface SheetRenderParams {
  images: Array<LoadedSlotImage | null>;
  transforms: SlotTransform[];
  bgColor: string;
  charName: string;
  textPos: LabelPosition;
  textOpacity: number;
  showGuides: boolean;
  eyeY: number;
  chinY: number;
  activeSlotIndex: number | null;
  lang: SheetLang;
  isExport: boolean;
}

function getContrastInk(hexColor: string): { ink: string; subtleBg: string; border: string } {
  const clean = hexColor.replace("#", "");
  if (clean.length !== 6) {
    return {
      ink: "#111827",
      subtleBg: "rgba(15, 23, 42, 0.08)",
      border: "rgba(15, 23, 42, 0.28)",
    };
  }
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  if (luminance > 0.52) {
    return {
      ink: "#0f172a",
      subtleBg: "rgba(15, 23, 42, 0.06)",
      border: "rgba(15, 23, 42, 0.26)",
    };
  }
  return {
    ink: "#f8fafc",
    subtleBg: "rgba(255, 255, 255, 0.06)",
    border: "rgba(255, 255, 255, 0.24)",
  };
}

export function renderMasterSheet(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  params: SheetRenderParams
): void {
  const scale = canvasWidth / SHEET_WIDTH;
  const contrast = getContrastInk(params.bgColor);

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Fundo base
  ctx.fillStyle = params.bgColor || "#C5C5C5";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Renderizar os 7 slots da matriz matematica 7680x4320
  for (const slot of SLOT_CONFIGS) {
    const rx = slot.rect8K.x * scale;
    const ry = slot.rect8K.y * scale;
    const rw = slot.rect8K.w * scale;
    const rh = slot.rect8K.h * scale;
    const loaded = params.images[slot.index];
    const tf = params.transforms[slot.index] || {
      zoom: slot.defaultZoom,
      panX: 0,
      panY: 0,
    };

    if (loaded && loaded.img) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();

      const baseScale = Math.max(rw / loaded.img.naturalWidth, rh / loaded.img.naturalHeight);
      const drawW = loaded.img.naturalWidth * baseScale * tf.zoom;
      const drawH = loaded.img.naturalHeight * baseScale * tf.zoom;
      const drawX = rx + (rw - drawW) / 2 + tf.panX * scale;
      const drawY = ry + (rh - drawH) / 2 + tf.panY * scale;

      ctx.drawImage(loaded.img, drawX, drawY, drawW, drawH);
      ctx.restore();

      if (!params.isExport) {
        const isActive = params.activeSlotIndex === slot.index;
        ctx.save();
        ctx.strokeStyle = isActive ? "#b9fc01" : "rgba(255, 255, 255, 0.22)";
        ctx.lineWidth = isActive ? Math.max(2, 18 * scale) : Math.max(1, 4 * scale);
        ctx.strokeRect(rx, ry, rw, rh);
        ctx.restore();
      }
    } else if (!params.isExport) {
      ctx.save();
      ctx.fillStyle = contrast.subtleBg;
      ctx.fillRect(rx, ry, rw, rh);

      ctx.strokeStyle =
        params.activeSlotIndex === slot.index ? "#b9fc01" : contrast.border;
      ctx.lineWidth = Math.max(1, 6 * scale);
      ctx.setLineDash([Math.max(4, 34 * scale), Math.max(3, 24 * scale)]);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.setLineDash([]);

      const fontSizeTitle = Math.max(10, Math.round(74 * scale));
      const fontSizeSub = Math.max(9, Math.round(52 * scale));
      ctx.fillStyle = contrast.ink;
      ctx.globalAlpha = 0.72;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${fontSizeTitle}px "Space Grotesk", "Plus Jakarta Sans", sans-serif`;
      const cx = rx + rw / 2;
      const cy = ry + rh / 2;
      ctx.fillText(`#${slot.index + 1}`, cx, cy - fontSizeTitle * 0.9);
      ctx.font = `600 ${fontSizeSub}px "Plus Jakarta Sans", sans-serif`;
      const shortTitle = slot.titles[params.lang].replace(/^\d+\.\s*/, "");
      ctx.fillText(shortTitle, cx, cy + fontSizeSub * 0.2, rw * 0.88);
      ctx.globalAlpha = 0.52;
      ctx.font = `500 ${Math.max(8, Math.round(44 * scale))}px "JetBrains Mono", monospace`;
      ctx.fillText(
        `${slot.ratioLabel} · ${slot.rect8K.w}x${slot.rect8K.h}`,
        cx,
        cy + fontSizeSub * 1.45,
        rw * 0.88
      );
      ctx.restore();
    }
  }

  // Rotulo / marca d'agua da folha
  const labelText = params.charName.trim();
  if (labelText) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, Math.max(0.05, params.textOpacity));
    ctx.fillStyle = contrast.ink;
    const fontSize = Math.max(10, Math.round(76 * scale));
    ctx.font = `700 ${fontSize}px "Space Grotesk", "Plus Jakarta Sans", sans-serif`;
    const padX = 72 * scale;
    const padTop = 78 * scale;
    const padBottom = canvasHeight - 66 * scale;

    if (params.textPos === "top-left") {
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(labelText, padX, padTop);
    } else if (params.textPos === "top-right") {
      ctx.textAlign = "right";
      ctx.textBaseline = "top";
      ctx.fillText(labelText, canvasWidth - padX, padTop);
    } else if (params.textPos === "bottom-center") {
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(labelText, canvasWidth / 2, padBottom);
    } else {
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(labelText, canvasWidth / 2, padTop);
    }
    ctx.restore();
  }

  // Calibre Biometrico 8K (somente no preview)
  if (!params.isExport && params.showGuides) {
    const eyeLineY = params.eyeY * scale;
    const chinLineY = params.chinY * scale;
    const dashLen = Math.max(6, 42 * scale);
    const gapLen = Math.max(4, 24 * scale);

    ctx.save();
    ctx.lineWidth = Math.max(1.5, 10 * scale);
    ctx.setLineDash([dashLen, gapLen]);

    // Linha dos Olhos (Verde Neon)
    ctx.strokeStyle = "#39ff14";
    ctx.beginPath();
    ctx.moveTo(0, eyeLineY);
    ctx.lineTo(canvasWidth, eyeLineY);
    ctx.stroke();

    // Linha do Queixo (Ciano Neon)
    ctx.strokeStyle = "#00f0ff";
    ctx.beginPath();
    ctx.moveTo(0, chinLineY);
    ctx.lineTo(canvasWidth, chinLineY);
    ctx.stroke();

    ctx.setLineDash([]);

    // Faixa sutil entre olhos e queixo
    const topBand = Math.min(eyeLineY, chinLineY);
    const bandHeight = Math.abs(chinLineY - eyeLineY);
    ctx.fillStyle = "rgba(57, 255, 20, 0.06)";
    ctx.fillRect(0, topBand, canvasWidth, bandHeight);

    // Badges de medida na lateral esquerda do calibre
    const tagFont = Math.max(9, Math.round(52 * scale));
    ctx.font = `700 ${tagFont}px "JetBrains Mono", monospace`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    const eyeTag = `OLHOS · ${Math.round(params.eyeY)}px`;
    const chinTag = `QUEIXO · ${Math.round(params.chinY)}px`;
    const padTagX = 14 * scale + 10;

    ctx.fillStyle = "rgba(7, 8, 12, 0.84)";
    ctx.fillRect(8, eyeLineY - tagFont * 0.9, ctx.measureText(eyeTag).width + 16, tagFont * 1.5);
    ctx.fillStyle = "#39ff14";
    ctx.fillText(eyeTag, padTagX, eyeLineY - tagFont * 0.15);

    ctx.fillStyle = "rgba(7, 8, 12, 0.84)";
    ctx.fillRect(8, chinLineY - tagFont * 0.9, ctx.measureText(chinTag).width + 16, tagFont * 1.5);
    ctx.fillStyle = "#00f0ff";
    ctx.fillText(chinTag, padTagX, chinLineY - tagFont * 0.15);

    ctx.restore();
  }

  ctx.restore();
}

export function hitTestSlot(normX: number, normY: number): number | null {
  const x8k = normX * SHEET_WIDTH;
  const y8k = normY * SHEET_HEIGHT;
  for (const slot of SLOT_CONFIGS) {
    const { x, y, w, h } = slot.rect8K;
    if (x8k >= x && x8k <= x + w && y8k >= y && y8k <= y + h) {
      return slot.index;
    }
  }
  return null;
}

function sanitizeExportBaseName(charName: string): string {
  const cleaned = charName
    .trim()
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, " ")
    .slice(0, 80);
  return cleaned || "CRIATIVOOS_8K_MASTER_SHEET";
}

export async function exportSheet8KWebP(
  params: Omit<SheetRenderParams, "showGuides" | "activeSlotIndex" | "isExport">
): Promise<{ fileName: string; sizeMb: string; mimeType: string }> {
  const offscreen = document.createElement("canvas");
  offscreen.width = SHEET_WIDTH;
  offscreen.height = SHEET_HEIGHT;
  const ctx = offscreen.getContext("2d");
  if (!ctx) {
    throw new Error("Nao foi possivel inicializar o contexto Canvas 8K no navegador.");
  }

  renderMasterSheet(ctx, SHEET_WIDTH, SHEET_HEIGHT, {
    ...params,
    showGuides: false,
    activeSlotIndex: null,
    isExport: true,
  });

  const blob = await new Promise<Blob>((resolve, reject) => {
    offscreen.toBlob(
      (webpBlob) => {
        if (webpBlob) {
          resolve(webpBlob);
          return;
        }
        offscreen.toBlob(
          (pngBlob) => {
            if (pngBlob) resolve(pngBlob);
            else reject(new Error("Falha ao codificar imagem 8K."));
          },
          "image/png"
        );
      },
      "image/webp",
      0.98
    );
  });

  const sizeMb = (blob.size / (1024 * 1024)).toFixed(2);
  const ext = blob.type === "image/png" ? "png" : "webp";
  const baseName = sanitizeExportBaseName(params.charName);
  const fileName = `${baseName}_8K_Q98_${sizeMb}MB.${ext}`;

  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);

  return { fileName, sizeMb, mimeType: blob.type };
}

/**
 * Estima a posicao dos olhos no busto frontal (quadrante esquerdo da folha 8K)
 * medindo densidade de contraste horizontal na janela anatomica esperada.
 */
export function autoDetectEyeRegion(img: HTMLImageElement): {
  normX: number;
  normY: number;
} {
  try {
    const sampleW = 640;
    const sampleH = 360;
    const canvas = document.createElement("canvas");
    canvas.width = sampleW;
    canvas.height = sampleH;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return { normX: 0.22, normY: 0.30 };

    ctx.drawImage(img, 0, 0, sampleW, sampleH);
    const data = ctx.getImageData(0, 0, sampleW, sampleH).data;

    const minX = Math.floor(sampleW * 0.08);
    const maxX = Math.floor(sampleW * 0.39);
    const minY = Math.floor(sampleH * 0.16);
    const maxY = Math.floor(sampleH * 0.46);

    const rowScores = new Float64Array(maxY - minY + 1);
    for (let y = minY; y <= maxY; y++) {
      let rowEnergy = 0;
      for (let x = minX + 1; x < maxX; x++) {
        const idx = (y * sampleW + x) * 4;
        const prevIdx = (y * sampleW + (x - 1)) * 4;
        const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
        const prevLum =
          0.299 * data[prevIdx] + 0.587 * data[prevIdx + 1] + 0.114 * data[prevIdx + 2];
        rowEnergy += Math.abs(lum - prevLum);
      }
      rowScores[y - minY] = rowEnergy;
    }

    let bestY = Math.floor(sampleH * 0.30);
    let bestScore = -1;
    for (let i = 2; i < rowScores.length - 2; i++) {
      const smoothed =
        rowScores[i - 2] +
        rowScores[i - 1] * 2 +
        rowScores[i] * 3 +
        rowScores[i + 1] * 2 +
        rowScores[i + 2];
      if (smoothed > bestScore) {
        bestScore = smoothed;
        bestY = minY + i;
      }
    }

    // Estima centro horizontal da massa de detalhe nessa faixa vertical
    let weightedX = 0;
    let totalW = 0;
    for (let y = Math.max(minY, bestY - 6); y <= Math.min(maxY, bestY + 6); y++) {
      for (let x = minX + 1; x < maxX; x++) {
        const idx = (y * sampleW + x) * 4;
        const prevIdx = (y * sampleW + (x - 1)) * 4;
        const diff =
          Math.abs(data[idx] - data[prevIdx]) +
          Math.abs(data[idx + 1] - data[prevIdx + 1]) +
          Math.abs(data[idx + 2] - data[prevIdx + 2]);
        if (diff > 18) {
          weightedX += x * diff;
          totalW += diff;
        }
      }
    }

    const bestX = totalW > 0 ? weightedX / totalW : sampleW * 0.22;
    return {
      normX: Math.min(0.38, Math.max(0.10, bestX / sampleW)),
      normY: Math.min(0.46, Math.max(0.18, bestY / sampleH)),
    };
  } catch {
    return { normX: 0.22, normY: 0.30 };
  }
}
