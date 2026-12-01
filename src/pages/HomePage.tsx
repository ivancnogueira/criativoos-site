import React from "react";
import { SalesPageShell } from "../components/landing/SalesPageShell";
import { HeroSection } from "../components/landing/HeroSection";
import { OldVsNewOSComparison } from "../components/landing/OldVsNewOSComparison";
import { MotorDesktopSection } from "../components/landing/MotorDesktopSection";
import { MotorBrowserSection } from "../components/landing/MotorBrowserSection";
import { MotorWorkflowsSection } from "../components/landing/MotorWorkflowsSection";
import { IntegrationsMarqueeSection } from "../components/landing/IntegrationsMarqueeSection";
import { VaultSecuritySection } from "../components/landing/VaultSecuritySection";
import { VpsHybridInfraSection } from "../components/landing/VpsHybridInfraSection";
import { AudienceAndAgencySection } from "../components/landing/AudienceAndAgencySection";
import { UnifiedStudioOutputsSection } from "../components/landing/UnifiedStudioOutputsSection";
import { InsideCockpitSimulator } from "../components/landing/InsideCockpitSimulator";
import { CriativosSquadBento } from "../components/landing/CriativosSquadBento";
import { WhatsAppApprovalSimulator } from "../components/landing/WhatsAppApprovalSimulator";
import { HowToInstall60sSection } from "../components/landing/HowToInstall60sSection";
import { RoiCalculatorSection } from "../components/landing/RoiCalculatorSection";
import { OfficialOfferSection } from "../components/landing/OfficialOfferSection";
import { GuaranteeSection } from "../components/landing/GuaranteeSection";
import { FaqSection } from "../components/landing/FaqSection";

/**
 * Pagina Inicial Oficial do CriativoOS em 18 secoes completas mais Footer,
 * com coreografia GSAP integrada no espaco do documento e zero guia flutuante.
 */
export const HomePage: React.FC = () => {
  return (
    <SalesPageShell>
      {/* 01. Hero 1B Aprovada */}
      <HeroSection />
      {/* 02. Quebra de Paradigma (Jeito Antigo vs Com o CriativoOS) */}
      <OldVsNewOSComparison />
      {/* 03A. Operador de Computador com Motion em Codigo */}
      <MotorDesktopSection />
      {/* 03B. Navegador Inteligente com 3 Abas e Pausa Segura */}
      <MotorBrowserSection />
      {/* 03C. Rotinas Automaticas Montadas ao Vivo no Scroll */}
      <MotorWorkflowsSection />
      {/* 03D. +253 Aplicativos Conectados em 3 Trilhas Infinitas */}
      <IntegrationsMarqueeSection />
      {/* 03E. Cofre Blindado e Controle Total */}
      <VaultSecuritySection />
      {/* 04. Infraestrutura Hibrida 24h: Seu Computador + Servidor na Nuvem */}
      <VpsHybridInfraSection />
      {/* 05. Para Quem E + Modo Agencia Multi-Cliente */}
      <AudienceAndAgencySection />
      {/* 06. Saidas Reais com Pin Compacto + Faixa Continua */}
      <UnifiedStudioOutputsSection />
      {/* 07. Cockpit Por Dentro (Modo Escuro Volt / Modo Claro Cobalt) */}
      <InsideCockpitSimulator />
      {/* 08. Os 15 Especialistas Intercalados (Avatares Cyberpunk + Mascotes oO) */}
      <CriativosSquadBento />
      {/* 09. Comando 24h no Bolso via WhatsApp */}
      <WhatsAppApprovalSimulator />
      {/* 10. Setup em 1 Minuto + 10 IAs Gratuitas Inclusas */}
      <HowToInstall60sSection />
      {/* 11A. Calculadora de Economia Anual */}
      <RoiCalculatorSection />
      {/* 11B. Planos Anuais Oficiais */}
      <OfficialOfferSection />
      {/* 11C. Garantia Blindada de 7 Dias */}
      <GuaranteeSection />
      {/* 12. Perguntas Frequentes */}
      <FaqSection />
    </SalesPageShell>
  );
};
