import React from "react";
import { ArrowRight, Award, BadgeCheck, Briefcase, Layers, Rocket, Users } from "lucide-react";
import { BorderGlow } from "../fx/BorderGlow";

interface BioMetricSpec {
  value: string;
  label: string;
  icon: React.FC<{ className?: string }>;
}

const SILVANA_METRICS: readonly BioMetricSpec[] = [
  {
    value: "+25",
    label: "Especialistas que já estruturaram seu negócio",
    icon: Briefcase,
  },
  {
    value: "+8",
    label: "Anos atuando e lançando no mercado digital",
    icon: Rocket,
  },
  {
    value: "+R$10M",
    label: "Gerados em lançamentos ao lado de clientes",
    icon: Layers,
  },
  {
    value: "+1.000",
    label: "Mentorados e consultores formados",
    icon: Users,
  },
];

/**
 * Secao exclusiva da pagina de vendas da Partner Oficial Silvana Rosa.
 * Construida 100% no Design System CriativoOS (Dark Obsidian + Volt #B9FC01 + BorderGlow).
 */
export const SilvanaPartnerBioSection: React.FC = () => {
  return (
    <section
      id="partner-silvana"
      className="relative overflow-x-clip border-t border-white/[0.06] bg-[#06080D] py-20 lg:py-24"
    >
      {/* Feixe radial sutil no padrao visual do CriativoOS */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-[460px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B9FC01]/[0.07] blur-[150px]" />

      <div className="relative w-full px-4 sm:px-6 md:px-10 xl:px-16">
        <BorderGlow
          backgroundColor="rgba(11, 14, 21, 0.94)"
          colors={["#B9FC01", "#10b981", "#38bdf8"]}
          borderRadius={30}
          innerClassName="!p-6 sm:!p-10 lg:!p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center xl:gap-14">
            {/* Coluna Esquerda: Retrato Editorial Silvana Rosa */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[440px] overflow-hidden rounded-[2rem] border border-[#B9FC01]/35 bg-[#050608] p-2.5 shadow-[0_28px_75px_rgba(0,0,0,0.82),0_0_40px_rgba(185,252,1,0.1)]">
                <img
                  src="/images/partners/silvana/bio-silvana-rosa.webp"
                  alt="Silvana Rosa, Partner Oficial CriativoOS"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
                />

                {/* Barra HUD inferior discreta no estilo do sistema */}
                <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#050608]/92 px-4 py-3 backdrop-blur-xl">
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-extrabold text-white sm:text-base">
                      Silvana Rosa
                    </div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#B9FC01] sm:text-[11px]">
                      Partner Oficial CriativoOS
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#B9FC01]/40 bg-[#B9FC01]/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#B9FC01]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Partner
                  </span>
                </div>
              </div>
            </div>

            {/* Coluna Direita: Bio & Posicionamento de Execucao */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#B9FC01]/35 bg-[#B9FC01]/10 px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#B9FC01]">
                <Award className="h-3.5 w-3.5" />
                // PARTNER OFICIAL CRIATIVOOS · QUEM VAI TE GUIAR
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] text-white sm:text-5xl">
                Sem palco.{" "}
                <span className="text-[#B9FC01]">Só execução.</span>
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                <p>
                  Antes do digital, trabalhei como{" "}
                  <strong className="text-white">gestora de logística</strong>,
                  um ambiente onde planejamento sem execução simplesmente não
                  existe. Foi ali que entendi que resultado é uma questão de
                  operação, não de intenção.
                </p>

                <p>
                  Em 2017 migrei para o mercado digital. Desde então, estruturei{" "}
                  <strong className="text-white">+25 negócios digitais</strong>{" "}
                  do zero, trabalhando ao lado de especialistas de diferentes
                  nichos para transformar conhecimento técnico em mentorias,
                  programas e ofertas que realmente vendem.
                </p>

                <p>
                  Participei de lançamentos com grandes players, construí uma
                  consultoria e palestrei no Brasil e no exterior. O que mais me
                  move é sentar ao lado do especialista e{" "}
                  <strong className="text-white">
                    construir a operação junto
                  </strong>
                  . Sem promessas milagrosas. Sem atalhos.
                </p>

                <p className="rounded-2xl border border-[#B9FC01]/25 bg-[#B9FC01]/[0.06] px-4 py-3.5 text-slate-200">
                  É exatamente essa visão de operação prática que trago como{" "}
                  <strong className="text-[#B9FC01]">
                    Partner Oficial CriativoOS
                  </strong>
                  : colocar uma estrutura real de execução no seu computador
                  para você produzir, automatizar e escalar sua marca com
                  consistência.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#planos"
                  className="inline-flex items-center gap-2 bg-[#B9FC01] px-6 py-3 font-mono text-xs font-black uppercase tracking-wider text-[#050608] shadow-[0_0_28px_rgba(185,252,1,0.35)] transition hover:bg-[#d2ff4d]"
                  style={{
                    clipPath:
                      "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)",
                  }}
                >
                  Ativar CriativoOS Agora <ArrowRight className="h-4 w-4" />
                </a>

                <span className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-[11px] font-semibold text-slate-300">
                  Operação real · Sem promessas milagrosas
                </span>
              </div>
            </div>
          </div>

          {/* 4 Cards de Metricas Comprovadas */}
          <div className="mt-10 grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {SILVANA_METRICS.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.value}
                  className="group rounded-2xl border border-white/10 bg-[#070A10]/95 p-5 transition duration-300 hover:border-[#B9FC01]/45 hover:bg-[#0B1016]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-3xl font-black tracking-tight text-[#B9FC01] sm:text-4xl">
                      {metric.value}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#B9FC01]/25 bg-[#B9FC01]/10 text-[#B9FC01]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {metric.label}
                  </p>
                </div>
              );
            })}
          </div>
        </BorderGlow>
      </div>
    </section>
  );
};
