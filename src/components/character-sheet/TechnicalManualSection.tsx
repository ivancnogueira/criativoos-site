import React from "react";
import { ArrowRight, BookOpen, Cpu, Layers } from "lucide-react";
import { SLOT_CONFIGS, UI_COPY, type SheetLang } from "./characterSheetData";

interface TechnicalManualSectionProps {
  lang: SheetLang;
}

const GRID_ASCII_MAP = `+------------------------+--------------+---------+---------+
|                        | 2. PERFIL D. | 4. 3/4  | 5. C.   |
|  1. BUSTO FRENTE       | (4:3)        | (9:16)  | FRENTE  |
|  ANCORA MASTER (3:4)   | 1760 x 2100  | 1200x   | 1200x   |
|                        +--------------+ 2100    | 2100    |
|  3320 x 4240 px        | 3. PERFIL E. +---------+---------+
|                        | (4:3)        | 6. C.   | 7. C.   |
|                        | 1760 x 2100  | PERFIL  | COSTAS  |
+------------------------+--------------+---------+---------+
                  CANVAS NATIVO 16:9: 7680 x 4320 px`;

export const TechnicalManualSection: React.FC<TechnicalManualSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang];

  return (
    <section className="bg-[#07080c] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl border border-white/[0.08] bg-[#0d0f17] p-6 shadow-2xl sm:p-10">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#b9fc01]">
              <BookOpen className="h-3.5 w-3.5" />
              {copy.manualBadge}
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {copy.manualTitle}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
              {copy.manualSubtitle}
            </p>
          </div>

          {/* Tabela tecnica das 7 tomadas */}
          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#121521]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#161a29] font-mono text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3.5">{copy.manualColSlot}</th>
                  <th className="px-4 py-3.5">{copy.manualColRatio}</th>
                  <th className="px-4 py-3.5">{copy.manualColRes}</th>
                  <th className="px-4 py-3.5">{copy.manualColGoal}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {SLOT_CONFIGS.map((slot) => (
                  <tr key={slot.index} className="transition hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-semibold text-white">
                      {slot.titles[lang]}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-xs text-[#b9fc01]">
                        {slot.ratioLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-300">
                      {slot.rect8K.w} x {slot.rect8K.h} px
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">
                      {slot.manualSummary[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Diagrama ASCII + Explicacao */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#090b11] p-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                <Layers className="h-4 w-4 text-[#b9fc01]" />
                <span>{copy.manualDiagramTitle}</span>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-white/[0.06] bg-black/50 p-4 font-mono text-[11px] leading-relaxed text-[#b9fc01]">
                {GRID_ASCII_MAP}
              </pre>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121521] p-6">
              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                  <Cpu className="h-4 w-4" />
                  <span>{copy.manualWhyTitle}</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">{copy.manualWhyP1}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{copy.manualWhyP2}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#b9fc01]/25 bg-[#b9fc01]/5 p-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#b9fc01]">
                    CriativoOS
                  </p>
                  <p className="text-xs text-slate-300">
                    Use essa folha 8K como ancora fixa dos 15 Criativos de IA no seu computador.
                  </p>
                </div>
                <a
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#b9fc01] px-4 py-2 text-xs font-bold text-[#07080c] transition hover:brightness-105"
                >
                  <span>Conhecer CriativoOS</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
