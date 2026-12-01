/// <reference types="vite/client" />

declare const __HAS_HERO1_CHARACTER_PNG__: boolean;
declare const __SITE_VARIANT__: "official" | "silvana" | "dieni";
declare const __SALES_PAGE_ONLY__: boolean;

declare module "virtual:partner-assets" {
  export interface PartnerDetectedAssets {
    ogImage?: string;
    formats: {
      carrossel?: string;
      feed?: string;
      stories?: string;
      anuncio?: string;
      editorial?: string;
    };
    cockpit: {
      chatPreview?: string;
      reelsPrimary?: string;
      reelsSecondary?: string;
    };
    whatsapp: {
      carrosselPreview?: string;
      ajustePreview?: string;
    };
    gallery: string[];
  }

  export const PARTNER_DETECTED_ASSETS: Record<string, PartnerDetectedAssets>;
}
