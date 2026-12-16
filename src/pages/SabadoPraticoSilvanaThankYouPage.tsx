import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Laptop,
  Terminal,
  Users,
} from "lucide-react";
import { CriativoSymbol } from "../components/brand/CriativoSymbol";
import { CRIATIVOOS_RELEASE, SILVANA_EVENT_LINKS } from "../config/campaignLinks";
import { useSiteVariant } from "../context/SiteVariantContext";

interface ReleaseAssetLink {
  filename: string;
  url: string;
}

interface DynamicReleaseState {
  version: string;
  windows: ReleaseAssetLink;
  macDmg: ReleaseAssetLink;
  linuxAppImage: ReleaseAssetLink;
}

const INITIAL_RELEASE: DynamicReleaseState = {
  version: CRIATIVOOS_RELEASE.version,
  windows: {
    filename: CRIATIVOOS_RELEASE.windowsFilename,
    url: CRIATIVOOS_RELEASE.windowsUrl,
  },
  macDmg: {
    filename: CRIATIVOOS_RELEASE.macDmgFilename,
    url: CRIATIVOOS_RELEASE.macDmgUrl,
  },
  linuxAppImage: {
    filename: CRIATIVOOS_RELEASE.linuxAppImageFilename,
    url: CRIATIVOOS_RELEASE.linuxAppImageUrl,
  },
};

export const SabadoPraticoSilvanaThankYouPage: React.FC = () => {
  const variant = useSiteVariant();
  const [release, setRelease] = useState<DynamicReleaseState>(INITIAL_RELEASE);

  const isSilvanaBrand = variant.id === "silvana" || variant.id === "official";
  const partnerLabel = isSilvanaBrand
    ? "Silvana Rosa"
    : variant.coBranding.label || "Partner Oficial";

  const fichaHref = variant.salesPageOnly
    ? `${variant.officialBaseUrl.replace(/\/+$/, "")}/ficha-do-negocio`
    : SILVANA_EVENT_LINKS.fichaUrl;

  useEffect(() => {
    let active = true;
    const apiBase = variant.salesPageOnly
      ? variant.officialBaseUrl.replace(/\/+$/, "")
      : "";

    fetch(`${apiBase}/api/release/latest`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !data.version) return;
        setRelease({
          version: data.version || INITIAL_RELEASE.version,
          windows: data.windows?.url ? data.windows : INITIAL_RELEASE.windows,
          macDmg: data.macDmg?.url ? data.macDmg : INITIAL_RELEASE.macDmg,
          linuxAppImage: data.linuxAppImage?.url
            ? data.linuxAppImage
            : INITIAL_RELEASE.linuxAppImage,
        });
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [variant]);

  return (
    <div className="min-h-screen bg-[#07080c] text-[#f8fafc] selection:bg-[#b9fc01] selection:text-[#07080c]">
      <header className="border-b border-white/10 bg-[#0d0f17]/90 px-5 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Início
            </a>
            <img
              src="/logo-criativoos-dark.svg"
              alt="CriativoOS"
              className="h-6 w-auto"
            />
          </div>
          <span className="rounded-full border border-[#31cf76]/40 bg-[#31cf76]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-[#31cf76]">
            Vaga Confirmada · {partnerLabel} + CriativoOS
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <div className="text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b9fc01]/40 bg-[#b9fc01]/12 text-[#b9fc01]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Inscrição Confirmada no Sábado Prático!
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-zinc-300 sm:text-lg">
            Siga os 3 passos abaixo agora para entrar no Grupo VIP, preencher a Ficha Estratégica da sua marca e deixar tudo pronto para a nossa Pré-Live de Sexta (19h30) e Manhã Prática de Sábado (09h00).
          </p>
        </div>

        {/* 3 Passos Imediatos */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Passo 1: Grupo VIP */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-[#31cf76]/60 bg-[#0f1913] p-6 shadow-[0_0_35px_rgba(49,207,118,0.12)]">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-extrabold uppercase text-[#31cf76]">
                  PASSO 01 · OBRIGATÓRIO
                </span>
                <Users className="h-5 w-5 text-[#31cf76]" />
              </div>
              <h2 className="mt-3 font-display text-xl font-extrabold text-white">
                Entre no Grupo VIP da Turma no WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Os links do Zoom da Pré-Live de Sexta (19h30) e do Sábado Prático (09h00), além dos avisos e suporte rápido, serão enviados lá dentro.
              </p>
            </div>
            <a
              href={SILVANA_EVENT_LINKS.groupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#31cf76] px-5 py-3 text-sm font-extrabold text-[#07080c] transition hover:brightness-110"
            >
              ENTRAR NO GRUPO VIP
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Passo 2: Ficha Estrategica do Negocio */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#b9fc01]/50 bg-[#13180e] p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-extrabold uppercase text-[#b9fc01]">
                  PASSO 02 · 5 MINUTOS
                </span>
                <FileText className="h-5 w-5 text-[#b9fc01]" />
              </div>
              <h2 className="mt-3 font-display text-xl font-extrabold text-white">
                Preencha sua Ficha Estratégica do Negócio
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Responda ao diagnóstico online em 5 minutos para gerar o PDF oficial com a voz, oferta e público da sua marca.
              </p>
            </div>
            <a
              href={fichaHref}
              target={variant.salesPageOnly ? "_blank" : undefined}
              rel={variant.salesPageOnly ? "noopener noreferrer" : undefined}
              className="volt-button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold"
            >
              PREENCHER MINHA FICHA
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Passo 3: Pasta + Horarios */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#131622] p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-extrabold uppercase text-[#38bdf8]">
                  PASSO 03 · PREPARAÇÃO
                </span>
                <FolderOpen className="h-5 w-5 text-[#38bdf8]" />
              </div>
              <h2 className="mt-3 font-display text-xl font-extrabold text-white">
                Separe 5 Fotos + Logotipo e Anote os Horários
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Deixe 5 fotos suas nítidas + seu logo em uma pasta no computador e confira seu e-mail com a chave do Passe Livre 96h 100% liberado.
              </p>
            </div>
            <div className="mt-6 space-y-1.5 rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-mono text-xs text-zinc-200">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 shrink-0 text-[#b9fc01]" />
                <span>Sexta 19h30: Pré-Live Instalação</span>
              </div>
              <div className="pl-6 text-zinc-400">
                Sábado 09h00: Manhã Prática Ao Vivo
              </div>
            </div>
          </div>
        </div>

        {/* Downloads Diretos */}
        <section className="mt-10 rounded-3xl border border-white/10 bg-[#0d0f17] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-xs font-bold uppercase text-[#b9fc01]">
                INSTALADOR OFICIAL · {release.version}
              </div>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
                Baixe o CriativoOS para o Seu Computador
              </h2>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                Se preferir já baixar antes da Pré-Live de Sexta às 19h30, escolha o sistema do seu computador abaixo (Windows, Mac ou Linux).
              </p>
            </div>
            <CriativoSymbol size={28} color="#B9FC01" />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <a
              href={release.windows.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-[#b9fc01]/35 bg-[#13180e] p-4 transition hover:border-[#b9fc01]"
            >
              <div>
                <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                  <Download className="h-4 w-4 text-[#b9fc01]" />
                  Windows (.exe)
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-400">
                  {release.windows.filename}
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#b9fc01]" />
            </a>

            <a
              href={release.macDmg.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#131622] p-4 transition hover:border-[#b9fc01]/60"
            >
              <div>
                <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                  <Laptop className="h-4 w-4 text-[#38bdf8]" />
                  macOS (.dmg)
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-400">
                  {release.macDmg.filename}
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-zinc-400" />
            </a>

            <a
              href={release.linuxAppImage.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#131622] p-4 transition hover:border-[#b9fc01]/60"
            >
              <div>
                <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                  <Terminal className="h-4 w-4 text-[#31cf76]" />
                  Linux (.AppImage)
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-400">
                  {release.linuxAppImage.filename}
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-zinc-400" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SabadoPraticoSilvanaThankYouPage;
