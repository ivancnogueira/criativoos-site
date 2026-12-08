export type SheetLang = "pt" | "en" | "es";

export type LabelPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-center";

export interface SlotPreset {
  id: string;
  zoom: number;
  panX: number;
  panY: number;
  labels: Record<SheetLang, string>;
}

export interface SlotRect8K {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SlotConfig {
  index: number;
  ratioLabel: string;
  rect8K: SlotRect8K;
  defaultZoom: number;
  maxZoom: number;
  prompt: string;
  titles: Record<SheetLang, string>;
  fileHints: Record<SheetLang, string>;
  manualSummary: Record<SheetLang, string>;
  presets: SlotPreset[];
}

export interface SlotTransform {
  zoom: number;
  panX: number;
  panY: number;
}

export interface LoadedSlotImage {
  img: HTMLImageElement;
  objectUrl: string;
  fileName: string;
  width: number;
  height: number;
  sizeBytes: number;
}

export const SHEET_WIDTH = 7680;
export const SHEET_HEIGHT = 4320;
export const DEFAULT_BG_COLOR = "#C5C5C5";
export const DEFAULT_EYE_Y = 1200;
export const DEFAULT_CHIN_Y = 3100;

export const DEFAULT_LABEL_BY_LANG: Record<SheetLang, string> = {
  pt: "CRIATIVOOS 8K MASTER SHEET - FOLHA DE PERSONAGEM",
  en: "CRIATIVOOS 8K MASTER SHEET - PRODUCTION ASSET",
  es: "CRIATIVOOS 8K MASTER SHEET - FICHA DE PRODUCCION",
};

export const SLOT_CONFIGS: readonly SlotConfig[] = [
  {
    index: 0,
    ratioLabel: "3:4",
    rect8K: { x: 40, y: 40, w: 3320, h: 4240 },
    defaultZoom: 1.0,
    maxZoom: 3.0,
    prompt:
      "Frontal headshot anchor master, clinical skin and eye micro-structure. Captured on Schneider Kreuznach 110mm LS f/5.6 with edge-to-edge MTF sharpness on a 150MP BSI medium format sensor. Broncolor Para 133 in defocused position projecting 24 specular facet catchlights, with corneal pinpoint octabox catchlights and specular highlights on wet margin of lower eyelid. Skin rendered via epidermal subsurface scattering, anisotropic skin micro-pores, and natural sebum reflectance with dual specular GGX lobes. Eyes featuring precise limbal ring definition and deep concave iris crypts. Isolated on seamless neutral gray cyclorama #C5C5C5, zero light spill, zero harsh shadows.",
    titles: {
      pt: "1. Busto Frente (Ancora Master)",
      en: "1. Front Bust (Anchor Master)",
      es: "1. Busto Frente (Ancla Master)",
    },
    fileHints: {
      pt: "Selecionar Foto (3:4)",
      en: "Select Photo (3:4)",
      es: "Seleccionar Foto (3:4)",
    },
    manualSummary: {
      pt: "Coluna esquerda inteira (ancora principal de pele, poros e olhos)",
      en: "Full left column (primary anchor for skin pores and eyes)",
      es: "Columna izquierda completa (ancla principal de piel y ojos)",
    },
    presets: [
      {
        id: "center",
        zoom: 1.0,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Centrar (0,0)",
          en: "Center (0,0)",
          es: "Centrar (0,0)",
        },
      },
    ],
  },
  {
    index: 1,
    ratioLabel: "4:3",
    rect8K: { x: 3400, y: 40, w: 1760, h: 2100 },
    defaultZoom: 1.85,
    maxZoom: 3.5,
    prompt:
      "Strict 90-degree right-side profile headshot, head turned completely sideways facing strictly towards the right edge of the frame (facing ->, nose pointing right), showing right ear, right cheek, and right temple. Orthographic parallel perspective on 85mm at f/8 aperture. Anatomically accurate tragus and helix ear cartilage structure, sharp nasal bridge dorsum projection, and clean jawline mandibular border separation. Subtle rim-fill separation light on occipital contour, neutral f/8 depth of field preserving ear-to-tip sharpness across the entire facial plane. Broncolor Para 133 lighting with black flags absorbing stray light. Isolated against solid neutral gray cyclorama #C5C5C5, zero barrel distortion.",
    titles: {
      pt: "2. Perfil Direito (90°)",
      en: "2. Right Profile (90°)",
      es: "2. Perfil Derecho (90°)",
    },
    fileHints: {
      pt: "Selecionar Foto (4:3)",
      en: "Select Photo (4:3)",
      es: "Seleccionar Foto (4:3)",
    },
    manualSummary: {
      pt: "Centro superior (anatomia lateral direita em 90 graus)",
      en: "Top center (right 90-degree lateral anatomy)",
      es: "Centro superior (anatomia lateral derecha a 90 grados)",
    },
    presets: [
      {
        id: "focus-eyes",
        zoom: 1.95,
        panX: 0,
        panY: -200,
        labels: {
          pt: "Focar Olhos",
          en: "Focus Eyes",
          es: "Enfocar Ojos",
        },
      },
      {
        id: "center",
        zoom: 1.85,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Centrar (0,0)",
          en: "Center (0,0)",
          es: "Centrar (0,0)",
        },
      },
    ],
  },
  {
    index: 2,
    ratioLabel: "4:3",
    rect8K: { x: 3400, y: 2180, w: 1760, h: 2100 },
    defaultZoom: 1.85,
    maxZoom: 3.5,
    prompt:
      "Strict 90-degree left-side profile headshot, head turned completely sideways facing strictly towards the left edge of the frame (facing <-, nose pointing left), showing left ear, left cheek, and left temple. Identical orthographic alignment, 85mm lens at f/8 aperture. Anatomically accurate tragus and helix ear cartilage structure, sharp nasal bridge dorsum projection, clean jawline mandibular border separation, subtle rim-fill separation light on occipital contour, neutral f/8 depth of field preserving ear-to-tip sharpness. Balanced 2:1 key-to-fill ratio using a 40-degree honeycomb grid. Isolated against clean studio neutral gray background #C5C5C5.",
    titles: {
      pt: "3. Perfil Esquerdo (90°)",
      en: "3. Left Profile (90°)",
      es: "3. Perfil Izquierdo (90°)",
    },
    fileHints: {
      pt: "Selecionar Foto (4:3)",
      en: "Select Photo (4:3)",
      es: "Seleccionar Foto (4:3)",
    },
    manualSummary: {
      pt: "Centro inferior (anatomia lateral esquerda em 90 graus)",
      en: "Bottom center (left 90-degree lateral anatomy)",
      es: "Centro inferior (anatomia lateral izquierda a 90 grados)",
    },
    presets: [
      {
        id: "focus-chin",
        zoom: 1.95,
        panX: 0,
        panY: -250,
        labels: {
          pt: "Focar Queixo",
          en: "Focus Chin",
          es: "Enfocar Menton",
        },
      },
      {
        id: "center",
        zoom: 1.85,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Centrar (0,0)",
          en: "Center (0,0)",
          es: "Centrar (0,0)",
        },
      },
    ],
  },
  {
    index: 3,
    ratioLabel: "9:16 ou 3:4",
    rect8K: { x: 5200, y: 40, w: 1200, h: 2100 },
    defaultZoom: 1.0,
    maxZoom: 3.0,
    prompt:
      "Three-quarter view portrait bust shot, 85mm focal length at f/8. Pronounced three-dimensional zygomatic arch volume with subtle soft-box falloff across buccal fat pad. Realistic perspective parallax, uncompressed dynamic range with 16-bit color gradation capturing subtle tonal transitions. Soft penumbra skin modeling from Broncolor Para 133, anisotropic pore alignment, natural sebum reflectance, and sharp corneal catchlights. Isolated on seamless neutral gray cyclorama #C5C5C5.",
    titles: {
      pt: "4. Busto 3/4 Dinamico (45°)",
      en: "4. Dynamic 3/4 Bust (45°)",
      es: "4. Busto 3/4 Dinamico (45°)",
    },
    fileHints: {
      pt: "Selecionar Foto (9:16 ou 3:4)",
      en: "Select Photo (9:16 or 3:4)",
      es: "Seleccionar Foto (9:16 o 3:4)",
    },
    manualSummary: {
      pt: "Direita-meio superior (volume facial e paralaxe 45 graus)",
      en: "Mid-right top (facial volume and 45-degree parallax)",
      es: "Derecha-medio superior (volumen facial y paralaje 45 grados)",
    },
    presets: [
      {
        id: "center",
        zoom: 1.0,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Centrar (0,0)",
          en: "Center (0,0)",
          es: "Centrar (0,0)",
        },
      },
    ],
  },
  {
    index: 4,
    ratioLabel: "9:16",
    rect8K: { x: 6440, y: 40, w: 1200, h: 2100 },
    defaultZoom: 1.15,
    maxZoom: 3.0,
    prompt:
      "Full-body front view cropped from neck down, strict clinical decapitation at collar line with zero head or chin residue. Shot on 85mm lens at f/8 aperture, zero barrel distortion. Garment displaying mechanical cloth tension folds, warp and weft macroscopic fiber weave anisotropy, and welt stitching structural seam tension. Full-grain leather footwear featuring grain tension, pull-up effect color variation, and footwear sole ground-contact shadow. Evenly lit against neutral gray background #C5C5C5.",
    titles: {
      pt: "5. Corpo Inteiro Frente (9:16)",
      en: "5. Full Body Front (9:16)",
      es: "5. Cuerpo Entero Frente (9:16)",
    },
    fileHints: {
      pt: "Selecionar Foto (9:16)",
      en: "Select Photo (9:16)",
      es: "Seleccionar Foto (9:16)",
    },
    manualSummary: {
      pt: "Extrema direita superior (figurino frontal do pescoco aos pes)",
      en: "Far-right top (front outfit from collar down to shoes)",
      es: "Extrema derecha superior (vestuario frontal del cuello a los pies)",
    },
    presets: [
      {
        id: "autofill",
        zoom: 1.15,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Auto-Preencher",
          en: "Auto-Fill",
          es: "Auto-Llenar",
        },
      },
      {
        id: "reset",
        zoom: 1.0,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Reset (1.0x)",
          en: "Reset (1.0x)",
          es: "Reset (1.0x)",
        },
      },
    ],
  },
  {
    index: 5,
    ratioLabel: "9:16",
    rect8K: { x: 5200, y: 2180, w: 1200, h: 2100 },
    defaultZoom: 1.15,
    maxZoom: 3.0,
    prompt:
      "Full side profile view cropped strictly from neck down to shoes, f/8 hyperfocal plane sharpness, zero distortion. Natural biomechanical thoracic and lumbar spine curve, side trouser seam plumb line alignment, clean silhouette profile edge contrast. Fabric gravity drape and stiffness governed by flexional rigidity equation, detailed leather footwear with welt stitching. Uniform studio lighting, isolated on solid neutral gray cyclorama #C5C5C5.",
    titles: {
      pt: "6. Corpo Inteiro Perfil (9:16)",
      en: "6. Full Body Profile (9:16)",
      es: "6. Cuerpo Entero Perfil (9:16)",
    },
    fileHints: {
      pt: "Selecionar Foto (9:16)",
      en: "Select Photo (9:16)",
      es: "Seleccionar Foto (9:16)",
    },
    manualSummary: {
      pt: "Direita-meio inferior (postura lateral e caimento textil)",
      en: "Mid-right bottom (lateral posture and fabric drape)",
      es: "Derecha-medio inferior (postura lateral y caida textil)",
    },
    presets: [
      {
        id: "autofill",
        zoom: 1.15,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Auto-Preencher",
          en: "Auto-Fill",
          es: "Auto-Llenar",
        },
      },
      {
        id: "reset",
        zoom: 1.0,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Reset (1.0x)",
          en: "Reset (1.0x)",
          es: "Reset (1.0x)",
        },
      },
    ],
  },
  {
    index: 6,
    ratioLabel: "9:16",
    rect8K: { x: 6440, y: 2180, w: 1200, h: 2100 },
    defaultZoom: 1.15,
    maxZoom: 3.0,
    prompt:
      "Full-body rear view shot showing the full body including complete head with back of the head, hairstyle and occipital contour down to feet, orthographic framing on 85mm at f/8. Clean scapular shoulder blade drape, rear yoke seam alignment, and natural hemline gravity hang. Absolute clean uncluttered rear silhouette with zero straps, zero rucksacks, zero parasitic accessories. Macroscopic textile weave texture under uniform studio illumination, completely isolated on seamless neutral gray background #C5C5C5.",
    titles: {
      pt: "7. Corpo Inteiro Costas (9:16)",
      en: "7. Full Body Back (9:16)",
      es: "7. Cuerpo Entero Espalda (9:16)",
    },
    fileHints: {
      pt: "Selecionar Foto (9:16)",
      en: "Select Photo (9:16)",
      es: "Seleccionar Foto (9:16)",
    },
    manualSummary: {
      pt: "Extrema direita inferior (nuca, cabelo, costas e silhueta traseira)",
      en: "Far-right bottom (back of head, hair, spine and silhouette)",
      es: "Extrema derecha inferior (nuca, cabello, espalda y silueta)",
    },
    presets: [
      {
        id: "autofill",
        zoom: 1.15,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Auto-Preencher",
          en: "Auto-Fill",
          es: "Auto-Llenar",
        },
      },
      {
        id: "reset",
        zoom: 1.0,
        panX: 0,
        panY: 0,
        labels: {
          pt: "Reset (1.0x)",
          en: "Reset (1.0x)",
          es: "Reset (1.0x)",
        },
      },
    ],
  },
];

export interface UiCopy {
  badge: string;
  mainTitle: string;
  mainTitleAccent: string;
  subtitle: string;
  btnGuidesOff: string;
  btnGuidesOn: string;
  btnExport: string;
  btnExporting: string;
  cfgTitle: string;
  cfgLabelName: string;
  cfgLabelPos: string;
  cfgPosOptions: Record<LabelPosition, string>;
  cfgLabelOpacity: string;
  cfgLabelBg: string;
  guidesTitle: string;
  guidesDesc: string;
  guidesGapPrefix: string;
  guidesMoveLabel: string;
  guidesEyeLabel: string;
  guidesChinLabel: string;
  slotsTitle: string;
  statusEmpty: string;
  statusLoaded: string;
  btnPrompt: string;
  btnCopy: string;
  btnCopied: string;
  zoomLabel: string;
  panXLabel: string;
  panYLabel: string;
  btnRemovePhoto: string;
  canvasHint: string;
  compTitle: string;
  compSubtitle: string;
  compAutoEye: string;
  compResetView: string;
  compZoomLabel: string;
  compPresetLeftEye: string;
  compPresetRightEye: string;
  compPresetLips: string;
  compHeaderA: string;
  compHeaderB: string;
  compUploadA: string;
  compUploadB: string;
  compNotLoaded: string;
  compHint: string;
  manualBadge: string;
  manualTitle: string;
  manualSubtitle: string;
  manualColSlot: string;
  manualColRatio: string;
  manualColRes: string;
  manualColGoal: string;
  manualDiagramTitle: string;
  manualWhyTitle: string;
  manualWhyP1: string;
  manualWhyP2: string;
}

export const UI_COPY: Record<SheetLang, UiCopy> = {
  pt: {
    badge: "Compositor 8K Nativo · CriativoOS",
    mainTitle: "Folha de Personagem",
    mainTitleAccent: "8K Master Sheet",
    subtitle: "Matriz biometrica 7680 x 4320 px com prompts tecnicos e calibre facial 1:1",
    btnGuidesOff: "Ativar Calibre 8K",
    btnGuidesOn: "Ocultar Calibre 8K",
    btnExport: "Exportar Folha 8K (WebP)",
    btnExporting: "Renderizando 8K...",
    cfgTitle: "Configuracao Master 8K",
    cfgLabelName: "Rotulo / Ficha Tecnica do Personagem:",
    cfgLabelPos: "Posicao do Rotulo:",
    cfgPosOptions: {
      "top-left": "Superior Esquerda",
      "top-center": "Superior Centro",
      "top-right": "Superior Direita",
      "bottom-center": "Inferior Centro",
    },
    cfgLabelOpacity: "Opacidade do Rotulo (Marca d'Agua):",
    cfgLabelBg: "Cor de Fundo do Canvas:",
    guidesTitle: "Modo Calibre 8K (Escala 1:1)",
    guidesDesc: "Alinhe exatamente a linha dos olhos e do queixo entre o busto frontal e os perfis de 90 graus.",
    guidesGapPrefix: "Distancia Facial Travada",
    guidesMoveLabel: "Mover Calibre Completo:",
    guidesEyeLabel: "Altura Linha Olhos (Verde):",
    guidesChinLabel: "Altura Linha Queixo (Ciano):",
    slotsTitle: "7 Imagens de Producao",
    statusEmpty: "Vazio",
    statusLoaded: "Carregado",
    btnPrompt: "Prompt Otimizado desta Tomada",
    btnCopy: "Copiar",
    btnCopied: "Copiado!",
    zoomLabel: "Zoom",
    panXLabel: "Posicao X",
    panYLabel: "Posicao Y",
    btnRemovePhoto: "Remover",
    canvasHint: "Arraste diretamente sobre qualquer quadrante para mover X/Y e use a roda do mouse para dar Zoom em tempo real.",
    compTitle: "Comparador de Qualidade 8K Side-by-Side",
    compSubtitle: "Compare nitidez, microporos e compressao entre duas Folhas de Personagem com zoom ocular sincronizado.",
    compAutoEye: "Auto-Detectar e Centrar Olhos",
    compResetView: "Vista Geral (1.0x)",
    compZoomLabel: "Zoom Ocular Sincronizado:",
    compPresetLeftEye: "Olho Esq",
    compPresetRightEye: "Olho Dir",
    compPresetLips: "Labios",
    compHeaderA: "FOLHA A (Ex: 8K WebP Nativo)",
    compHeaderB: "FOLHA B (Ex: Comprimida / Outra Versao)",
    compUploadA: "Carregar Folha A (WebP / PNG / JPG)",
    compUploadB: "Carregar Folha B (WebP / PNG / JPG)",
    compNotLoaded: "Sem arquivo",
    compHint: "Arraste dentro de cada quadro para inspecionar pontos especificos de forma independente mantendo o zoom sincronizado.",
    manualBadge: "Documentacao Tecnica 8K",
    manualTitle: "Arquitetura da Matriz 7680 x 4320 px",
    manualSubtitle: "Entenda a proporcao matematica de cada tomada e por que o calibre biometrico garante consistencia em modelos de IA.",
    manualColSlot: "Tomada / Slot",
    manualColRatio: "Proporcao",
    manualColRes: "Resolucao 8K",
    manualColGoal: "Funcao na Folha",
    manualDiagramTitle: "Mapa da Grade 16:9 (7680 x 4320 px)",
    manualWhyTitle: "Por que usar uma Folha Master 8K no CriativoOS?",
    manualWhyP1:
      "Modelos de geracao de imagem e video perdem tracos faciais quando recebem referencias soltas e com escalas diferentes. Ao reunir busto frontal, perfis 90 graus, angulo 3/4 e corpo inteiro na mesma prancha 8K com fundo neutro #C5C5C5, a IA recebe um mapa ortografico completo.",
    manualWhyP2:
      "Use o Calibre Biometrico 8K antes de exportar: trave a altura dos olhos e do queixo na foto frontal e encaixe os perfis exatamente entre as duas linhas fluorescentes. Todo o processamento acontece 100% no seu navegador com exportacao WebP qualidade 0.98.",
  },
  en: {
    badge: "Native 8K Compositor · CriativoOS",
    mainTitle: "Character Sheet",
    mainTitleAccent: "8K Master Sheet",
    subtitle: "7680 x 4320 px biometric grid with studio prompts and 1:1 facial caliper",
    btnGuidesOff: "Enable 8K Caliper",
    btnGuidesOn: "Hide 8K Caliper",
    btnExport: "Export Native 8K (WebP)",
    btnExporting: "Rendering 8K...",
    cfgTitle: "Master 8K Configuration",
    cfgLabelName: "Character Technical Label:",
    cfgLabelPos: "Label Position:",
    cfgPosOptions: {
      "top-left": "Top Left",
      "top-center": "Top Center",
      "top-right": "Top Right",
      "bottom-center": "Bottom Center",
    },
    cfgLabelOpacity: "Label Opacity (Watermark):",
    cfgLabelBg: "Canvas Background Color:",
    guidesTitle: "8K Caliper Mode (1:1 Scale)",
    guidesDesc: "Align eye and chin lines precisely between the frontal anchor bust and the 90-degree profiles.",
    guidesGapPrefix: "Locked Facial Span",
    guidesMoveLabel: "Move Full Caliper:",
    guidesEyeLabel: "Eye Line Height (Green):",
    guidesChinLabel: "Chin Line Height (Cyan):",
    slotsTitle: "7 Production Shots",
    statusEmpty: "Empty",
    statusLoaded: "Loaded",
    btnPrompt: "Optimized Prompt for this Shot",
    btnCopy: "Copy",
    btnCopied: "Copied!",
    zoomLabel: "Zoom",
    panXLabel: "Position X",
    panYLabel: "Position Y",
    btnRemovePhoto: "Remove",
    canvasHint: "Drag directly over any slot to adjust X/Y and scroll the mouse wheel to zoom in real time.",
    compTitle: "8K Side-by-Side Quality Comparator",
    compSubtitle: "Inspect sharpness, micro-pores and compression between two Character Sheets with synchronized zoom.",
    compAutoEye: "Auto-Detect & Center Eyes",
    compResetView: "Overview (1.0x)",
    compZoomLabel: "Synchronized Eye Zoom:",
    compPresetLeftEye: "Left Eye",
    compPresetRightEye: "Right Eye",
    compPresetLips: "Lips",
    compHeaderA: "SHEET A (e.g. Native 8K WebP)",
    compHeaderB: "SHEET B (e.g. Compressed / Alt)",
    compUploadA: "Load Sheet A (WebP / PNG / JPG)",
    compUploadB: "Load Sheet B (WebP / PNG / JPG)",
    compNotLoaded: "Not loaded",
    compHint: "Drag inside each viewport to pan independently while keeping the magnification locked across both sheets.",
    manualBadge: "8K Technical Manual",
    manualTitle: "7680 x 4320 px Matrix Architecture",
    manualSubtitle: "Mathematical layout of all 7 shots and why biometric alignment locks identity consistency in AI generation.",
    manualColSlot: "Shot / Slot",
    manualColRatio: "Aspect",
    manualColRes: "8K Size",
    manualColGoal: "Sheet Role",
    manualDiagramTitle: "16:9 Grid Map (7680 x 4320 px)",
    manualWhyTitle: "Why compose a Native 8K Master Sheet?",
    manualWhyP1:
      "AI image and video models drift facial proportions when fed unaligned reference photos. Combining frontal anchor, strict 90-degree profiles, 3/4 view and full-body shots on a neutral #C5C5C5 8K board gives a clean orthographic map.",
    manualWhyP2:
      "Activate the 8K Caliper before exporting to align eyes and chin horizontally across all headshots. Everything runs locally in your browser via Canvas 2D and exports WebP at 0.98 quality.",
  },
  es: {
    badge: "Compositor 8K Nativo · CriativoOS",
    mainTitle: "Hoja de Personaje",
    mainTitleAccent: "8K Master Sheet",
    subtitle: "Matriz biometrica 7680 x 4320 px con prompts tecnicos y calibre facial 1:1",
    btnGuidesOff: "Activar Calibre 8K",
    btnGuidesOn: "Ocultar Calibre 8K",
    btnExport: "Exportar Hoja 8K (WebP)",
    btnExporting: "Renderizando 8K...",
    cfgTitle: "Configuracion Master 8K",
    cfgLabelName: "Rotulo / Ficha Tecnica del Personaje:",
    cfgLabelPos: "Posicion del Rotulo:",
    cfgPosOptions: {
      "top-left": "Superior Izquierda",
      "top-center": "Superior Centro",
      "top-right": "Superior Derecha",
      "bottom-center": "Inferior Centro",
    },
    cfgLabelOpacity: "Opacidad del Rotulo (Marca de Agua):",
    cfgLabelBg: "Color de Fondo del Lienzo:",
    guidesTitle: "Modo Calibre 8K (Escala 1:1)",
    guidesDesc: "Alinea exactamente la linea de ojos y menton entre el busto frontal y los perfiles de 90 grados.",
    guidesGapPrefix: "Distancia Facial Fija",
    guidesMoveLabel: "Mover Calibre Completo:",
    guidesEyeLabel: "Altura Linea Ojos (Verde):",
    guidesChinLabel: "Altura Linea Menton (Cian):",
    slotsTitle: "7 Imagenes de Produccion",
    statusEmpty: "Vacio",
    statusLoaded: "Cargado",
    btnPrompt: "Prompt Optimizado de esta Toma",
    btnCopy: "Copiar",
    btnCopied: "Copiado!",
    zoomLabel: "Zoom",
    panXLabel: "Posicion X",
    panYLabel: "Posicion Y",
    btnRemovePhoto: "Quitar",
    canvasHint: "Arrastra directamente sobre cualquier cuadrante para mover X/Y y usa la rueda del raton para hacer Zoom.",
    compTitle: "Comparador de Calidad 8K Side-by-Side",
    compSubtitle: "Compara nitidez, microporos y compresion entre dos Hojas de Personaje con zoom ocular sincronizado.",
    compAutoEye: "Auto-Detectar y Centrar Ojos",
    compResetView: "Vista General (1.0x)",
    compZoomLabel: "Zoom Ocular Sincronizado:",
    compPresetLeftEye: "Ojo Izq",
    compPresetRightEye: "Ojo Der",
    compPresetLips: "Labios",
    compHeaderA: "HOJA A (Ej: 8K WebP Nativo)",
    compHeaderB: "HOJA B (Ej: Comprimida / Otra)",
    compUploadA: "Cargar Hoja A (WebP / PNG / JPG)",
    compUploadB: "Cargar Hoja B (WebP / PNG / JPG)",
    compNotLoaded: "Sin cargar",
    compHint: "Arrastra dentro de cada cuadro de forma independiente manteniendo el nivel de aumento sincronizado.",
    manualBadge: "Manual Tecnico 8K",
    manualTitle: "Arquitectura de la Matriz 7680 x 4320 px",
    manualSubtitle: "Dimensiones matematicas de las 7 tomas y calibracion biometrica para consistencia facial en IA.",
    manualColSlot: "Toma / Slot",
    manualColRatio: "Proporcion",
    manualColRes: "Resolucion 8K",
    manualColGoal: "Funcion en la Hoja",
    manualDiagramTitle: "Mapa de Cuadricula 16:9 (7680 x 4320 px)",
    manualWhyTitle: "Por que usar una Hoja Master 8K?",
    manualWhyP1:
      "Los modelos de generacion de imagen y video pierden consistencia cuando reciben referencias sueltas con distintas escalas. Reunir busto frontal, perfiles de 90 grados, vista 3/4 y cuerpo completo en fondo neutro #C5C5C5 crea un mapa ortografico completo.",
    manualWhyP2:
      "Activa el Calibre 8K antes de exportar para alinear ojos y menton en el mismo plano horizontal. Todo se procesa localmente en tu navegador exportando WebP calidad 0.98.",
  },
};
