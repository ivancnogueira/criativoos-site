import React, { useState } from "react";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  FileText,
  Layers,
  Lock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  X,
  Zap,
} from "lucide-react";
import { CriativoSymbol } from "../components/brand/CriativoSymbol";
import { BorderGlow } from "../components/fx/BorderGlow";
import { ElectricBorder } from "../components/fx/ElectricBorder";
import { SpecularButton } from "../components/fx/SpecularButton";
import { WHATSAPP_COMMUNITY_URL, WORKSHOP_LINKS } from "../config/campaignLinks";

const WORKSHOP_FAQS = [
  {
    q: "Preciso saber programar ou mexer com código?",
    a: "Não. O CriativoOS é um aplicativo com instalador normal em 2 cliques para Windows, Mac e Linux. Todo o passo a passo da manhã de sábado foi feito para iniciantes e operadores práticos, sem telas pretas nem programação.",
  },
  {
    q: "Vou precisar pagar ChatGPT Plus ou API da OpenAI em dólar para participar?",
    a: "Não. O CriativoOS já vem com 10 Inteligências Artificiais gratuitas inclusas para você rodar na hora sem cadastrar cartão em API por fora. Se já tiver sua conta paga do ChatGPT, Claude, Gemini ou Grok, também pode conectar normalmente.",
  },
  {
    q: "Como recebo o Passe de Teste de 7 dias do CriativoOS?",
    a: "Assim que confirmar sua inscrição no Lote Zero, você recebe automaticamente no e-mail o link do instalador e sua Chave Trial de 7 dias (além do acesso imediato ao Grupo VIP Oficial dos Alunos no WhatsApp).",
  },
  {
    q: "O Workshop serve para quem quer atender clientes como Consultor ou Agência?",
    a: "Sim. Esse é um dos grandes focos do encontro: você verá como preencher a Ficha Estratégica em PDF durante reuniões comerciais e como operar múltiplos clientes em pastas 100% isoladas para cobrar de R$ 1.500 a R$ 3.500 por mês.",
  },
  {
    q: "O evento fica gravado e tem garantia?",
    a: "O encontro acontece ao vivo no sábado (05/12, das 09h às 13h pelo Zoom). Quem quiser a gravação vitalícia e o Mini-Playbook de Consultoria & Agência pode adicionar direto no checkout. Você ainda tem 7 dias de garantia incondicional.",
  },
];

export const WorkshopPage: React.FC = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const hasExternalCheckout =
    WORKSHOP_LINKS.ticketCheckoutUrl && !WORKSHOP_LINKS.ticketCheckoutUrl.startsWith("#");

  return (
    <div className="min-h-screen bg-[#07080c] text-[#f8fafc] selection:bg-[#b9fc01] selection:text-[#07080c]">
      {/* Barra de Aviso Superior */}
      <div className="border-b border-[#b9fc01]/25 bg-[#0d0f17] px-4 py-2.5 text-center font-mono text-xs font-bold text-[#b9fc01] sm:text-sm">
        LOTE ZERO LIBERADO: 100 primeiras vagas por R$ 9,90 | Sábado, 05/12 das 09h às 13h Ao Vivo
      </div>

      {/* Topbar Sticky */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080c]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a href="/" className="flex items-center gap-3 transition hover:opacity-90">
            <img
              src="/logo-criativoos-dark.svg"
              alt="CriativoOS"
              className="h-6 w-auto sm:h-7"
            />
            <span className="hidden rounded-full border border-[#b9fc01]/35 bg-[#b9fc01]/10 px-3 py-0.5 font-mono text-[11px] font-bold uppercase text-[#b9fc01] sm:inline-flex">
              Workshop Ao Vivo
            </span>
          </a>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-xs font-semibold text-zinc-400 md:inline">
              05/12 · 09h às 13h · Zoom
            </span>
            <a
              href={hasExternalCheckout ? WORKSHOP_LINKS.ticketCheckoutUrl : "#oferta-lote-zero"}
              target={hasExternalCheckout ? "_blank" : undefined}
              rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
              className="volt-button inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide sm:text-sm"
            >
              Garantir Lote Zero (R$ 9,90)
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-20 pt-14 sm:pt-20">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(185,252,1,0.14)_0%,rgba(0,49,204,0.12)_45%,transparent_72%)] blur-3xl" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#b9fc01]/35 bg-[#131622]/90 px-4 py-1.5 font-mono text-xs font-bold text-zinc-200 backdrop-blur-md">
            <CriativoSymbol size={16} color="#B9FC01" />
            <span className="text-[#b9fc01]">05 de Dezembro (Sábado)</span>
            <span className="text-zinc-500">·</span>
            <span>09h às 13h (1 Manhã Prática)</span>
            <span className="text-zinc-500">·</span>
            <span>Ao Vivo no Zoom</span>
            <span className="text-zinc-500">·</span>
            <span className="text-[#31cf76]">Passe 7 Dias Incluso</span>
          </div>

          <h1 className="mt-7 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Saia de <span className="text-[#b9fc01]">"Babá da IA"</span> e coloque uma{" "}
            <span className="text-[#b9fc01]">Equipe de IA</span> operando no seu PC (ou faturando como Agência) em 1 única manhã.
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-xl">
            Neste sábado, ao vivo, você vai aprender a criar seu próprio agente do zero, estruturar a{" "}
            <strong className="text-white">Ficha Estratégica do seu negócio</strong>, gerar sua 1ª campanha aprovada pelo WhatsApp e levar{" "}
            <strong className="text-[#b9fc01]">7 dias de acesso prático ao CriativoOS</strong> no seu computador com{" "}
            <strong className="text-white">10 IAs gratuitas inclusas</strong>.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4">
            <SpecularButton
              href={hasExternalCheckout ? WORKSHOP_LINKS.ticketCheckoutUrl : "#oferta-lote-zero"}
              target={hasExternalCheckout ? "_blank" : undefined}
              rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
              variant="volt"
              size="lg"
            >
              <span>GARANTIR MINHA VAGA NO LOTE ZERO (R$ 9,90)</span>
              <ArrowRight className="h-5 w-5" />
            </SpecularButton>

            <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#b9fc01]" />
                Acesso imediato ao Grupo VIP
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#b9fc01]" />
                Chave Trial de 7 dias no e-mail
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#31cf76]" />
                Garantia incondicional de 7 dias
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* O Inimigo Comum: Baba da IA */}
      <section className="border-b border-white/10 bg-[#0d0f17]/70 px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#b9fc01]">
              O PROBLEMA REAL
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Por que você usa IA todos os dias e continua sem tempo?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-red-500/30 bg-[#161013] p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-500/15 px-3.5 py-1 font-mono text-xs font-bold text-red-400">
                <X className="h-4 w-4" />
                MODO "BABÁ DA IA" (JEITO ANTIGO)
              </div>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                Você abre o ChatGPT, escreve o prompt, corrige o texto genérico, copia para o Canva, caça uma imagem sem seu rosto, salva na pasta e atualiza planilha na mão.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-zinc-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>O trabalho pesado continua 100% nas suas costas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>Gasta centenas de reais em assinaturas em dólar que travam créditos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>Impossível escalar vários clientes sem misturar contexto e identidade</span>
                </li>
              </ul>
            </div>

            <BorderGlow
              backgroundColor="rgba(16, 22, 14, 0.94)"
              colors={["#B9FC01", "#31cf76", "#38bdf8"]}
              borderRadius={24}
              innerClassName="flex h-full flex-col justify-between !p-7 sm:!p-9"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#b9fc01]/15 px-3.5 py-1 font-mono text-xs font-bold text-[#b9fc01]">
                  <Check className="h-4 w-4" />
                  SISTEMA OPERACIONAL AUTÔNOMO NO PC
                </div>
                <p className="mt-4 text-base leading-relaxed text-zinc-200">
                  No Workshop de 1 manhã você inverte o jogo na sua própria máquina: sem programação, sem tela preta e sem depender de API cara por fora.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-zinc-100 sm:text-base">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                    <span>Agente lê a ficha da marca, pesquisa concorrente e cria com sua voz</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                    <span>Opera pastas locais, planilhas e +253 apps com segurança</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                    <span>Você recebe a prévia no celular e responde 1 no WhatsApp para aprovar</span>
                  </li>
                </ul>
              </div>
            </BorderGlow>
          </div>
        </div>
      </section>

      {/* Duplo Publico: Negocio Proprio + Consultores e Agencias */}
      <section className="border-b border-white/10 px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#b9fc01]">
              DUPLA OPORTUNIDADE PARA 2027
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Para Quem É Este Workshop Ao Vivo?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/15 bg-[#131622] p-7 sm:p-9">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#38bdf8]/15 text-[#38bdf8]">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                Donos de Negócio, Especialistas &amp; Criadores
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-zinc-300 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <span>Parar de perder horas criando posts e operando tarefas manuais soltas.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <span>Ter posicionamento, Ficha Estratégica e campanhas com consistência.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <span>Aprovar demandas do próprio negócio direto pelo WhatsApp com o número 1.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-[#b9fc01]/70 bg-[#12180e] p-7 shadow-[0_0_45px_rgba(185,252,1,0.12)] sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#b9fc01]/15 text-[#b9fc01]">
                  <Briefcase className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-[#b9fc01] px-3 py-1 font-mono text-[11px] font-extrabold uppercase text-[#07080c]">
                  ESCALA B2B · MODO AGÊNCIA
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                Social Medias, Consultores, Gestores &amp; Agências
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-zinc-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#b9fc01]" />
                  <span>Atender múltiplos clientes em pastas 100% isoladas sem aumentar equipe.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#b9fc01]" />
                  <span>
                    Aplicar a <strong>Ficha Estratégica em PDF</strong> em reuniões diagnósticas para fechar contratos de <strong>R$ 1.500 a R$ 3.500/mês</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#b9fc01]" />
                  <span>Entregar dossiês executivos, raio-x de concorrência e campanhas com margem altíssima.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* O que voce vai construir e levar */}
      <section className="border-b border-white/10 bg-[#0d0f17]/60 px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#b9fc01]">
              NA PRÁTICA · SÁBADO 09H ÀS 13H
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              O Que Você Vai Construir &amp; Levar Neste Sábado
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Bot,
                title: "1. Um Agente Criado do Zero",
                desc: "Construa ao vivo comigo um Agente de Prospecção e Diagnóstico Comercial para dominar a arquitetura de qualquer agente.",
              },
              {
                icon: FileText,
                title: "2. Ficha Estratégica em PDF",
                desc: "Preencha nossa ferramenta oficial e saia com o Dossiê Executivo do seu negócio (ou para usar em reuniões com clientes).",
              },
              {
                icon: MessageSquare,
                title: "3. 1ª Campanha via WhatsApp",
                desc: "Saia do plano semanal até a primeira arte gerada com a voz da sua marca e aprovada no seu próprio celular.",
              },
              {
                icon: Cpu,
                title: "4. Passe Trial de 7 Dias do CriativoOS",
                desc: "Instalador para Windows, Mac ou Linux com 10 IAs gratuitas já inclusas para você testar sem gastar nada em API.",
              },
              {
                icon: Layers,
                title: "5. Visão Agência & Operação Completa",
                desc: "Veja ao vivo o Operador de PC, +253 apps, Nuvem 24h, Rosto Real, Raio-X Concorrentes, PDFs e Diretores de Reels.",
              },
              {
                icon: Video,
                title: "6. Guia Prático do Aluno",
                desc: "Checklist completo de instalação, rotinas, comandos práticos e acesso à condição exclusiva de aluno no encerramento.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-[#131622] p-6 transition hover:border-[#b9fc01]/45"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#b9fc01]/12 text-[#b9fc01]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secao de Oferta Lote Zero */}
      <section id="oferta-lote-zero" className="border-b border-white/10 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <ElectricBorder color="#B9FC01" borderRadius={28}>
            <div className="rounded-[26px] bg-[#0f1312] p-8 text-center sm:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#b9fc01] px-4 py-1 font-mono text-xs font-extrabold uppercase text-[#07080c]">
                <Clock className="h-3.5 w-3.5" />
                LOTE ZERO · 100 PRIMEIRAS VAGAS
              </span>

              <h2 className="mt-5 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Garanta Seu Ingresso + Passe 7 Dias CriativoOS
              </h2>

              <div className="mt-6 border-y border-white/10 py-6">
                <div className="font-mono text-sm text-zinc-400 line-through">
                  De R$ 97,00 por apenas
                </div>
                <div className="mt-1 flex items-baseline justify-center gap-2 font-display">
                  <span className="text-2xl font-bold text-[#b9fc01]">R$</span>
                  <span className="text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
                    9,90
                  </span>
                </div>
                <div className="mt-2 font-mono text-xs font-semibold text-zinc-300">
                  Pagamento único via Pix ou Cartão · Após 100 vagas vira para R$ 19,90 (Lote 1)
                </div>
              </div>

              <ul className="mx-auto mt-6 max-w-md space-y-2.5 text-left text-sm text-zinc-200 sm:text-base">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                  <span>4 horas ao vivo (Sábado 05/12, 09h às 13h) no Zoom</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                  <span>Passe Trial de 7 dias do CriativoOS + 10 IAs gratuitas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                  <span>Guia Prático do Aluno + Acesso à Ficha Estratégica em PDF</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b9fc01]" />
                  <span>Opcional no checkout: Gravação Vitalícia + Playbook Agência</span>
                </li>
              </ul>

              <div className="mt-8">
                <SpecularButton
                  href={WORKSHOP_LINKS.ticketCheckoutUrl}
                  target={hasExternalCheckout ? "_blank" : undefined}
                  rel={hasExternalCheckout ? "noopener noreferrer" : undefined}
                  variant="volt"
                  size="lg"
                  className="w-full"
                >
                  <span>QUERO GARANTIR MINHA VAGA POR R$ 9,90</span>
                  <ArrowRight className="h-5 w-5" />
                </SpecularButton>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 font-mono text-xs text-zinc-400">
                <ShieldCheck className="h-4 w-4 text-[#31cf76]" />
                <span>7 dias de garantia incondicional. Risco zero.</span>
              </div>
            </div>
          </ElectricBorder>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#b9fc01]">
              DÚVIDAS FREQUENTES
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
              Perguntas Rápidas Antes de Entrar
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {WORKSHOP_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-white/10 bg-[#131622] transition hover:border-white/20"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-base font-bold text-white sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#b9fc01] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/5 px-6 pb-5 pt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050608] px-5 py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            <CriativoSymbol size={16} color="#B9FC01" />
            <span>CriativoOS · Workshop Sua Equipe e Agência de IA</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="hover:text-white">
              Site Oficial
            </a>
            <a href="/ficha-do-negocio" className="hover:text-white">
              Ficha do Negócio
            </a>
            <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
              <Users className="h-3.5 w-3.5" />
              Comunidade
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WorkshopPage;
