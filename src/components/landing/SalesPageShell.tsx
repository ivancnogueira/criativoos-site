import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroScrollChoreography } from "../mascots/HeroScrollChoreography";
import { Footer } from "./Footer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface SalesPageShellProps {
  children: React.ReactNode;
  hideMascotChoreography?: boolean;
  hideFooter?: boolean;
}

/**
 * Estrutura base da pagina de vendas do CriativoOS.
 * Reutilizada na Home oficial e nas Homes individuais das coprodutoras,
 * garantindo sincronizacao do GSAP ScrollTrigger apos o carregamento de fontes.
 */
export const SalesPageShell: React.FC<SalesPageShellProps> = ({
  children,
  hideMascotChoreography = false,
  hideFooter = false,
}) => {
  useEffect(() => {
    let cancelled = false;
    const refreshTriggers = () => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers);
    }
    const timer = window.setTimeout(refreshTriggers, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050608] text-[#F8FAFC]">
      <div className="relative overflow-x-clip">
        {!hideMascotChoreography && <HeroScrollChoreography />}
        <main>{children}</main>
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
};
