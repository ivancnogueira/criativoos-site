import React, { createContext, useContext, useMemo } from "react";
import { resolveSiteVariantConfig } from "../config/variants";
import type { ResolvedSiteVariantConfig, SiteVariantId } from "../config/variants/types";

const SiteVariantContext = createContext<ResolvedSiteVariantConfig | null>(null);

export const SiteVariantProvider: React.FC<{
  forcedVariant?: SiteVariantId;
  children: React.ReactNode;
}> = ({ forcedVariant, children }) => {
  const variant = useMemo(
    () => resolveSiteVariantConfig(forcedVariant),
    [forcedVariant]
  );

  return (
    <SiteVariantContext.Provider value={variant}>
      {children}
    </SiteVariantContext.Provider>
  );
};

export function useSiteVariant(): ResolvedSiteVariantConfig {
  const ctx = useContext(SiteVariantContext);
  if (!ctx) {
    return resolveSiteVariantConfig();
  }
  return ctx;
}
