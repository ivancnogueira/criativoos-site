import React, { useState } from "react";
import { Download, Loader2, Lock, Mail, Phone, Sparkles, User, X } from "lucide-react";
import { CRIATIVOOS_RELEASE } from "../../config/campaignLinks";

export interface SavedLeadProfile {
  name: string;
  email: string;
  whatsapp: string;
  capturedAt: string;
}

export const LEAD_STORAGE_KEY = "criativoos_folha8k_lead_v1";
export const FOLHA_LEAD_SOURCE_TAG = "folha-de-personagem-8k";

export function readSavedLead(): SavedLeadProfile | null {
  try {
    const raw = window.localStorage.getItem(LEAD_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedLeadProfile>;
    if (
      parsed &&
      typeof parsed.name === "string" &&
      typeof parsed.email === "string" &&
      typeof parsed.whatsapp === "string"
    ) {
      return {
        name: parsed.name,
        email: parsed.email,
        whatsapp: parsed.whatsapp,
        capturedAt: parsed.capturedAt || new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveLeadProfile(profile: SavedLeadProfile): void {
  try {
    window.localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // storage indisponivel em navegacao privada restrita
  }
}

export function readCurrentUtms(): {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
} {
  try {
    const sp = new URLSearchParams(window.location.search);
    return {
      utm_source: sp.get("utm_source"),
      utm_medium: sp.get("utm_medium"),
      utm_campaign: sp.get("utm_campaign"),
    };
  } catch {
    return { utm_source: null, utm_medium: null, utm_campaign: null };
  }
}

interface LeadPostAttemptResult {
  ok: boolean;
  shouldFallback: boolean;
  status: number;
  reason?: string;
}

function resolveDirectLeadEndpoint(): string {
  const envUrl = import.meta.env?.VITE_FOLHA_PERSONAGEM_WEBHOOK_URL;
  if (typeof envUrl === "string" && envUrl.trim().length > 0) {
    return envUrl.trim();
  }
  const painelBase = CRIATIVOOS_RELEASE.painelUrl.replace(/\/+$/, "");
  return `${painelBase}/api/leads/public/${FOLHA_LEAD_SOURCE_TAG}`;
}

async function postLeadJson(
  url: string,
  body: Record<string, unknown>,
  timeoutMs: number
): Promise<LeadPostAttemptResult> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    const isJson = contentType.includes("application/json");

    if (!isJson) {
      return {
        ok: false,
        shouldFallback: true,
        status: res.status,
        reason: `non_json_response:${contentType || "unknown"}`,
      };
    }

    if (res.ok) {
      let data: { ok?: boolean } | null = null;
      try {
        data = (await res.json()) as { ok?: boolean };
      } catch {
        data = null;
      }
      if (data && data.ok === false) {
        return {
          ok: false,
          shouldFallback: false,
          status: res.status,
          reason: "api_returned_ok_false",
        };
      }
      return { ok: true, shouldFallback: false, status: res.status };
    }

    const shouldFallback = res.status === 404 || res.status === 405 || res.status >= 500;
    return {
      ok: false,
      shouldFallback,
      status: res.status,
      reason: `http_${res.status}`,
    };
  } catch (err) {
    const reason = err instanceof Error ? err.message : "network_error";
    return { ok: false, shouldFallback: true, status: 0, reason };
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function dispatchLeadCapture(payload: {
  name: string;
  email: string;
  whatsapp: string;
  asset_label: string;
  lang: string;
  slots_loaded: number;
}): Promise<boolean> {
  const utms = readCurrentUtms();
  const body = {
    ...payload,
    source_tag: FOLHA_LEAD_SOURCE_TAG,
    page_path: window.location.pathname || "/folha-de-personagem",
    ...utms,
    website: "",
  };

  // Em hospedagem Node/Express usa /api/leads/folha-personagem; em SPA estatica (Vite/Hostinger) cai no endpoint publico do painel
  const localAttempt = await postLeadJson("/api/leads/folha-personagem", body, 4000);
  if (localAttempt.ok) return true;
  if (!localAttempt.shouldFallback) {
    console.warn("[Folha8K Lead] Rejeitado pelo endpoint local:", localAttempt);
    return false;
  }

  const directUrl = resolveDirectLeadEndpoint();
  const directAttempt = await postLeadJson(directUrl, body, 6000);
  if (directAttempt.ok) return true;

  console.warn("[Folha8K Lead] Falha ao encaminhar lead ao painel:", {
    url: directUrl,
    ...directAttempt,
  });
  return false;
}

function formatWhatsappMask(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 13);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  return `+${digits.slice(0, 2)} (${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9, 13)}`;
}

interface LeadCaptureDownloadModalProps {
  open: boolean;
  assetLabel: string;
  lang: string;
  slotsLoaded: number;
  onClose: () => void;
  onUnlockedAndExport: () => Promise<void>;
}

export const LeadCaptureDownloadModal: React.FC<LeadCaptureDownloadModalProps> = ({
  open,
  assetLabel,
  lang,
  slotsLoaded,
  onClose,
  onUnlockedAndExport,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanWhatsapp = whatsapp.trim();
    const digits = cleanWhatsapp.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setErrorMsg("Informe seu nome completo.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Informe um e-mail valido.");
      return;
    }
    if (digits.length < 10) {
      setErrorMsg("Informe seu WhatsApp com DDD.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    try {
      await dispatchLeadCapture({
        name: cleanName,
        email: cleanEmail,
        whatsapp: cleanWhatsapp,
        asset_label: assetLabel,
        lang,
        slots_loaded: slotsLoaded,
      });

      saveLeadProfile({
        name: cleanName,
        email: cleanEmail,
        whatsapp: cleanWhatsapp,
        capturedAt: new Date().toISOString(),
      });

      onClose();
      await onUnlockedAndExport();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#0d0f17] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-7">
        <div className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-[#b9fc01]/15 blur-3xl" />

        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          aria-label="Fechar"
          className="absolute right-4 top-4 rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-400 transition hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b9fc01]/30 bg-[#b9fc01]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b9fc01]">
            <Sparkles className="h-3.5 w-3.5" />
            Exportacao 8K Gratuita
          </span>
          <h3
            id="lead-modal-title"
            className="font-display mt-3 text-xl font-bold tracking-tight text-white"
          >
            Liberar Download da Folha 8K Nativa
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
            Preencha seus dados uma unica vez para baixar sua prancha 7680x4320px em WebP
            (Q98) e liberar todas as exportacoes seguintes neste navegador.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
              <User className="h-3.5 w-3.5 text-[#b9fc01]" />
              Nome completo *
            </span>
            <input
              type="text"
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              className="w-full rounded-xl border border-white/10 bg-[#131622] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#b9fc01]"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
              <Mail className="h-3.5 w-3.5 text-[#b9fc01]" />
              Melhor e-mail *
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@empresa.com"
              className="w-full rounded-xl border border-white/10 bg-[#131622] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#b9fc01]"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
              <Phone className="h-3.5 w-3.5 text-[#b9fc01]" />
              WhatsApp com DDD *
            </span>
            <input
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(formatWhatsappMask(e.target.value))}
              placeholder="(11) 99999-9999"
              className="w-full rounded-xl border border-white/10 bg-[#131622] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#b9fc01]"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="specular-btn specular-btn-volt mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-[#07080c] transition disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Liberando e renderizando 8K...</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Baixar Folha 8K Agora</span>
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-slate-500">
            <Lock className="h-3 w-3 text-slate-400" />
            <span>Suas fotos nao saem do navegador. Uso protegido pela LGPD.</span>
          </p>
        </form>
      </div>
    </div>
  );
};
