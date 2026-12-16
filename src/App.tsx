import React, { Suspense, lazy, useEffect, useState } from "react";
import { RouteSeoSync } from "./components/seo/RouteSeoSync";
import { SiteVariantProvider, useSiteVariant } from "./context/SiteVariantContext";

const IS_SALES_ONLY_BUILD =
  typeof __SALES_PAGE_ONLY__ !== "undefined" ? __SALES_PAGE_ONLY__ : false;
const BUILD_VARIANT =
  typeof __SITE_VARIANT__ !== "undefined" ? __SITE_VARIANT__ : "official";

// Homes por variante: nos builds exclusivos de coprodutora, o Rollup elimina as demais paginas do bundle final.
const OfficialHomePage =
  BUILD_VARIANT === "official" || import.meta.env.DEV
    ? lazy(() => import("./pages/HomePage").then((m) => ({ default: m.HomePage })))
    : null;

const SilvanaHomePage =
  BUILD_VARIANT === "silvana" || BUILD_VARIANT === "official" || import.meta.env.DEV
    ? lazy(() =>
        import("./pages/partners/SilvanaHomePage").then((m) => ({
          default: m.SilvanaHomePage,
        }))
      )
    : null;

const DieniHomePage =
  BUILD_VARIANT === "dieni" || BUILD_VARIANT === "official" || import.meta.env.DEV
    ? lazy(() =>
        import("./pages/partners/DieniHomePage").then((m) => ({
          default: m.DieniHomePage,
        }))
      )
    : null;

// Paginas centrais/internas: excluidas automaticamente do bundle quando VITE_SITE_VARIANT e coprodutora.
const ThankYouPage = !IS_SALES_ONLY_BUILD
  ? lazy(() => import("./pages/ThankYouPage").then((m) => ({ default: m.ThankYouPage })))
  : null;
const SupportCenterPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/SupportCenterPage").then((m) => ({ default: m.SupportCenterPage }))
    )
  : null;
const SupportAdminPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/SupportAdminPage").then((m) => ({ default: m.SupportAdminPage }))
    )
  : null;
const ChangelogPage = !IS_SALES_ONLY_BUILD
  ? lazy(() => import("./pages/ChangelogPage").then((m) => ({ default: m.ChangelogPage })))
  : null;
const PresentationMigrationPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/PresentationMigrationPage").then((m) => ({
        default: m.PresentationMigrationPage,
      }))
    )
  : null;
const PresentationBlackPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/PresentationBlackPage").then((m) => ({
        default: m.PresentationBlackPage,
      }))
    )
  : null;
const PresenterScriptPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/PresenterScriptPage").then((m) => ({
        default: m.PresenterScriptPage,
      }))
    )
  : null;
const WhatsAppCampaignKitPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/WhatsAppCampaignKitPage").then((m) => ({
        default: m.WhatsAppCampaignKitPage,
      }))
    )
  : null;
const FichaDoNegocioPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/FichaDoNegocioPage").then((m) => ({
        default: m.FichaDoNegocioPage,
      }))
    )
  : null;
const WorkshopPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/WorkshopPage").then((m) => ({
        default: m.WorkshopPage,
      }))
    )
  : null;
const WorkshopThankYouPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/WorkshopThankYouPage").then((m) => ({
        default: m.WorkshopThankYouPage,
      }))
    )
  : null;
const PresentationWorkshopPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/PresentationWorkshopPage").then((m) => ({
        default: m.PresentationWorkshopPage,
      }))
    )
  : null;
const WorkshopScriptPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/WorkshopScriptPage").then((m) => ({
        default: m.WorkshopScriptPage,
      }))
    )
  : null;
const WorkshopDeliverablesPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/WorkshopDeliverablesPage").then((m) => ({
        default: m.WorkshopDeliverablesPage,
      }))
    )
  : null;
const CharacterSheet8kPage = !IS_SALES_ONLY_BUILD
  ? lazy(() =>
      import("./pages/CharacterSheet8kPage").then((m) => ({
        default: m.CharacterSheet8kPage,
      }))
    )
  : null;
const SabadoPraticoSilvanaPage = lazy(() =>
  import("./pages/SabadoPraticoSilvanaPage").then((m) => ({
    default: m.SabadoPraticoSilvanaPage,
  }))
);
const SabadoPraticoSilvanaThankYouPage = lazy(() =>
  import("./pages/SabadoPraticoSilvanaThankYouPage").then((m) => ({
    default: m.SabadoPraticoSilvanaThankYouPage,
  }))
);
const Agencia2kPage = lazy(() =>
  import("./pages/Agencia2kPage").then((m) => ({
    default: m.Agencia2kPage,
  }))
);
const Agencia2kThankYouPage = lazy(() =>
  import("./pages/Agencia2kThankYouPage").then((m) => ({
    default: m.Agencia2kThankYouPage,
  }))
);

// Rotas centrais que pertencem sempre ao dominio principal (criativoos.com.br)
const CENTRAL_REDIRECT_ROUTES = new Set([
  "/obrigado",
  "/changelog",
  "/suporte",
  "/suporte/admin",
  "/ficha-do-negocio",
  "/folha-de-personagem",
  "/workshop",
  "/obrigado-workshop",
  "/entregaveis-workshop",
  "/apresentacao-workshop",
  "/roteiro-workshop",
]);

function normalizePathname(raw: string): string {
  const clean = (raw || "/").split("?")[0].split("#")[0].replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

const PageLoaderFallback: React.FC = () => (
  <div className="min-h-screen bg-[#050608] text-[#F8FAFC]" aria-busy="true" />
);

const AppRouter: React.FC = () => {
  const variant = useSiteVariant();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== "undefined" ? normalizePathname(window.location.pathname) : "/"
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleNavigate = (path: string) => {
    window.history.pushState({}, "", path);
    setPathname(normalizePathname(path));
    window.scrollTo(0, 0);
  };

  // Nos dominios das coprodutoras, rotas centrais (/obrigado, /changelog, /suporte) redirecionam para o dominio oficial.
  useEffect(() => {
    if (!variant.salesPageOnly || typeof window === "undefined") return;
    if (CENTRAL_REDIRECT_ROUTES.has(pathname)) {
      const target = `${variant.officialBaseUrl}${pathname}${window.location.search}${window.location.hash}`;
      window.location.replace(target);
    }
  }, [pathname, variant]);

  const renderVariantHome = (): React.ReactNode => {
    if (variant.id === "silvana" && SilvanaHomePage) {
      return <SilvanaHomePage />;
    }
    if (variant.id === "dieni" && DieniHomePage) {
      return <DieniHomePage />;
    }
    if (OfficialHomePage) {
      return <OfficialHomePage />;
    }
    if (SilvanaHomePage) return <SilvanaHomePage />;
    if (DieniHomePage) return <DieniHomePage />;
    return null;
  };

  let page: React.ReactNode = renderVariantHome();

  const isSilvanaEventPage =
    pathname === "/sabado-pratico" || pathname === "/sabado-silvana";
  const isSilvanaEventThankYou =
    pathname === "/obrigado-sabado-pratico" ||
    pathname === "/obrigado-sabado-silvana";
  const isAgencia2kPage =
    pathname === "/agencia-2k" || pathname === "/minha-agencia-ia";
  const isAgencia2kThankYou =
    pathname === "/obrigado-agencia-2k" ||
    pathname === "/obrigado-minha-agencia-ia";

  if (isSilvanaEventPage) {
    page = <SabadoPraticoSilvanaPage />;
  } else if (isSilvanaEventThankYou) {
    page = <SabadoPraticoSilvanaThankYouPage />;
  } else if (isAgencia2kPage) {
    page = <Agencia2kPage />;
  } else if (isAgencia2kThankYou) {
    page = <Agencia2kThankYouPage />;
  }

  if (
    !variant.salesPageOnly &&
    !isSilvanaEventPage &&
    !isSilvanaEventThankYou &&
    !isAgencia2kPage &&
    !isAgencia2kThankYou
  ) {
    if (pathname === "/apresentacao-migracao" && PresentationMigrationPage) {
      page = <PresentationMigrationPage />;
    } else if (
      (pathname === "/apresentacao-black" || pathname === "/apresentacao") &&
      PresentationBlackPage
    ) {
      page = <PresentationBlackPage />;
    } else if (pathname === "/meu-roteiro" && PresenterScriptPage) {
      page = <PresenterScriptPage />;
    } else if (pathname === "/kit-whatsapp" && WhatsAppCampaignKitPage) {
      page = <WhatsAppCampaignKitPage />;
    } else if (pathname === "/obrigado" && ThankYouPage) {
      page = <ThankYouPage />;
    } else if (pathname === "/changelog" && ChangelogPage) {
      page = <ChangelogPage />;
    } else if (pathname === "/suporte" && SupportCenterPage) {
      page = <SupportCenterPage />;
    } else if (pathname === "/suporte/admin" && SupportAdminPage) {
      page = <SupportAdminPage />;
    } else if (pathname === "/ficha-do-negocio" && FichaDoNegocioPage) {
      page = <FichaDoNegocioPage onNavigate={handleNavigate} />;
    } else if (pathname === "/folha-de-personagem" && CharacterSheet8kPage) {
      page = <CharacterSheet8kPage />;
    } else if (pathname === "/workshop" && WorkshopPage) {
      page = <WorkshopPage />;
    } else if (pathname === "/obrigado-workshop" && WorkshopThankYouPage) {
      page = <WorkshopThankYouPage />;
    } else if (pathname === "/apresentacao-workshop" && PresentationWorkshopPage) {
      page = <PresentationWorkshopPage />;
    } else if (pathname === "/roteiro-workshop" && WorkshopScriptPage) {
      page = <WorkshopScriptPage />;
    } else if (pathname === "/entregaveis-workshop" && WorkshopDeliverablesPage) {
      page = <WorkshopDeliverablesPage />;
    }
  }

  const seoPathname =
    variant.salesPageOnly &&
    !isSilvanaEventPage &&
    !isSilvanaEventThankYou &&
    !isAgencia2kPage &&
    !isAgencia2kThankYou
      ? "/"
      : pathname;

  return (
    <>
      <RouteSeoSync pathname={seoPathname} />
      <Suspense fallback={<PageLoaderFallback />}>{page}</Suspense>
    </>
  );
};

export const App: React.FC = () => {
  return (
    <SiteVariantProvider>
      <AppRouter />
    </SiteVariantProvider>
  );
};

export default App;
