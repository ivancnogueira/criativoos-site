import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
  Unlock,
} from "lucide-react";
import {
  WORKSHOP_DELIVERABLES,
  type WorkshopDeliverableItem,
} from "../data/workshopDeliverablesData";

const STORAGE_KEY = "criativoos_workshop_unlocked_v1";

type UnlockedMap = Record<string, boolean>;
type InputMap = Record<string, string>;
type ErrorMap = Record<string, string>;

function loadStoredUnlocked(): UnlockedMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as UnlockedMap;
    }
  } catch {
    // Storage opcional
  }
  return {};
}

function normalizePassword(value: string): string {
  return value.trim().replace(/\s+/g, "").toUpperCase();
}

export const WorkshopDeliverablesPage: React.FC = () => {
  const [unlockedMap, setUnlockedMap] = useState<UnlockedMap>(() => loadStoredUnlocked());
  const [inputs, setInputs] = useState<InputMap>({});
  const [errors, setErrors] = useState<ErrorMap>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(unlockedMap));
    } catch {
      // Storage opcional
    }
  }, [unlockedMap]);

  const unlockedCount = WORKSHOP_DELIVERABLES.filter((d) => Boolean(unlockedMap[d.id])).length;

  const handleUnlock = (item: WorkshopDeliverableItem, event: React.FormEvent) => {
    event.preventDefault();
    const typed = normalizePassword(inputs[item.id] ?? "");
    const expected = normalizePassword(item.password);

    if (!typed) {
      setErrors((prev) => ({
        ...prev,
        [item.id]: "Digite a senha exibida na tela durante o Workshop.",
      }));
      return;
    }

    if (typed !== expected) {
      setErrors((prev) => ({
        ...prev,
        [item.id]: "Senha incorreta para este material. Confira as letras e números exibidos no slide.",
      }));
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
    setUnlockedMap((prev) => ({
      ...prev,
      [item.id]: true,
    }));
  };

  return (
    <div className="min-h-screen bg-[#07080c] text-[#f8fafc]">
      <header className="border-b border-white/10 bg-[#0d0f17]/90 px-5 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href="/workshop"
              className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Workshop
            </a>
            <img
              src="/logo-criativoos-dark.svg"
              alt="CriativoOS"
              className="h-6 w-auto"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase text-[#b9fc01]">
              {unlockedCount} / {WORKSHOP_DELIVERABLES.length} DESBLOQUEADOS
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#b9fc01]">
            <KeyRound className="h-4 w-4" />
            COFRE OFICIAL DE ENTREGÁVEIS · AO VIVO
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Baixe os 3 Materiais Exclusivos do{" "}
            <span className="text-[#b9fc01]">Workshop CriativoOS</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            Cada material é liberado ao vivo em um momento específico dos 3 Atos. Assim que a senha aparecer no telão, digite abaixo no card correspondente para liberar seu download em PDF na hora.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {WORKSHOP_DELIVERABLES.map((item) => {
            const isUnlocked = Boolean(unlockedMap[item.id]);
            const errorMsg = errors[item.id];
            const isSurprise = Boolean(item.isSurprise);

            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition sm:p-7 ${
                  isUnlocked
                    ? "border-[#31cf76]/60 bg-[#0d1712] shadow-[0_0_40px_rgba(49,207,118,0.12)]"
                    : isSurprise
                    ? "border-[#b9fc01]/55 bg-[#12170d] shadow-[0_0_40px_rgba(185,252,1,0.1)]"
                    : "border-white/15 bg-[#10131b]"
                }`}
              >
                <div>
                  {/* Topo do Card */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
                          isUnlocked
                            ? "bg-[#31cf76]/20 text-[#31cf76]"
                            : isSurprise
                            ? "bg-[#b9fc01] text-[#050608]"
                            : "bg-white/10 text-[#b9fc01]"
                        }`}
                      >
                        {item.orderLabel}
                      </span>
                      <div className="mt-2 font-mono text-[11px] font-bold uppercase text-zinc-400">
                        {item.actBadge}
                      </div>
                    </div>

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${
                        isUnlocked
                          ? "border-[#31cf76]/40 bg-[#31cf76]/15 text-[#31cf76]"
                          : "border-white/15 bg-black/40 text-zinc-300"
                      }`}
                    >
                      {isUnlocked ? (
                        <Unlock className="h-5 w-5" />
                      ) : isSurprise ? (
                        <Sparkles className="h-5 w-5 text-[#b9fc01]" />
                      ) : (
                        <Lock className="h-5 w-5" />
                      )}
                    </div>
                  </div>

                  {/* Preview visual com avatar real */}
                  <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#080a10] p-3.5">
                    <img
                      src={item.avatar}
                      alt={item.title}
                      className="h-16 w-16 shrink-0 rounded-xl bg-black/50 object-contain p-1"
                    />
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#b9fc01]">
                        <FileText className="h-3.5 w-3.5" />
                        {item.fileLabel}
                      </div>
                      <h2 className="mt-1 font-display text-lg font-extrabold leading-snug text-white">
                        {item.title}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs font-medium text-zinc-200">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Area de Senha ou Download Liberado */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  {isUnlocked ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 rounded-xl border border-[#31cf76]/35 bg-[#31cf76]/10 px-3.5 py-2.5 text-xs font-bold text-[#31cf76]">
                        <ShieldCheck className="h-4 w-4 shrink-0" />
                        <span>Material desbloqueado com sucesso!</span>
                      </div>

                      <a
                        href={item.pdfHref}
                        download={item.fileName}
                        className="volt-button inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-extrabold"
                      >
                        <Download className="h-4 w-4" />
                        Baixar PDF Agora
                      </a>

                      <a
                        href={item.pdfHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold text-zinc-200 transition hover:bg-white/10"
                      >
                        Abrir no navegador
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ) : (
                    <form onSubmit={(e) => handleUnlock(item, e)} className="space-y-3">
                      <div className="text-[11px] font-medium text-zinc-400">{item.hint}</div>

                      <div className="flex flex-col gap-2.5">
                        <label htmlFor={`pwd-${item.id}`} className="sr-only">
                          Senha do material {item.title}
                        </label>
                        <input
                          id={`pwd-${item.id}`}
                          type="text"
                          autoComplete="off"
                          spellCheck={false}
                          value={inputs[item.id] ?? ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setInputs((prev) => ({ ...prev, [item.id]: val }));
                            if (errors[item.id]) {
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next[item.id];
                                return next;
                              });
                            }
                          }}
                          placeholder="Digite a senha revelada na aula"
                          className="w-full rounded-xl border border-white/15 bg-black/55 px-4 py-3 font-mono text-sm font-bold uppercase tracking-wider text-white placeholder:font-sans placeholder:text-xs placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-zinc-500 focus:border-[#b9fc01] focus:outline-none"
                        />

                        {errorMsg && (
                          <p className="text-xs font-semibold text-red-400">{errorMsg}</p>
                        )}

                        <button
                          type="submit"
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                            isSurprise
                              ? "bg-[#b9fc01] text-[#050608] hover:brightness-105"
                              : "border border-[#b9fc01]/50 bg-[#b9fc01]/15 text-[#b9fc01] hover:bg-[#b9fc01] hover:text-[#050608]"
                          }`}
                        >
                          <Unlock className="h-4 w-4" />
                          Desbloquear PDF
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Rodape util para o aluno durante o workshop */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/12 bg-[#10131b] px-6 py-5">
          <div>
            <div className="font-mono text-xs font-extrabold uppercase text-[#b9fc01]">
              APOIO À PRÁTICA DO WORKSHOP
            </div>
            <p className="mt-1 text-sm text-zinc-300">
              Se você ainda não preencheu os dados da sua marca ou do seu cliente, abra a Ficha Estratégica em PDF para acompanhar o 2º Ato.
            </p>
          </div>
          <a
            href="/ficha-do-negocio"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-sm font-bold text-white transition hover:border-[#b9fc01]/50 hover:text-[#b9fc01]"
          >
            Abrir Ficha do Negócio
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </main>
    </div>
  );
};
