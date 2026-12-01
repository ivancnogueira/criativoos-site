import React from "react";
import { SUPPORT_CENTER_URL } from "../../config/campaignLinks";
import { useSiteVariant } from "../../context/SiteVariantContext";

export const Footer: React.FC = () => {
  const variant = useSiteVariant();
  const externalBase = variant.footer.externalBaseUrl?.replace(/\/+$/, "") || "";
  const changelogHref = externalBase ? `${externalBase}/changelog` : "/changelog";
  const supportHref = externalBase ? `${externalBase}${SUPPORT_CENTER_URL}` : SUPPORT_CENTER_URL;
  const externalLinkProps = externalBase
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <footer className="border-t border-white/[0.08] bg-[#050608] py-12">
      <div className="flex w-full flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 md:px-10 xl:px-16">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo-criativoos-dark.svg"
              alt="CriativoOS"
              className="h-6 w-auto"
            />
            {variant.coBranding.enabled && (
              <>
                <span className="h-4 w-px bg-white/15" aria-hidden="true" />
                {variant.coBranding.profileUrl ? (
                  <a
                    href={variant.coBranding.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-semibold text-slate-300 transition hover:text-[#B9FC01]"
                  >
                    <span className="text-slate-500">{variant.coBranding.prefix}: </span>
                    <span className="text-[#B9FC01]">{variant.coBranding.label}</span>
                  </a>
                ) : (
                  <span className="font-mono text-xs font-semibold text-slate-300">
                    <span className="text-slate-500">{variant.coBranding.prefix}: </span>
                    <span className="text-[#B9FC01]">{variant.coBranding.label}</span>
                  </span>
                )}
              </>
            )}
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} CriativoOS
            {variant.coBranding.enabled
              ? ` · Edição Oficial ${variant.coBranding.prefix}: ${variant.coBranding.label}.`
              : "."}{" "}
            Todos os direitos reservados.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-400">
          <a href="/#motor-computador" className="hover:text-[#B9FC01]">
            Operador de PC
          </a>
          <a href="/#infra-vps" className="hover:text-[#B9FC01]">
            PC + Nuvem 24h
          </a>
          <a href="/#para-quem-e" className="hover:text-[#B9FC01]">
            Agências &amp; Empresas
          </a>
          <a href="/#equipe" className="hover:text-[#B9FC01]">
            Os 15 Criativos
          </a>
          <a href="/#planos" className="hover:text-[#B9FC01]">
            Planos Oficiais
          </a>
          {variant.footer.showChangelogLink && (
            <a
              href={changelogHref}
              {...externalLinkProps}
              className="hover:text-[#B9FC01]"
            >
              Changelog
            </a>
          )}
          {variant.footer.showSupportLink && (
            <a
              href={supportHref}
              {...externalLinkProps}
              className="hover:text-[#B9FC01]"
            >
              Central de Suporte
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};
