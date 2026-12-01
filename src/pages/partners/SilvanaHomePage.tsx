import React from "react";
import { SalesPageShell } from "../../components/landing/SalesPageShell";
import { HeroSection } from "../../components/landing/HeroSection";
import { OldVsNewOSComparison } from "../../components/landing/OldVsNewOSComparison";
import { MotorDesktopSection } from "../../components/landing/MotorDesktopSection";
import { MotorBrowserSection } from "../../components/landing/MotorBrowserSection";
import { MotorWorkflowsSection } from "../../components/landing/MotorWorkflowsSection";
import { IntegrationsMarqueeSection } from "../../components/landing/IntegrationsMarqueeSection";
import { VaultSecuritySection } from "../../components/landing/VaultSecuritySection";
import { VpsHybridInfraSection } from "../../components/landing/VpsHybridInfraSection";
import { AudienceAndAgencySection } from "../../components/landing/AudienceAndAgencySection";
import { UnifiedStudioOutputsSection } from "../../components/landing/UnifiedStudioOutputsSection";
import { InsideCockpitSimulator } from "../../components/landing/InsideCockpitSimulator";
import { CriativosSquadBento } from "../../components/landing/CriativosSquadBento";
import { WhatsAppApprovalSimulator } from "../../components/landing/WhatsAppApprovalSimulator";
import { HowToInstall60sSection } from "../../components/landing/HowToInstall60sSection";
import { RoiCalculatorSection } from "../../components/landing/RoiCalculatorSection";
import { OfficialOfferSection } from "../../components/landing/OfficialOfferSection";
import { GuaranteeSection } from "../../components/landing/GuaranteeSection";
import { SilvanaPartnerBioSection } from "../../components/partners/SilvanaPartnerBioSection";
import { FaqSection } from "../../components/landing/FaqSection";

/**
 * Pagina de Vendas exclusiva da coprodutora Silvana.
 * Voce pode acrescentar blocos exclusivos dela, remover ou reordenar qualquer secao
 * abaixo sem impactar a pagina oficial (criativoos.com.br) nem a pagina da Dieni.
 *
 * Artes: basta colocar os arquivos em public/images/partners/silvana/
 * Configuracao (checkout, pixel, OG, selo): src/config/variants/silvana.json
 */
export const SilvanaHomePage: React.FC = () => {
  return (
    <SalesPageShell>
      {/* 01. Hero Oficial (exibe automaticamente o selo discreto by: Silvana) */}
      <HeroSection />
      {/* 02. Quebra de Paradigma */}
      <OldVsNewOSComparison />
      {/* 03A. Operador de Computador */}
      <MotorDesktopSection />
      {/* 03B. Navegador Inteligente */}
      <MotorBrowserSection />
      {/* 03C. Rotinas Automaticas */}
      <MotorWorkflowsSection />
      {/* 03D. +253 Aplicativos Conectados */}
      <IntegrationsMarqueeSection />
      {/* 03E. Cofre Blindado */}
      <VaultSecuritySection />
      {/* 04. Infraestrutura Hibrida 24h */}
      <VpsHybridInfraSection />
      {/* 05. Para Quem E + Modo Agencia */}
      <AudienceAndAgencySection />
      {/* 06. Saidas Reais (usa automaticamente as artes de public/images/partners/silvana/) */}
      <UnifiedStudioOutputsSection />
      {/* 07. Cockpit Por Dentro (usa as artes da Silvana) */}
      <InsideCockpitSimulator />
      {/* 08. Os 15 Especialistas */}
      <CriativosSquadBento />
      {/* 09. Comando 24h via WhatsApp (usa as artes da Silvana) */}
      <WhatsAppApprovalSimulator />
      {/* 10. Setup em 1 Minuto */}
      <HowToInstall60sSection />
      {/* 11A. Calculadora de Economia Anual */}
      <RoiCalculatorSection />
      {/* 11B. Planos Oficiais (usa automaticamente os links de checkout da Silvana) */}
      <OfficialOfferSection />
      {/* 11C. Garantia Blindada de 7 Dias */}
      <GuaranteeSection />
      {/* 11D. Secao Exclusiva da Partner Oficial Silvana Rosa */}
      <SilvanaPartnerBioSection />
      {/* 12. Perguntas Frequentes */}
      <FaqSection />
    </SalesPageShell>
  );
};
