/**
 * CRIATIVOOS - MOTOR DE GERACAO DE PDF VETORIAL EDITORIAL
 * Gera documento executivo confidencial A4 vetorial, 100% legivel por Agentes de IA,
 * com textos selecionaveis (Ctrl+C/V), diagramacao perfeitamente centralizada e
 * controle dinamico de quebras de pagina (sem cortes de cards ou blocos).
 */

import { jsPDF } from "jspdf";
import type { FichaNegocioDados } from "./fichaTypes";

// DIMENSOES E GEOMETRIA DA FOLHA A4 (em milimetros)
const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN_X = 14;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const MARGIN_TOP = 22;
const MARGIN_BOTTOM = 18;
const USABLE_BOTTOM = PAGE_HEIGHT - MARGIN_BOTTOM;

// PALETA OFICIAL CRIATIVOOS (OBSIDIAN + CARBON + VOLT + COBALT)
type RgbTuple = [number, number, number];
const C_BG: RgbTuple = [7, 8, 12]; // #07080c Obsidian
const C_CARD_BG: RgbTuple = [13, 15, 23]; // #0d0f17 Carbon
const C_CARD_BORDER: RgbTuple = [30, 38, 56]; // #1e2638 Borda sutil
const C_VOLT: RgbTuple = [185, 252, 1]; // #b9fc01 Volt oficial
const C_VOLT_SOFT: RgbTuple = [163, 230, 53]; // #a3e635 Volt leitura
const C_COBALT_LIGHT: RgbTuple = [56, 189, 248]; // #38bdf8 Sky high-tech
const C_COBALT: RgbTuple = [0, 49, 204]; // #0031cc Cobalt oficial
const C_GOLD_BG: RgbTuple = [24, 20, 9];
const C_GOLD_BORDER: RgbTuple = [120, 80, 18];
const C_GOLD_TEXT: RgbTuple = [245, 158, 11];
const C_RED_BG: RgbTuple = [28, 13, 16];
const C_RED_BORDER: RgbTuple = [110, 32, 40];
const C_RED_TEXT: RgbTuple = [239, 68, 68];
const C_WHITE: RgbTuple = [248, 250, 252];
const C_MUTED: RgbTuple = [148, 163, 184];
const C_DARK_MUTED: RgbTuple = [100, 116, 139];

function hexToRgb(hex: string): RgbTuple {
  if (!hex || typeof hex !== "string") return [100, 116, 139];
  let clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (clean.length !== 6) return [100, 116, 139];
  const num = Number.parseInt(clean, 16);
  if (Number.isNaN(num)) return [100, 116, 139];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

let cachedLogoBase64: string | null = null;

/**
 * Converte o logo SVG oficial (/logo-criativoos-dark.svg) para PNG Base64 no browser.
 */
async function obterLogoBase64(): Promise<string | null> {
  if (cachedLogoBase64) return cachedLogoBase64;
  if (typeof window === "undefined") return null;

  try {
    const res = await fetch("/logo-criativoos-dark.svg");
    if (!res.ok) return null;
    const svgText = await res.text();
    const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(svgBlob);

    return await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = 1000;
          canvas.height = 169;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, 1000, 169);
            cachedLogoBase64 = canvas.toDataURL("image/png");
          }
          URL.revokeObjectURL(objectUrl);
          resolve(cachedLogoBase64);
        } catch {
          URL.revokeObjectURL(objectUrl);
          resolve(null);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(null);
      };
      img.src = objectUrl;
    });
  } catch {
    return null;
  }
}

export async function gerarFichaNegocioPdf(
  dados: FichaNegocioDados
): Promise<{ totalPages: number; pdf: jsPDF }> {
  const logoBase64 = await obterLogoBase64();

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  let cursorY = MARGIN_TOP;

  drawPageBackground(pdf);
  cursorY = drawHeaderFirstPage(pdf, dados, logoBase64);

  function ensureSpace(neededHeight: number) {
    if (cursorY + neededHeight > USABLE_BOTTOM) {
      pdf.addPage("a4", "portrait");
      drawPageBackground(pdf);
      cursorY = drawHeaderContinuation(pdf, logoBase64);
    }
  }

  const sec1Height = estimateSection1Height(pdf, dados);
  ensureSpace(sec1Height);
  cursorY = renderSection1(pdf, dados, cursorY);

  const sec2Height = estimateSection2Height(pdf, dados);
  ensureSpace(sec2Height);
  cursorY = renderSection2(pdf, dados, cursorY);

  const sec3Height = estimateSection3Height(pdf, dados);
  ensureSpace(sec3Height);
  cursorY = renderSection3(pdf, dados, cursorY);

  const sec4Height = estimateSection4Height(pdf, dados);
  ensureSpace(sec4Height);
  cursorY = renderSection4(pdf, dados, cursorY);

  const sec5Height = estimateSection5Height(pdf, dados);
  ensureSpace(sec5Height);
  cursorY = renderSection5(pdf, dados, cursorY);

  const sec6Height = estimateSection6Height(pdf, dados);
  ensureSpace(sec6Height);
  cursorY = renderSection6(pdf, dados, cursorY);

  const sec7Height = estimateSection7Height(pdf, dados);
  ensureSpace(sec7Height);
  renderSection7(pdf, dados, cursorY);

  const totalPages = pdf.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    pdf.setPage(p);
    drawFooter(pdf, p, totalPages);
  }

  const nomeArquivo = (dados.nomeCompleto || dados.nomeNegocio || "Meu-Negocio")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]/g, "-")
    .replace(/-+/g, "-");

  if (typeof window !== "undefined") {
    pdf.save(`Ficha-Estrategica-${nomeArquivo}-CriativoOS.pdf`);
  }

  return { totalPages, pdf };
}

/* =========================================================================
   ELEMENTOS DE ESTRUTURA E CABECALHOS
   ========================================================================= */

function drawPageBackground(pdf: jsPDF) {
  pdf.setFillColor(C_BG[0], C_BG[1], C_BG[2]);
  pdf.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, "F");
}

function drawHeaderFirstPage(
  pdf: jsPDF,
  dados: FichaNegocioDados,
  logoBase64: string | null
): number {
  let y = 11;

  if (logoBase64) {
    try {
      // Aspect ratio do logo-criativoos-dark.svg (1000x168.78 -> 42mm x 7.09mm)
      pdf.addImage(logoBase64, "PNG", MARGIN_X, y + 1.5, 42, 7.09);
    } catch {
      drawFallbackLogo(pdf, y);
    }
  } else {
    drawFallbackLogo(pdf, y);
  }

  const badgeW = 78;
  const badgeH = 12;
  const badgeX = PAGE_WIDTH - MARGIN_X - badgeW;
  const badgeY = y - 0.5;

  pdf.setFillColor(13, 15, 23);
  pdf.setDrawColor(45, 55, 78);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(badgeX, badgeY, badgeW, badgeH, 1.8, 1.8, "FD");

  pdf.setFillColor(C_VOLT[0], C_VOLT[1], C_VOLT[2]);
  pdf.circle(badgeX + 5, badgeY + 4, 1.1, "F");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.2);
  pdf.setTextColor(C_VOLT_SOFT[0], C_VOLT_SOFT[1], C_VOLT_SOFT[2]);
  pdf.text("DOCUMENTO ESTRATEGICO CONFIDENCIAL", badgeX + 8, badgeY + 4.8);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(6.2);
  pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
  pdf.text("ONBOARDING EXECUTIVO CRIATIVOOS | USO OFICIAL", badgeX + 8, badgeY + 9.5);

  // Barra Divisoria High-Tech Tripla (Volt, Cobalt Light, Grafite)
  y += 15.5;
  pdf.setDrawColor(C_VOLT[0], C_VOLT[1], C_VOLT[2]);
  pdf.setLineWidth(0.8);
  pdf.line(MARGIN_X, y, MARGIN_X + 45, y);

  pdf.setDrawColor(C_COBALT_LIGHT[0], C_COBALT_LIGHT[1], C_COBALT_LIGHT[2]);
  pdf.setLineWidth(0.6);
  pdf.line(MARGIN_X + 45, y, MARGIN_X + 95, y);

  pdf.setDrawColor(C_CARD_BORDER[0], C_CARD_BORDER[1], C_CARD_BORDER[2]);
  pdf.setLineWidth(0.3);
  pdf.line(MARGIN_X + 95, y, PAGE_WIDTH - MARGIN_X, y);

  y += 7.5;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(19);
  pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
  pdf.text("Ficha Estrategica do Negocio", MARGIN_X, y);

  const hoje = new Date();
  const dataFormatada = hoje.toLocaleDateString("pt-BR");
  const horaFormatada = hoje.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  pdf.setTextColor(C_DARK_MUTED[0], C_DARK_MUTED[1], C_DARK_MUTED[2]);
  pdf.text(
    `Emitido em: ${dataFormatada} as ${horaFormatada}`,
    PAGE_WIDTH - MARGIN_X,
    y - 1,
    { align: "right" }
  );

  y += 4.5;
  pdf.setFont("helvetica", "italic");
  pdf.setFontSize(8);
  pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
  pdf.text(
    "Dossie Executivo de Marca, Ofertas e Diretrizes para Operacao no CriativoOS",
    MARGIN_X,
    y
  );

  y += 4;
  const barH = 7.5;
  pdf.setFillColor(11, 14, 22);
  pdf.setDrawColor(28, 36, 52);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(MARGIN_X, y, CONTENT_WIDTH, barH, 1.5, 1.5, "FD");

  const cellW = CONTENT_WIDTH / 3;
  const items = [
    { label: "WHATSAPP", val: dados.whatsapp || "Nao informado" },
    { label: "E-MAIL", val: dados.email || "Nao informado" },
    { label: "INSTAGRAM", val: dados.usuarioInstagram || "Nao informado" },
  ];

  items.forEach((it, i) => {
    const cX = MARGIN_X + i * cellW;
    if (i > 0) {
      pdf.setDrawColor(28, 36, 52);
      pdf.setLineWidth(0.3);
      pdf.line(cX, y + 1.2, cX, y + barH - 1.2);
    }

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(6.2);
    pdf.setTextColor(C_VOLT_SOFT[0], C_VOLT_SOFT[1], C_VOLT_SOFT[2]);
    pdf.text(it.label, cX + 4, y + 4.8);

    const labelW = pdf.getTextWidth(it.label) + 2.5;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
    const valText = pdf.splitTextToSize(it.val, cellW - labelW - 8)[0] || "";
    pdf.text(valText, cX + 4 + labelW, y + 4.8);
  });

  return y + barH + 9;
}

function drawFallbackLogo(pdf: jsPDF, y: number) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(14);
  pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
  pdf.text("Criativo", MARGIN_X, y + 7);

  const brandWidth = pdf.getTextWidth("Criativo");
  pdf.setTextColor(C_VOLT[0], C_VOLT[1], C_VOLT[2]);
  pdf.text("OS", MARGIN_X + brandWidth + 0.5, y + 7);
}

function drawHeaderContinuation(pdf: jsPDF, logoBase64: string | null): number {
  let y = 10;

  if (logoBase64) {
    try {
      pdf.addImage(logoBase64, "PNG", MARGIN_X, y + 0.5, 30, 5.06);
    } catch {
      drawFallbackLogoSmall(pdf, y);
    }
  } else {
    drawFallbackLogoSmall(pdf, y);
  }

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7.5);
  pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
  pdf.text(
    "•  Ficha Estrategica do Negocio (Continuacao Executiva)",
    MARGIN_X + (logoBase64 ? 32 : 28),
    y + 4.5
  );

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(6.5);
  pdf.setTextColor(C_VOLT_SOFT[0], C_VOLT_SOFT[1], C_VOLT_SOFT[2]);
  pdf.text("DOCUMENTO CONFIDENCIAL • GRAU 1", PAGE_WIDTH - MARGIN_X, y + 4.5, {
    align: "right",
  });

  y += 9.5;
  pdf.setDrawColor(C_CARD_BORDER[0], C_CARD_BORDER[1], C_CARD_BORDER[2]);
  pdf.setLineWidth(0.25);
  pdf.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y);

  return y + 6;
}

function drawFallbackLogoSmall(pdf: jsPDF, y: number) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9.5);
  pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
  pdf.text("CriativoOS", MARGIN_X, y + 4.5);
}

function drawFooter(pdf: jsPDF, pageNum: number, totalPages: number) {
  const y = PAGE_HEIGHT - 10;

  pdf.setDrawColor(C_CARD_BORDER[0], C_CARD_BORDER[1], C_CARD_BORDER[2]);
  pdf.setLineWidth(0.25);
  pdf.line(MARGIN_X, y - 3, PAGE_WIDTH - MARGIN_X, y - 3);

  pdf.setDrawColor(C_VOLT[0], C_VOLT[1], C_VOLT[2]);
  pdf.setLineWidth(0.5);
  pdf.line(MARGIN_X, y - 3, MARGIN_X + 25, y - 3);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
  pdf.text(
    "CriativoOS | Sistema Operacional Autonomo com 15 Criativos de IA",
    MARGIN_X,
    y
  );

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(5.8);
  pdf.setTextColor(C_DARK_MUTED[0], C_DARK_MUTED[1], C_DARK_MUTED[2]);
  pdf.text(
    "Documento auditavel estruturado para onboarding no CriativoOS",
    MARGIN_X,
    y + 3.2
  );

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(6.2);
  pdf.setTextColor(C_VOLT_SOFT[0], C_VOLT_SOFT[1], C_VOLT_SOFT[2]);
  pdf.text("[ PROTOCOLO HOMOLOGADO ]", PAGE_WIDTH / 2, y + 1.5, { align: "center" });

  const pageStr = `Pagina ${pageNum} de ${totalPages}`;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(6.8);
  const pillW = pdf.getTextWidth(pageStr) + 8;
  const pillH = 5;
  const pillX = PAGE_WIDTH - MARGIN_X - pillW;
  const pillY = y - 2;

  pdf.setFillColor(18, 23, 36);
  pdf.setDrawColor(C_VOLT[0], C_VOLT[1], C_VOLT[2]);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(pillX, pillY, pillW, pillH, 1.2, 1.2, "FD");

  pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
  pdf.text(pageStr, pillX + 4, pillY + 3.5);
}

/* =========================================================================
   RENDERIZADORES DE CADA SECAO
   ========================================================================= */

function estimateSection1Height(pdf: jsPDF, dados: FichaNegocioDados): number {
  let h = 34;
  if (dados.bioResumo) {
    const lines = pdf.splitTextToSize(dados.bioResumo, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.historiaOrigem) {
    const lines = pdf.splitTextToSize(dados.historiaOrigem, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.naoNegociaveis) {
    const lines = pdf.splitTextToSize(dados.naoNegociaveis, CONTENT_WIDTH - 20);
    h += lines.length * 3.8 + 14;
  }
  return h;
}

function renderSection1(pdf: jsPDF, dados: FichaNegocioDados, startY: number): number {
  const cardHeight = estimateSection1Height(pdf, dados);
  drawCardBox(pdf, MARGIN_X, startY, CONTENT_WIDTH, cardHeight);

  let y = startY + 7;
  drawTag(pdf, "01. FUNDADOR & IDENTIDADE", MARGIN_X + 8, y);
  y += 6;

  const nome = dados.nomeExibicao || dados.nomeCompleto || "Especialista";
  drawSectionTitle(pdf, nome, MARGIN_X + 8, y);
  y += 7;

  const colW = (CONTENT_WIDTH - 24) / 2;
  drawField(
    pdf,
    "Instagram Oficial",
    dados.usuarioInstagram || "Nao informado",
    MARGIN_X + 8,
    y,
    colW,
    true
  );
  drawField(
    pdf,
    "Superpoder / Interseccao",
    dados.superpoder || "Nao informado",
    MARGIN_X + 8 + colW + 8,
    y,
    colW
  );
  y += 10;

  if (dados.bioResumo) {
    y = drawBlock(
      pdf,
      "Resumo Executivo",
      dados.bioResumo,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.historiaOrigem) {
    y = drawBlock(
      pdf,
      "Historia, Origem & Bagagem Pregressa",
      dados.historiaOrigem,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.naoNegociaveis) {
    drawCalloutBox(
      pdf,
      "Meus Nao Negociaveis (Linhas Vermelhas da Marca)",
      dados.naoNegociaveis,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16,
      "gold"
    );
  }

  return startY + cardHeight + 8;
}

function estimateSection2Height(pdf: jsPDF, dados: FichaNegocioDados): number {
  let h = 38;
  if (dados.posicionamentoMacro) {
    const lines = pdf.splitTextToSize(dados.posicionamentoMacro, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.crencaCentral) {
    const lines = pdf.splitTextToSize(dados.crencaCentral, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.antiHype) {
    const lines = pdf.splitTextToSize(dados.antiHype, CONTENT_WIDTH - 20);
    h += lines.length * 3.8 + 14;
  }
  return h;
}

function renderSection2(pdf: jsPDF, dados: FichaNegocioDados, startY: number): number {
  const cardHeight = estimateSection2Height(pdf, dados);
  drawCardBox(pdf, MARGIN_X, startY, CONTENT_WIDTH, cardHeight);

  let y = startY + 7;
  drawTag(pdf, "02. NEGOCIO & POSICIONAMENTO", MARGIN_X + 8, y);
  y += 6;

  drawSectionTitle(pdf, dados.nomeNegocio || "Negocio Estrategico", MARGIN_X + 8, y);
  y += 7;

  const colW = (CONTENT_WIDTH - 24) / 2;
  drawField(
    pdf,
    "Nicho / Especialidade",
    dados.nichoEspecialidade || "Nao informado",
    MARGIN_X + 8,
    y,
    colW
  );
  drawField(
    pdf,
    "Formato de Atuacao",
    dados.formatoAtuacao || "Digital",
    MARGIN_X + 8 + colW + 8,
    y,
    colW
  );
  y += 10;

  if (dados.posicionamentoMacro) {
    y = drawBlock(
      pdf,
      "Posicionamento Macro",
      dados.posicionamentoMacro,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.crencaCentral) {
    y = drawBlock(
      pdf,
      "Crenca Central & Tese de Autoridade",
      dados.crencaCentral,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.antiHype) {
    drawCalloutBox(
      pdf,
      "O que Combatemos no Mercado (Anti-Hype)",
      dados.antiHype,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16,
      "red"
    );
  }

  return startY + cardHeight + 8;
}

function estimateSection3Height(pdf: jsPDF, dados: FichaNegocioDados): number {
  let h = 38;
  if (dados.publicoPrincipal) {
    const lines = pdf.splitTextToSize(dados.publicoPrincipal, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.subPublico) {
    const lines = pdf.splitTextToSize(dados.subPublico, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.antiPersona) {
    const lines = pdf.splitTextToSize(dados.antiPersona, CONTENT_WIDTH - 20);
    h += lines.length * 3.8 + 14;
  }
  return h;
}

function renderSection3(pdf: jsPDF, dados: FichaNegocioDados, startY: number): number {
  const cardHeight = estimateSection3Height(pdf, dados);
  drawCardBox(pdf, MARGIN_X, startY, CONTENT_WIDTH, cardHeight);

  let y = startY + 7;
  drawTag(pdf, "03. PUBLICO & QUALIFICACAO", MARGIN_X + 8, y);
  y += 6;

  drawSectionTitle(pdf, "Para Quem E vs. Para Quem NAO E", MARGIN_X + 8, y);
  y += 7;

  if (dados.publicoPrincipal) {
    y = drawBlock(
      pdf,
      "Publico Prioritario",
      dados.publicoPrincipal,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.subPublico) {
    y = drawBlock(
      pdf,
      "Sub-Publico / Segmento Especifico",
      dados.subPublico,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  const col3W = (CONTENT_WIDTH - 32) / 3;
  drawField(
    pdf,
    "Demografia",
    dados.faixaEtariaGenero || "Amplo",
    MARGIN_X + 8,
    y,
    col3W
  );
  drawField(
    pdf,
    "Faturamento",
    dados.faturamentoClientes || "Diversificado",
    MARGIN_X + 8 + col3W + 8,
    y,
    col3W
  );
  drawField(
    pdf,
    "Maturidade",
    dados.maturidadeCliente || "Todos",
    MARGIN_X + 8 + (col3W + 8) * 2,
    y,
    col3W
  );
  y += 11;

  if (dados.antiPersona) {
    drawCalloutBox(
      pdf,
      "Para Quem NAO E (Anti-Persona)",
      dados.antiPersona,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16,
      "red"
    );
  }

  return startY + cardHeight + 8;
}

function estimateSection4Height(pdf: jsPDF, dados: FichaNegocioDados): number {
  let h = 34;
  if (dados.doresOperacionais) {
    const lines = pdf.splitTextToSize(dados.doresOperacionais, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.doresEmocionais) {
    const lines = pdf.splitTextToSize(dados.doresEmocionais, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.crencasDiagnostico) {
    const lines = pdf.splitTextToSize(dados.crencasDiagnostico, CONTENT_WIDTH - 20);
    h += lines.length * 3.8 + 14;
  }
  if (dados.desejoCentral || dados.principaisObjecoes) {
    h += 14;
  }
  return h;
}

function renderSection4(pdf: jsPDF, dados: FichaNegocioDados, startY: number): number {
  const cardHeight = estimateSection4Height(pdf, dados);
  drawCardBox(pdf, MARGIN_X, startY, CONTENT_WIDTH, cardHeight);

  let y = startY + 7;
  drawTag(pdf, "04. DORES & DIAGNOSTICO PROFUNDO", MARGIN_X + 8, y);
  y += 6;

  drawSectionTitle(pdf, "Mapa de Empatia & Crencas Limitantes", MARGIN_X + 8, y);
  y += 7;

  if (dados.doresOperacionais) {
    y = drawBlock(
      pdf,
      "Dores Praticas & Operacionais",
      dados.doresOperacionais,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.doresEmocionais) {
    y = drawBlock(
      pdf,
      "Dores Emocionais & Sintomas Ocultos",
      dados.doresEmocionais,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.crencasDiagnostico) {
    y = drawCalloutBox(
      pdf,
      "Desconstrucao em Sessao de Diagnostico",
      dados.crencasDiagnostico,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16,
      "gold"
    );
  }

  if (dados.desejoCentral || dados.principaisObjecoes) {
    const colW = (CONTENT_WIDTH - 24) / 2;
    drawField(
      pdf,
      "O Grande Desejo",
      dados.desejoCentral || "Liberdade e escala",
      MARGIN_X + 8,
      y,
      colW
    );
    drawField(
      pdf,
      "Principais Objecoes",
      dados.principaisObjecoes || "Tempo / Dinheiro",
      MARGIN_X + 8 + colW + 8,
      y,
      colW
    );
  }

  return startY + cardHeight + 8;
}

function estimateSection5Height(pdf: jsPDF, dados: FichaNegocioDados): number {
  let h = 65;
  if (dados.mecanismoEntrega || dados.estrategiaTrafego) h += 14;
  if (dados.provasAutoridade) {
    const lines = pdf.splitTextToSize(dados.provasAutoridade, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  return h;
}

function renderSection5(pdf: jsPDF, dados: FichaNegocioDados, startY: number): number {
  const cardHeight = estimateSection5Height(pdf, dados);
  drawCardBox(pdf, MARGIN_X, startY, CONTENT_WIDTH, cardHeight);

  let y = startY + 7;
  drawTag(pdf, "05. ARQUITETURA DE OFERTAS", MARGIN_X + 8, y);
  y += 6;

  drawSectionTitle(pdf, "Esteira Completa de Valor", MARGIN_X + 8, y);
  y += 7;

  const tableX = MARGIN_X + 8;
  const tableW = CONTENT_WIDTH - 16;
  const rowH = 7.5;

  pdf.setFillColor(22, 28, 42);
  pdf.roundedRect(tableX, y, tableW, rowH, 1, 1, "F");
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.5);
  pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
  pdf.text("NIVEL", tableX + 4, y + 5);
  pdf.text("PRODUTO / OFERTA", tableX + 42, y + 5);
  pdf.text("ESCOPO & DETALHES", tableX + 90, y + 5);
  y += rowH + 1.5;

  const ofertasBase: Array<{ nivel: string; badgeColor: RgbTuple; valor: string }> = [
    { nivel: "Entrada / Low Ticket", badgeColor: [56, 189, 248], valor: dados.produtoEntrada },
    {
      nivel: "Carro-Chefe / Principal",
      badgeColor: [185, 252, 1],
      valor: dados.produtoPrincipal || "Mentoria Principal",
    },
    { nivel: "High Ticket / VIP", badgeColor: [245, 158, 11], valor: dados.produtoHighTicket },
    { nivel: "Ferramentas / Packs", badgeColor: [168, 85, 247], valor: dados.packsFerramentas },
    { nivel: "Ativos de Autoridade", badgeColor: [16, 185, 129], valor: dados.ativosAutoridade },
  ];
  const ofertas = ofertasBase.filter((o) => Boolean(o.valor));

  ofertas.forEach((item, idx) => {
    pdf.setFillColor(
      idx % 2 === 0 ? 16 : 12,
      idx % 2 === 0 ? 20 : 15,
      idx % 2 === 0 ? 30 : 22
    );
    pdf.rect(tableX, y, tableW, rowH, "F");

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(6.8);
    pdf.setTextColor(item.badgeColor[0], item.badgeColor[1], item.badgeColor[2]);
    pdf.text(item.nivel, tableX + 4, y + 5);

    const partes = item.valor.split(/\s+-\s+|\s+\|\s+/);
    const nomeProd = partes[0].trim();
    const descProd = partes.length > 1 ? partes.slice(1).join(" - ").trim() : partes[0].trim();

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7.5);
    pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
    pdf.text(pdf.splitTextToSize(nomeProd, 44)[0] || "", tableX + 42, y + 5);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
    pdf.text(pdf.splitTextToSize(descProd, tableW - 94)[0] || "", tableX + 90, y + 5);

    y += rowH + 1;
  });

  y += 4;
  if (dados.mecanismoEntrega || dados.estrategiaTrafego) {
    const colW = (CONTENT_WIDTH - 24) / 2;
    drawField(
      pdf,
      "Mecanismo Unico",
      dados.mecanismoEntrega || "A definir",
      MARGIN_X + 8,
      y,
      colW
    );
    drawField(
      pdf,
      "Estrategia de Trafego",
      dados.estrategiaTrafego || "Organico + Meta Ads",
      MARGIN_X + 8 + colW + 8,
      y,
      colW
    );
    y += 12;
  }

  if (dados.provasAutoridade) {
    drawBlock(
      pdf,
      "Provas de Autoridade & Casos Reais",
      dados.provasAutoridade,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  return startY + cardHeight + 8;
}

function estimateSection6Height(pdf: jsPDF, dados: FichaNegocioDados): number {
  let h = 42;
  if (dados.ctaPreferido) h += 10;
  if (dados.dezAssuntos) {
    const lines = pdf.splitTextToSize(dados.dezAssuntos, CONTENT_WIDTH - 20);
    h += lines.length * 3.8 + 14;
  }
  return h;
}

function renderSection6(pdf: jsPDF, dados: FichaNegocioDados, startY: number): number {
  const cardHeight = estimateSection6Height(pdf, dados);
  drawCardBox(pdf, MARGIN_X, startY, CONTENT_WIDTH, cardHeight);

  let y = startY + 7;
  drawTag(pdf, "06. VOZ DA MARCA & PAUTAS DE DOMINIO", MARGIN_X + 8, y);
  y += 6;

  drawSectionTitle(pdf, "Diretrizes Editoriais", MARGIN_X + 8, y);
  y += 7;

  const colW = (CONTENT_WIDTH - 24) / 2;
  drawField(
    pdf,
    "Personalidade da Voz",
    dados.tomDeVoz || "Direto e estrategico",
    MARGIN_X + 8,
    y,
    colW
  );
  drawField(
    pdf,
    "Frase Manifesto",
    dados.fraseManifesto || "Sem manifesto definido",
    MARGIN_X + 8 + colW + 8,
    y,
    colW,
    true
  );
  y += 11;

  drawField(
    pdf,
    "Vocabulario Sagrado",
    dados.vocabularioSagrado || "Termos da area",
    MARGIN_X + 8,
    y,
    colW
  );
  drawField(
    pdf,
    "Palavras Proibidas",
    dados.palavrasProibidas || "Termos genericos",
    MARGIN_X + 8 + colW + 8,
    y,
    colW
  );
  y += 11;

  if (dados.ctaPreferido) {
    y = drawBlock(
      pdf,
      "CTA Preferido",
      dados.ctaPreferido,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.dezAssuntos) {
    drawCalloutBox(
      pdf,
      "10 Grandes Assuntos de Dominio Autoral",
      dados.dezAssuntos,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16,
      "gold"
    );
  }

  return startY + cardHeight + 8;
}

function estimateSection7Height(pdf: jsPDF, dados: FichaNegocioDados): number {
  let h = 46;
  if (Array.isArray(dados.coresExtras) && dados.coresExtras.length > 0) {
    h += 18;
  }
  if (dados.referenciasEsteticas) {
    const lines = pdf.splitTextToSize(dados.referenciasEsteticas, CONTENT_WIDTH - 16);
    h += lines.length * 4 + 6;
  }
  if (dados.antiPadroesVisuais) {
    const lines = pdf.splitTextToSize(dados.antiPadroesVisuais, CONTENT_WIDTH - 20);
    h += lines.length * 3.8 + 14;
  }
  return h;
}

function renderSection7(pdf: jsPDF, dados: FichaNegocioDados, startY: number): number {
  const cardHeight = estimateSection7Height(pdf, dados);
  drawCardBox(pdf, MARGIN_X, startY, CONTENT_WIDTH, cardHeight);

  let y = startY + 7;
  drawTag(pdf, "07. SISTEMA VISUAL & ARTE", MARGIN_X + 8, y);
  y += 6;

  drawSectionTitle(pdf, "Direcao de Arte & Identidade", MARGIN_X + 8, y);
  y += 7;

  drawBlock(
    pdf,
    "Territorio Visual",
    dados.territorioVisual || "Editorial",
    MARGIN_X + 8,
    y,
    CONTENT_WIDTH - 16
  );
  y += 10;

  const cores = [
    { label: "Primaria", hex: dados.corPrimaria || "#b9fc01" },
    { label: "Secundaria", hex: dados.corSecundaria || "#0031cc" },
    { label: "Fundo", hex: dados.corFundo || "#07080c" },
    { label: "Texto", hex: dados.corTexto || "#f8fafc" },
    { label: "Acento", hex: dados.corAcento || "#38bdf8" },
  ];

  const swatchW = (CONTENT_WIDTH - 16 - 16) / 5;
  let sX = MARGIN_X + 8;
  cores.forEach((c) => {
    const rgb = hexToRgb(c.hex);

    pdf.setFillColor(rgb[0], rgb[1], rgb[2]);
    pdf.setDrawColor(60, 70, 90);
    pdf.roundedRect(sX, y, swatchW, 6, 1.2, 1.2, "FD");

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(6.5);
    pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
    pdf.text(c.label, sX, y + 9.5);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7);
    pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
    pdf.text(c.hex.toUpperCase(), sX, y + 13.5);

    sX += swatchW + 4;
  });

  y += 18;

  if (Array.isArray(dados.coresExtras) && dados.coresExtras.length > 0) {
    let eX = MARGIN_X + 8;
    dados.coresExtras.slice(0, 5).forEach((hex, idx) => {
      const rgb = hexToRgb(hex);
      pdf.setFillColor(rgb[0], rgb[1], rgb[2]);
      pdf.setDrawColor(60, 70, 90);
      pdf.roundedRect(eX, y, swatchW, 6, 1.2, 1.2, "FD");

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(6.5);
      pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
      pdf.text(`Extra ${idx + 1}`, eX, y + 9.5);

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(7);
      pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
      pdf.text(hex.toUpperCase(), eX, y + 13.5);

      eX += swatchW + 4;
    });
    y += 18;
  }

  const colW = (CONTENT_WIDTH - 24) / 2;
  drawField(
    pdf,
    "Tipografia Preferida",
    dados.tipografiaPreferida || "Sans-serif moderna",
    MARGIN_X + 8,
    y,
    colW
  );
  drawField(
    pdf,
    "Ativos Proprios",
    `${dados.possuiFotos || "Nao"} | ${dados.possuiLogo || "Nao"}`,
    MARGIN_X + 8 + colW + 8,
    y,
    colW
  );
  y += 11;

  if (dados.referenciasEsteticas) {
    y = drawBlock(
      pdf,
      "Referencias Esteticas",
      dados.referenciasEsteticas,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16
    );
  }

  if (dados.antiPadroesVisuais) {
    drawCalloutBox(
      pdf,
      "Anti-Padroes Visuais (O que NAO Usar)",
      dados.antiPadroesVisuais,
      MARGIN_X + 8,
      y,
      CONTENT_WIDTH - 16,
      "red"
    );
  }

  return startY + cardHeight + 8;
}

/* =========================================================================
   PRIMITIVAS DE DESIGN E DESENHO
   ========================================================================= */

function drawCardBox(pdf: jsPDF, x: number, y: number, w: number, h: number) {
  pdf.setFillColor(C_CARD_BG[0], C_CARD_BG[1], C_CARD_BG[2]);
  pdf.setDrawColor(C_CARD_BORDER[0], C_CARD_BORDER[1], C_CARD_BORDER[2]);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(x, y, w, h, 2.5, 2.5, "FD");
}

function drawTag(pdf: jsPDF, text: string, x: number, y: number) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.5);
  pdf.setTextColor(C_VOLT_SOFT[0], C_VOLT_SOFT[1], C_VOLT_SOFT[2]);
  pdf.text(text.toUpperCase(), x, y);
}

function drawSectionTitle(pdf: jsPDF, text: string, x: number, y: number) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(13);
  pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
  pdf.text(text, x, y);
}

function drawField(
  pdf: jsPDF,
  label: string,
  value: string,
  x: number,
  y: number,
  maxWidth: number,
  highlightValue = false
) {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7);
  pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
  pdf.text(label.toUpperCase(), x, y);

  pdf.setFont("helvetica", highlightValue ? "bold" : "normal");
  pdf.setFontSize(8);
  if (highlightValue) {
    pdf.setTextColor(C_VOLT_SOFT[0], C_VOLT_SOFT[1], C_VOLT_SOFT[2]);
  } else {
    pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
  }

  const lines = pdf.splitTextToSize(String(value || "-"), maxWidth);
  pdf.text(lines[0] || "-", x, y + 4.2);
}

function drawBlock(
  pdf: jsPDF,
  label: string,
  text: string,
  x: number,
  y: number,
  maxWidth: number
): number {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.5);
  pdf.setTextColor(C_MUTED[0], C_MUTED[1], C_MUTED[2]);
  pdf.text(label, x, y);

  let nextY = y + 4;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);

  const lines = pdf.splitTextToSize(text, maxWidth);
  pdf.text(lines, x, nextY);

  nextY += lines.length * 3.8 + 3;
  return nextY;
}

function drawCalloutBox(
  pdf: jsPDF,
  title: string,
  content: string,
  x: number,
  y: number,
  width: number,
  theme: "gold" | "red" = "gold"
): number {
  const isGold = theme === "gold";
  const bg = isGold ? C_GOLD_BG : C_RED_BG;
  const border = isGold ? C_GOLD_BORDER : C_RED_BORDER;
  const textColor = isGold ? C_GOLD_TEXT : C_RED_TEXT;

  const lines = pdf.splitTextToSize(content, width - 8);
  const boxH = lines.length * 3.6 + 12;

  pdf.setFillColor(bg[0], bg[1], bg[2]);
  pdf.setDrawColor(border[0], border[1], border[2]);
  pdf.setLineWidth(0.3);
  pdf.roundedRect(x, y, width, boxH, 1.8, 1.8, "FD");

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(7.5);
  pdf.setTextColor(textColor[0], textColor[1], textColor[2]);
  pdf.text(title, x + 4, y + 5);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7.5);
  pdf.setTextColor(C_WHITE[0], C_WHITE[1], C_WHITE[2]);
  pdf.text(lines, x + 4, y + 9.5);

  return y + boxH + 4;
}
