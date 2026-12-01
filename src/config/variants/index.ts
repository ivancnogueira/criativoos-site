import { PARTNER_DETECTED_ASSETS } from "virtual:partner-assets";
import officialJson from "./official.json";
import silvanaJson from "./silvana.json";
import dieniJson from "./dieni.json";
import type {
  FormatMediaKey,
  PartnerGalleryItem,
  ResolvedSiteVariantConfig,
  SiteVariantId,
  SiteVariantRawConfig,
} from "./types";

const OFFICIAL_DEFAULT_FORMATS: Record<FormatMediaKey, string> = {
  carrossel: "/images/criativo-ia-operacao-v1-dark.webp",
  feed: "/images/01.webp",
  stories: "/images/criativo-ia-stories.webp",
  anuncio: "/images/08.webp",
  editorial: "/images/criativo-ia-operacao-v2-editorial.webp",
};

const OFFICIAL_DEFAULT_GALLERY: PartnerGalleryItem[] = [
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `slide-${i}`,
    src: `/images/carrossel-slideshow/Camada ${i}.webp`,
    alt: `Exemplo real de carrossel CriativoOS ${i + 1}`,
  })),
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `viral-${i}`,
    src: `/images/carrossel-viral/0${i + 1}.jpeg`,
    alt: `Exemplo real de post CriativoOS ${i + 1}`,
  })),
];

export const VALID_SITE_VARIANTS: readonly SiteVariantId[] = [
  "official",
  "silvana",
  "dieni",
];

const RAW_VARIANTS: Record<SiteVariantId, SiteVariantRawConfig> = {
  official: officialJson as SiteVariantRawConfig,
  silvana: silvanaJson as SiteVariantRawConfig,
  dieni: dieniJson as SiteVariantRawConfig,
};

const env = (import.meta.env ?? {}) as Record<string, string | boolean | undefined>;

function readEnvString(key: string): string {
  const val = env[key];
  return typeof val === "string" ? val.trim() : "";
}

export function isValidVariantId(value: string | null | undefined): value is SiteVariantId {
  return Boolean(
    value && (VALID_SITE_VARIANTS as readonly string[]).includes(value.toLowerCase())
  );
}

export function getBuildVariantId(): SiteVariantId {
  const fromDefine = typeof __SITE_VARIANT__ !== "undefined" ? __SITE_VARIANT__ : undefined;
  if (isValidVariantId(fromDefine)) return fromDefine;
  const fromEnv = readEnvString("VITE_SITE_VARIANT").toLowerCase();
  if (isValidVariantId(fromEnv)) return fromEnv;
  return "official";
}

function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".local") ||
    host.endsWith(".hostingersite.com") ||
    host.endsWith(".vercel.app") ||
    host.endsWith(".netlify.app") ||
    host.endsWith(".pages.dev")
  );
}

function normalizeHost(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/:\d+$/, "")
    .replace(/^www\./, "");
}

export function detectActiveVariantId(): SiteVariantId {
  const buildVariant = getBuildVariantId();

  if (typeof window === "undefined") {
    return buildVariant;
  }

  const hostname = window.location.hostname || "";
  const canUseQueryPreview = Boolean(env.DEV) || isPreviewHost(hostname) || buildVariant === "official";

  if (canUseQueryPreview) {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("variant")?.trim().toLowerCase();
    if (isValidVariantId(requested)) {
      return requested;
    }
  }

  // Se o build foi compilado especificamente para uma coprodutora (ex.: VITE_SITE_VARIANT=silvana), trava nela.
  if (buildVariant !== "official") {
    return buildVariant;
  }

  // Fallback opcional para deploy multi-dominio usando o mesmo servidor/bundle.
  const currentHost = normalizeHost(hostname);
  if (currentHost) {
    for (const id of VALID_SITE_VARIANTS) {
      if (id === "official") continue;
      const domains = RAW_VARIANTS[id].domains || [];
      if (domains.some((d) => normalizeHost(d) === currentHost)) {
        return id;
      }
    }
  }

  return "official";
}

function buildGalleryItems(
  id: SiteVariantId,
  name: string,
  manualGallery: string[],
  detectedGallery: string[]
): PartnerGalleryItem[] {
  const sourceList =
    manualGallery.length > 0
      ? manualGallery
      : detectedGallery.length > 0
        ? detectedGallery
        : [];

  if (sourceList.length === 0) {
    return OFFICIAL_DEFAULT_GALLERY;
  }

  // Garante quantidade minima para a faixa continua preencher telas ultrawide sem espacos vazios.
  const repeated: string[] = [...sourceList];
  while (repeated.length < 10) {
    repeated.push(...sourceList);
  }

  return repeated.slice(0, Math.max(sourceList.length, 10)).map((src, idx) => ({
    id: `${id}-gallery-${idx}`,
    src,
    alt: `Exemplo real de arte ${name} ${idx + 1}`,
  }));
}

export function resolveSiteVariantConfig(variantId?: SiteVariantId): ResolvedSiteVariantConfig {
  const id = variantId ?? detectActiveVariantId();
  const raw = RAW_VARIANTS[id] ?? RAW_VARIANTS.official;
  const detected = PARTNER_DETECTED_ASSETS?.[id] ?? {
    formats: {},
    cockpit: {},
    whatsapp: {},
    gallery: [],
  };

  const buildVariant = getBuildVariantId();
  const isBuildTarget = id === buildVariant;
  const upperId = id.toUpperCase();

  // Checkout: prioridade para env especifica da variante -> env generica do build -> env oficial (se official) -> JSON da variante
  const resolveCheckout = (
    planKey: "individual" | "agencia10" | "ilimitado"
  ): string => {
    const upperPlan = planKey.toUpperCase();
    const byVariantEnv = readEnvString(`VITE_CHECKOUT_${upperId}_${upperPlan}`);
    if (byVariantEnv) return byVariantEnv;

    if (isBuildTarget) {
      const genericEnv = readEnvString(`VITE_CHECKOUT_${upperPlan}`);
      if (genericEnv) return genericEnv;
    }

    if (id === "official") {
      const legacyOfficial = readEnvString(`VITE_CHECKOUT_OFFICIAL_${upperPlan}`);
      if (legacyOfficial) return legacyOfficial;
    }

    return raw.checkout[planKey];
  };

  // Co-branding com override opcional via variavel de ambiente no painel
  const envByLabel = isBuildTarget ? readEnvString("VITE_PARTNER_BY_LABEL") : "";
  const coBranding = {
    ...raw.coBranding,
    label: envByLabel || raw.coBranding.label,
  };

  // SEO / OG com deteccao automatica de public/images/partners/<id>/og.(jpg|webp|png) e dominio via env
  const envDomain = isBuildTarget ? readEnvString("VITE_SITE_DOMAIN") : "";
  const runtimeOrigin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin
      : "";
  const canonicalDomain = (
    envDomain ||
    raw.seo.canonicalDomain ||
    (id !== "official" ? runtimeOrigin : "") ||
    raw.officialBaseUrl
  ).replace(/\/+$/, "");

  const ogImage =
    raw.seo.ogImage && raw.seo.ogImage !== "/og-criativoos.jpg"
      ? raw.seo.ogImage
      : detected.ogImage || raw.seo.ogImage || "/og-criativoos.jpg";

  // Tracking / Pixels (por variante no JSON ou por env no painel da hospedagem)
  const resolveTrack = (envKey: string, fallback?: string): string => {
    const specific = readEnvString(`${envKey}_${upperId}`);
    if (specific) return specific;
    if (isBuildTarget) {
      const generic = readEnvString(envKey);
      if (generic) return generic;
    }
    return fallback || "";
  };

  const formats: Record<FormatMediaKey, string> = {
    carrossel:
      raw.media.formats.carrossel ||
      detected.formats.carrossel ||
      OFFICIAL_DEFAULT_FORMATS.carrossel,
    feed:
      raw.media.formats.feed ||
      detected.formats.feed ||
      OFFICIAL_DEFAULT_FORMATS.feed,
    stories:
      raw.media.formats.stories ||
      detected.formats.stories ||
      OFFICIAL_DEFAULT_FORMATS.stories,
    anuncio:
      raw.media.formats.anuncio ||
      detected.formats.anuncio ||
      OFFICIAL_DEFAULT_FORMATS.anuncio,
    editorial:
      raw.media.formats.editorial ||
      detected.formats.editorial ||
      OFFICIAL_DEFAULT_FORMATS.editorial,
  };

  const cockpit = {
    chatPreview:
      raw.media.cockpit.chatPreview ||
      detected.cockpit.chatPreview ||
      formats.carrossel,
    reelsPrimary:
      raw.media.cockpit.reelsPrimary ||
      detected.cockpit.reelsPrimary ||
      formats.stories,
    reelsSecondary:
      raw.media.cockpit.reelsSecondary ||
      detected.cockpit.reelsSecondary ||
      formats.editorial,
  };

  const whatsapp = {
    carrosselPreview:
      raw.media.whatsapp.carrosselPreview ||
      detected.whatsapp.carrosselPreview ||
      formats.carrossel,
    ajustePreview:
      raw.media.whatsapp.ajustePreview ||
      detected.whatsapp.ajustePreview ||
      formats.feed,
  };

  const gallery = buildGalleryItems(
    id,
    raw.name,
    raw.media.gallery || [],
    detected.gallery || []
  );

  return {
    id,
    name: raw.name,
    salesPageOnly: Boolean(raw.salesPageOnly),
    officialBaseUrl: raw.officialBaseUrl.replace(/\/+$/, ""),
    domains: raw.domains || [],
    coBranding,
    seo: {
      ...raw.seo,
      ogImage,
      canonicalDomain,
    },
    tracking: {
      metaPixelId: resolveTrack("VITE_META_PIXEL_ID", raw.tracking.metaPixelId),
      gtmId: resolveTrack("VITE_GTM_ID", raw.tracking.gtmId),
      ga4Id: resolveTrack("VITE_GA4_ID", raw.tracking.ga4Id),
      clarityId: resolveTrack("VITE_CLARITY_ID", raw.tracking.clarityId),
    },
    checkout: {
      individual: resolveCheckout("individual"),
      agencia10: resolveCheckout("agencia10"),
      ilimitado: resolveCheckout("ilimitado"),
    },
    footer: raw.footer,
    media: {
      formats,
      cockpit,
      whatsapp,
      gallery,
    },
  };
}
