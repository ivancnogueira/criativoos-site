import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  KeyRound,
  Laptop,
  Mail,
  Terminal,
  Users,
} from "lucide-react";
import { CriativoSymbol } from "../components/brand/CriativoSymbol";
import {
  CRIATIVOOS_RELEASE,
  WORKSHOP_LINKS,
} from "../config/campaignLinks";

interface ReleaseAssetLink {
  filename: string;
  url: string;
}

interface DynamicReleaseState {
  version: string;
  releasePageUrl: string;
  windows: ReleaseAssetLink;
  macDmg: ReleaseAssetLink;
  linuxAppImage: ReleaseAssetLink;
}

const INITIAL_RELEASE: DynamicReleaseState = {
  version: CRIATIVOOS_RELEASE.version,
  releasePageUrl: CRIATIVOOS_RELEASE.releasePageUrl,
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

export const WorkshopThankYouPage: React.FC = () => {
  const [release, setRelease] = useState<DynamicReleaseState>(INITIAL_RELEASE);

  useEffect(() => {
    let active = true;
    fetch("/api/release/latest")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || !data.version) return;
        setRelease({
          version: data.version || INITIAL_RELEASE.version,
          releasePageUrl: data.releasePageUrl || INITIAL_RELEASE.releasePageUrl,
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
  }, []);

  return (
    <div className="min-h-screen bg-[#07080c] text-[#f8fafc]">
      <header className="border-b border-white/10 bg-[#0d0f17]/90 px-5 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white">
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
            INSCRIÇÃO CONFIRMADA · SÁBADO 05/12 ÀS 09H
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <div className="text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b9fc01]/40 bg-[#b9fc01]/12 text-[#b9fc01]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Vaga Confirmada no Workshop CriativoOS!
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-zinc-300 sm:text-lg">
            Siga os 3 passos abaixo agora para entrar no Grupo VIP, preencher sua Ficha Estratégica e já deixar o CriativoOS ativado antes da aula de sábado às 09h00.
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
                Entre no Grupo VIP Oficial dos Alunos
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                O link da sala do Zoom, os avisos de horário e os materiais extras da aula serão enviados exclusivamente por lá.
              </p>
            </div>
            <a
              href={WORKSHOP_LINKS.groupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#31cf76] px-5 py-3 text-sm font-extrabold text-[#07080c] transition hover:brightness-110"
            >
              ENTRAR NO GRUPO VIP
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Passo 2: Ficha do Negocio */}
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
                Responda ao diagnóstico oficial online e baixe seu PDF estratégico pronto para importarmos ao vivo no sábado.
              </p>
            </div>
            <a
              href="/ficha-do-negocio"
              className="volt-button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold"
            >
              PREENCHER MINHA FICHA
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Passo 3: E-mail + Chave Trial */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#131622] p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-extrabold uppercase text-[#38bdf8]">
                  PASSO 03 · ATIVAÇÃO
                </span>
                <KeyRound className="h-5 w-5 text-[#38bdf8]" />
              </div>
              <h2 className="mt-3 font-display text-xl font-extrabold text-white">
                Confira sua Chave Trial de 7 dias no E-mail
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Enviamos sua chave começando com <code className="text-[#b9fc01]">CRIA-IND-...</code> para o e-mail da compra. Confira também Spam ou Promoções!
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 font-mono text-xs text-zinc-300">
              <Mail className="h-4 w-4 shrink-0 text-[#38bdf8]" />
              <span>Use o mesmo e-mail ao ativar o app</span>
            </div>
          </div>
        </div>

        {/* Downloads Diretos */}
        <section className="mt-10 rounded-3xl border border-white/10 bg-[#0d0f17] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-xs font-bold uppercase text-[#b9fc01]">
                DOWNLOAD OFICIAL · {release.version}
              </div>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white">
                Baixe o Instalador do CriativoOS para Seu Computador
              </h2>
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

        {/* Checklist Pre-Voo */}
        <section className="mt-8 rounded-3xl border border-white/10 bg-[#131622]/70 p-6 sm:p-8">
          <h3 className="font-display text-xl font-extrabold text-white">
            Checklist Pré-Voo para Sábado (08h50 no Zoom)
          </h3>
          <ul className="mt-4 grid gap-3 text-sm text-zinc-300 sm:grid-cols-2 sm:text-base">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
              <span>Separe 1 pasta com 3 a 5 fotos suas + o seu logotipo em PNG.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
              <span>Gere o PDF da sua Ficha Estratégica em /ficha-do-negocio antes da aula.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
              <span>Instale o CriativoOS e selecione uma das 10 IAs gratuitas inclusas.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
              <span>Entre na sala pelo computador às 08h50 (começamos às 09h00 em ponto).</span>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default WorkshopThankYouPage;
