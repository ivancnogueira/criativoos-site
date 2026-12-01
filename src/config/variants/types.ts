export type SiteVariantId = "official" | "silvana" | "dieni";

export type FormatMediaKey =
  | "carrossel"
  | "feed"
  | "stories"
  | "anuncio"
  | "editorial";

export interface PartnerFormatOverride {
  carrossel?: string;
  feed?: string;
  stories?: string;
  anuncio?: string;
  editorial?: string;
}

export interface PartnerCockpitOverride {
  chatPreview?: string;
  reelsPrimary?: string;
  reelsSecondary?: string;
}

export interface PartnerWhatsappOverride {
  carrosselPreview?: string;
  ajustePreview?: string;
}

export interface PartnerCheckoutLinks {
  individual: string;
  agencia10: string;
  ilimitado: string;
}

export interface PartnerTrackingConfig {
  metaPixelId?: string;
  gtmId?: string;
  ga4Id?: string;
  clarityId?: string;
}

export interface PartnerSeoConfig {
  siteName: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageAlt: string;
  robots: string;
  canonicalDomain: string;
}

export interface PartnerCoBranding {
  enabled: boolean;
  prefix: string;
  label: string;
  roleLabel?: string;
  profileUrl?: string;
}

export interface PartnerFooterConfig {
  showChangelogLink: boolean;
  showSupportLink: boolean;
  externalBaseUrl?: string;
}

export interface PartnerGalleryItem {
  id: string;
  src: string;
  alt: string;
}

export interface SiteVariantRawConfig {
  id: SiteVariantId;
  name: string;
  salesPageOnly: boolean;
  officialBaseUrl: string;
  domains: string[];
  coBranding: PartnerCoBranding;
  seo: PartnerSeoConfig;
  tracking: PartnerTrackingConfig;
  checkout: PartnerCheckoutLinks;
  footer: PartnerFooterConfig;
  media: {
    formats: PartnerFormatOverride;
    cockpit: PartnerCockpitOverride;
    whatsapp: PartnerWhatsappOverride;
    gallery: string[];
  };
}

export interface ResolvedSiteVariantConfig {
  id: SiteVariantId;
  name: string;
  salesPageOnly: boolean;
  officialBaseUrl: string;
  domains: string[];
  coBranding: PartnerCoBranding;
  seo: PartnerSeoConfig;
  tracking: PartnerTrackingConfig;
  checkout: PartnerCheckoutLinks;
  footer: PartnerFooterConfig;
  media: {
    formats: Record<FormatMediaKey, string>;
    cockpit: {
      chatPreview: string;
      reelsPrimary: string;
      reelsSecondary: string;
    };
    whatsapp: {
      carrosselPreview: string;
      ajustePreview: string;
    };
    gallery: PartnerGalleryItem[];
  };
}
