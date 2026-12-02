import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Instagram,
  Layers,
  Loader2,
  Lock,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { CriativoSymbol } from "../components/brand/CriativoSymbol";
import { AnimatedCircularProgressBar } from "../components/ficha/AnimatedCircularProgressBar";
import { FoldText } from "../components/ficha/FoldText";
import { SpecularButton } from "../components/fx/SpecularButton";
import { gerarFichaNegocioPdf } from "../utils/fichaPdfGenerator";
import type { FichaNegocioDados } from "../utils/fichaTypes";
import { dispararWebhookFicha } from "../utils/fichaWebhook";
import "./FichaDoNegocioPage.css";

const LOCAL_STORAGE_KEY = "criativoos_ficha_negocio_draft_v1";
const LEGACY_STORAGE_KEY = "criativo_ficha_negocio_draft_v2";

const DADOS_INICIAIS: FichaNegocioDados = {
  // Passo Inicial / Lead Capture
  nomeCompleto: "",
  whatsapp: "",
  email: "",
  usuarioInstagram: "",

  // Etapa 1: Fundador
  nomeExibicao: "",
  bioResumo: "",
  historiaOrigem: "",
  superpoder: "",
  naoNegociaveis: "",

  // Etapa 2: Negocio & Posicionamento
  nomeNegocio: "",
  nichoEspecialidade: "",
  formatoAtuacao: "",
  posicionamentoMacro: "",
  crencaCentral: "",
  antiHype: "",

  // Etapa 3: Publicos & Anti-Persona
  publicoPrincipal: "",
  subPublico: "",
  faixaEtariaGenero: "",
  maturidadeCliente: "",
  faturamentoClientes: "",
  antiPersona: "",

  // Etapa 4: Dores, Desejos & Diagnostico
  doresOperacionais: "",
  doresEmocionais: "",
  crencasDiagnostico: "",
  desejoCentral: "",
  principaisObjecoes: "",

  // Etapa 5: Esteira de Ofertas
  produtoEntrada: "",
  produtoPrincipal: "",
  produtoHighTicket: "",
  packsFerramentas: "",
  ativosAutoridade: "",
  mecanismoEntrega: "",
  provasAutoridade: "",
  estrategiaTrafego: "",

  // Etapa 6: Voz & 10 Assuntos
  tomDeVoz: "",
  fraseManifesto: "",
  vocabularioSagrado: "",
  palavrasProibidas: "",
  ctaPreferido: "",
  dezAssuntos: "",

  // Etapa 7: Identidade Visual
  territorioVisual: "Editorial Revista Bloomberg (Alto Contraste & Autoridade)",
  corPrimaria: "#b9fc01",
  corSecundaria: "#0031cc",
  corFundo: "#07080c",
  corTexto: "#f8fafc",
  corAcento: "#38bdf8",
  coresExtras: [],
  tipografiaPreferida: "",
  possuiFotos: "Sim, tenho acervo de fotos profissionais",
  possuiLogo: "Sim, logo pronto em vetor/PNG",
  referenciasEsteticas: "",
  antiPadroesVisuais: "",
};

interface EtapaSlideTopico {
  titulo: string;
  dica: string;
  exemplo?: string;
}

interface EtapaSlideMeta {
  id: number;
  titulo: string;
  topicos: EtapaSlideTopico[];
}

const ETAPAS_SLIDES: EtapaSlideMeta[] = [
  {
    id: 1,
    titulo: "Fundador",
    topicos: [
      {
        titulo: "Nome Completo",
        dica: "Como você será chamado e reconhecido no mercado. Evite apelidos informais, use seu nome de autoridade.",
        exemplo: "Ex: João Silva",
      },
      {
        titulo: "Título Profissional",
        dica: "Apresente-se com o peso da sua autoridade. Vá direto ao ponto, sem modéstia excessiva, mas sem arrogância.",
        exemplo: "Ex: Estrategista de Vendas B2B",
      },
      {
        titulo: "O seu Superpoder",
        dica: "A interseção exata entre o que você domina tecnicamente, o que faz com facilidade e o que o mercado paga caro para ter resolvido.",
        exemplo:
          'Ex: "Meu superpoder é transformar processos comerciais caóticos em máquinas previsíveis de lucro usando IA."',
      },
    ],
  },
  {
    id: 2,
    titulo: "História & Origem",
    topicos: [
      {
        titulo: "Mini Bio / Resumo",
        dica: "Um resumo rápido da sua trajetória profissional atual. Imagine que alguém vai te apresentar em um palco, o que ele diria?",
        exemplo:
          'Ex: "Especialista em escala de empresas com 10 anos de experiência e +50M faturados para clientes."',
      },
      {
        titulo: "História & Bagagem",
        dica: 'A história conecta e justifica a sua autoridade. Foque no seu "Ponto de Virada": o desafio ou descoberta que te fez criar o seu método atual.',
        exemplo:
          'Ex: "Após quebrar minha primeira agência por depender de indicações, passei 3 anos estudando funis de venda americanos e criei o Método X, que me fez faturar meus primeiros 7 dígitos em 6 meses."',
      },
    ],
  },
  {
    id: 3,
    titulo: "Não Negociáveis",
    topicos: [
      {
        titulo: "Valores e Princípios",
        dica: "Posicionamento é exclusão. O que você não aceita de jeito nenhum no seu negócio, na vida ou dos clientes? Ter regras claras atrai as pessoas certas.",
        exemplo:
          'Ex: "Não aceito clientes que querem atalhos mágicos; não negocio meu preço para fechar contratos; não trabalho finais de semana."',
      },
    ],
  },
  {
    id: 4,
    titulo: "Negócio & Especialidade",
    topicos: [
      {
        titulo: "Nome do Negócio/Marca",
        dica: "O nome oficial da sua empresa, consultoria ou produto.",
        exemplo: "Ex: GrowthMed Consulting",
      },
      {
        titulo: "Nicho e Especialidade",
        dica: "Em um mar de profissionais generalistas, por qual especialidade hiper-focada você quer ser lembrado? A interseção específica do seu mercado.",
        exemplo: 'Ex: "Estruturação e escala de consultórios particulares de alto padrão."',
      },
    ],
  },
  {
    id: 5,
    titulo: "Posicionamento & Crença",
    topicos: [
      {
        titulo: "Posicionamento Macro",
        dica: "A sua posição principal dentro do mercado. Como você se apresenta institucionalmente?",
        exemplo: 'Ex: "A principal consultoria de vendas tech do país."',
      },
      {
        titulo: "Sua Crença Central",
        dica: "Sua visão de mundo transformada em argumento de vendas. Qual é a sua verdade absoluta que você defende até o fim?",
        exemplo:
          'Ex: "Acredito que tráfego pago sem uma oferta validada é como colocar gasolina num carro sem motor."',
      },
    ],
  },
  {
    id: 6,
    titulo: "Anti-Hype",
    topicos: [
      {
        titulo: "Mitos e Clichês (Anti-Hype)",
        dica: 'O que os seus concorrentes "gurus" ensinam e que você considera uma grande mentira? Aponte os atalhos falsos, posicionando-se como a voz da maturidade.',
        exemplo:
          'Ex: "Enquanto todos vendem hacks de engajamento no Instagram e dancinhas no TikTok, eu mostro como criar um funil oculto e silencioso."',
      },
    ],
  },
  {
    id: 7,
    titulo: "Público Alvo",
    topicos: [
      {
        titulo: "Público Principal",
        dica: "Seja extremamente específico. Fale da maturidade dessa pessoa, momento de vida e nível de renda. Quem tem dinheiro agora para sua solução mais cara?",
        exemplo:
          'Ex: "Empresários entre 30 e 45 anos, que já faturam R$50k/mês mas estão presos no operacional."',
      },
      {
        titulo: "Sub-Público (se houver)",
        dica: "Um mercado secundário que também compra de você com frequência.",
        exemplo:
          'Ex: "Diretores comerciais que querem implantar novas metodologias nas equipes."',
      },
    ],
  },
  {
    id: 8,
    titulo: "Filtro de Qualificação",
    topicos: [
      {
        titulo: "A Anti-Persona",
        dica: "Identifique as bandeiras vermelhas. Quem é o cliente que, se pagar o dobro, você ainda não quer atender? Descrever quem você NÃO ajuda qualifica quem você quer.",
        exemplo:
          'Ex: "Iniciantes absolutos que querem ficar ricos rápido, pessoas vitimistas que culpam o mercado."',
      },
    ],
  },
  {
    id: 9,
    titulo: "Diagnóstico de Dores",
    topicos: [
      {
        titulo: "Dores Operacionais",
        dica: "Os problemas técnicos e práticos do dia a dia do seu cliente. O que dói na rotina dele?",
        exemplo:
          'Ex: "Investem em tráfego e o lead não responde o WhatsApp; Caixa no vermelho no dia 15."',
      },
      {
        titulo: "Dores Emocionais",
        dica: "O medo invisível que não deixa ele dormir à noite. A vergonha, a frustração.",
        exemplo:
          'Ex: "Frustração de trabalhar 14h por dia e ver o concorrente menor ganhando mais; Medo de falir e decepcionar a família."',
      },
    ],
  },
  {
    id: 10,
    titulo: "Desejos & Objeções",
    topicos: [
      {
        titulo: "Desejo Central",
        dica: "O que eles realmente buscam além do dinheiro. Qual a transformação profunda?",
        exemplo: 'Ex: "Poder desligar o celular no fim de semana sabendo que a empresa roda sem ele."',
      },
      {
        titulo: "Principal Objeção",
        dica: "Qual é o muro principal entre o cliente e o seu produto? O que os impede de comprar agora?",
        exemplo: 'Ex: "Achar que implementar processos vai engessar e burocratizar demais o negócio."',
      },
    ],
  },
  {
    id: 11,
    titulo: "Produto Principal",
    topicos: [
      {
        titulo: "Produto Principal (Carro-Chefe)",
        dica: "Como você empacota sua expertise? Dê o nome oficial do produto e descreva o formato de forma clara (mentoria, curso, consultoria).",
        exemplo:
          'Ex: "Mentoria Elite 180: Programa de acompanhamento de 6 meses com 1 encontro quinzenal."',
      },
    ],
  },
  {
    id: 12,
    titulo: "Provas & Autoridade",
    topicos: [
      {
        titulo: "Mecanismo Único",
        dica: "O nome do seu método próprio. Qual a ponte exclusiva que você criou para levar o cliente do ponto A ao B?",
        exemplo: 'Ex: "Método Máquina de Atração 3X."',
      },
      {
        titulo: "Provas de Autoridade",
        dica: "Fatos incontestáveis e números que sustentam o seu preço (faturamento gerado, anos de mercado, alunos).",
        exemplo:
          'Ex: "Mais de 12 anos de mercado, já gerenciei +R$ 5 Milhões em verba de anúncios."',
      },
    ],
  },
  {
    id: 13,
    titulo: "Voz & Pautas",
    topicos: [
      {
        titulo: "Personalidade do Tom de Voz",
        dica: "Como as pessoas te percebem ao ler ou ouvir você? Sério? Irônico? Didático? Acolhedor?",
        exemplo: 'Ex: "Elegante, prático e levemente provocador (sem ser agressivo)."',
      },
      {
        titulo: "Frase Manifesto",
        dica: "Um lema curto e impactante que resume a sua atitude e pode ser usado como bordão ou assinatura da sua marca.",
        exemplo: 'Ex: "Vendas não é arte, é processo replicável."',
      },
      {
        titulo: "10 Assuntos que Domina",
        dica: 'Os grandes "guarda-chuvas" de conteúdo. Sobre o que você poderia falar por 2 horas sem preparação?',
        exemplo:
          'Ex: "Rotina de alta performance, Liderança de equipes, Criação de ofertas, etc."',
      },
    ],
  },
  {
    id: 14,
    titulo: "Identidade Visual",
    topicos: [
      {
        titulo: "Território Visual & Referências",
        dica: "Como sua marca se veste? Descreva a sensação visual que antecipa o seu valor (Ex: minimalista, dark, vibrante).",
        exemplo: 'Ex: "Estética Dark e sofisticada, estilo revista Bloomberg e marcas de luxo."',
      },
    ],
  },
];

function readSavedDraft(): FichaNegocioDados {
  if (typeof window === "undefined") return DADOS_INICIAIS;
  try {
    const salvoAtual = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (salvoAtual) {
      return { ...DADOS_INICIAIS, ...JSON.parse(salvoAtual) };
    }
    const salvoLegado = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (salvoLegado) {
      return { ...DADOS_INICIAIS, ...JSON.parse(salvoLegado) };
    }
  } catch {
    // Ignora erro de parse no localStorage
  }
  return DADOS_INICIAIS;
}

export interface FichaDoNegocioPageProps {
  onNavigate?: (path: string) => void;
}

export const FichaDoNegocioPage: React.FC<FichaDoNegocioPageProps> = ({ onNavigate }) => {
  const [dados, setDados] = useState<FichaNegocioDados>(() => readSavedDraft());

  // slideAtual: 0 = Hero Gate (Lead Capture Split Screen) | 1 a 14 = Slides Focados
  const [slideAtual, setSlideAtual] = useState<number>(() => {
    const parsed = readSavedDraft();
    if (parsed.nomeCompleto && (parsed.whatsapp || parsed.email)) {
      return 1;
    }
    return 0;
  });

  const [salvandoDraft, setSalvandoDraft] = useState(false);
  const [gerandoPdf, setGerandoPdf] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [erroHero, setErroHero] = useState("");

  const formatarWhatsApp = (valor: string): string => {
    const digitos = valor.replace(/\D/g, "").slice(0, 11);
    if (digitos.length <= 2) return digitos;
    if (digitos.length <= 7) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
  };

  const normalizarInstagram = (valor: string): string => {
    const limpo = valor.trim();
    if (!limpo) return "";
    return limpo.startsWith("@") ? limpo : `@${limpo}`;
  };

  useEffect(() => {
    setSalvandoDraft(true);
    const timeout = window.setTimeout(() => {
      try {
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dados));
      } catch {
        // Ignora erro de cota do storage
      } finally {
        setSalvandoDraft(false);
      }
    }, 500);
    return () => window.clearTimeout(timeout);
  }, [dados]);

  const handleChange = <K extends keyof FichaNegocioDados>(
    campo: K,
    valor: FichaNegocioDados[K]
  ) => {
    setDados((prev) => ({ ...prev, [campo]: valor }));
  };

  const handleAvancarHero = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!dados.nomeCompleto.trim()) {
      setErroHero("Por favor, informe seu Nome Completo ou Nome do Negócio.");
      return;
    }
    if (!dados.whatsapp.trim()) {
      setErroHero("Por favor, informe seu WhatsApp com DDD.");
      return;
    }
    if (!dados.email.trim() || !dados.email.includes("@")) {
      setErroHero("Por favor, informe um E-mail válido.");
      return;
    }
    if (!dados.usuarioInstagram.trim()) {
      setErroHero("Por favor, informe seu @ do Instagram oficial.");
      return;
    }

    setErroHero("");
    dispararWebhookFicha({
      evento: "lead_iniciado",
      lead: {
        nomeCompleto: dados.nomeCompleto,
        whatsapp: dados.whatsapp,
        email: dados.email,
        usuarioInstagram: normalizarInstagram(dados.usuarioInstagram),
      },
      dadosNegocio: dados,
    });

    setSlideAtual(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLimparTudo = () => {
    if (window.confirm("Tem certeza de que deseja limpar todo o formulário e recomeçar?")) {
      setDados(DADOS_INICIAIS);
      window.localStorage.removeItem(LOCAL_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      setSlideAtual(0);
      setStatusMsg("Formulário redefinido para o padrão inicial.");
      window.setTimeout(() => setStatusMsg(""), 3000);
    }
  };

  const porcentagemPreenchida = Math.min(100, Math.round((slideAtual / 14) * 100));

  const handleGerarPdf = () => {
    setGerandoPdf(true);
    setStatusMsg("Renderizando Documento Executivo Oficial...");

    window.setTimeout(async () => {
      setStatusMsg("Analisando informações e gerando PDF...");

      try {
        dispararWebhookFicha({
          evento: "ficha_concluida",
          lead: {
            nomeCompleto: dados.nomeCompleto,
            whatsapp: dados.whatsapp,
            email: dados.email,
            usuarioInstagram: dados.usuarioInstagram,
          },
          dadosNegocio: dados,
        });

        const resultado = await gerarFichaNegocioPdf(dados);
        const totalPaginas = resultado?.totalPages || 1;
        setStatusMsg(`Documento finalizado com sucesso (${totalPaginas} páginas)!`);

        window.setTimeout(() => {
          setGerandoPdf(false);
          setStatusMsg("");
        }, 3000);
      } catch {
        setStatusMsg("Houve um erro na geração automática.");
        window.setTimeout(() => {
          setGerandoPdf(false);
          setStatusMsg("");
        }, 3000);
      }
    }, 1500);
  };

  const validarSlideAtual = (): boolean => {
    switch (slideAtual) {
      case 1:
        return dados.superpoder.trim() !== "";
      case 2:
        return dados.historiaOrigem.trim() !== "";
      case 3:
        return dados.naoNegociaveis.trim() !== "";
      case 4:
        return dados.nomeNegocio.trim() !== "" && dados.nichoEspecialidade.trim() !== "";
      case 5:
        return dados.posicionamentoMacro.trim() !== "" && dados.crencaCentral.trim() !== "";
      case 7:
        return dados.publicoPrincipal.trim() !== "";
      case 8:
        return dados.antiPersona.trim() !== "";
      case 9:
        return dados.doresOperacionais.trim() !== "" && dados.doresEmocionais.trim() !== "";
      case 10:
        return dados.desejoCentral.trim() !== "";
      case 11:
        return dados.produtoPrincipal.trim() !== "";
      case 12:
        return dados.mecanismoEntrega.trim() !== "" && dados.provasAutoridade.trim() !== "";
      case 13:
        return (
          dados.tomDeVoz.trim() !== "" &&
          dados.fraseManifesto.trim() !== "" &&
          dados.dezAssuntos.trim() !== ""
        );
      case 14:
        return dados.territorioVisual.trim() !== "";
      default:
        return true;
    }
  };

  const handleNextSlide = () => {
    if (!validarSlideAtual()) {
      setStatusMsg("Preencha os campos obrigatórios (*) para avançar.");
      window.setTimeout(() => setStatusMsg(""), 4000);
      return;
    }
    setSlideAtual((prev) => prev + 1);
  };

  return (
    <div className={`ficha-experience-page ${slideAtual === 0 ? "mode-hero" : "mode-slides"}`}>
      {slideAtual >= 1 && (
        <header className="cinema-topbar">
          <div className="cinema-topbar-inner">
            <div className="topbar-brand-group">
              <button
                type="button"
                className="btn-topbar-back"
                onClick={() => (onNavigate ? onNavigate("/") : (window.location.href = "/"))}
                title="Voltar para a Página Principal"
              >
                <ArrowRight style={{ transform: "rotate(180deg)" }} size={16} />
                <span>Início</span>
              </button>
              <div className="topbar-logo-wrap">
                <img
                  src="/logo-criativoos-dark.svg"
                  alt="CriativoOS"
                  className="topbar-logo-img"
                />
                <span className="topbar-tag-pill">Diagnóstico &amp; Ficha Oficial</span>
              </div>
            </div>

            <div className="topbar-progress-center">
              <AnimatedCircularProgressBar
                value={porcentagemPreenchida}
                size={48}
                strokeWidth={6}
                gaugePrimaryColor="#b9fc01"
                gaugeSecondaryColor="rgba(255, 255, 255, 0.08)"
              />
              <div className="progress-details-col">
                <div className="progress-title-row">
                  <span className="progress-step-text">
                    Etapa {slideAtual} de 14:{" "}
                    <strong>{ETAPAS_SLIDES[slideAtual - 1]?.titulo}</strong>
                  </span>
                </div>
                <span className="progress-sub-text">
                  {salvandoDraft ? "Salvando rascunho..." : "✓ Rascunho salvo no navegador"}
                </span>
              </div>
            </div>
          </div>
        </header>
      )}

      {statusMsg && (
        <div className="cinema-toast-msg">
          <CheckCircle2 size={18} className="text-volt" />
          <span>{statusMsg}</span>
        </div>
      )}

      {slideAtual === 0 && (
        <main className="hero-split-fullscreen">
          <div className="hero-cinema-left">
            <div className="cinema-glow-orb-volt" />
            <div className="cinema-glow-orb-cobalt" />

            <div className="hero-left-content">
              <div className="hero-cinema-badge">
                <span className="badge-glow-dot" />
                <CriativoSymbol size={18} color="#B9FC01" />
                <span className="badge-text-bold">Mapeamento Estratégico</span>
                <span className="badge-separator">·</span>
                <span>Diagnóstico CriativoOS</span>
              </div>

              <h1 className="hero-cinema-headline">
                <FoldText
                  text="Estruture a"
                  splitBy="char"
                  hinge="top"
                  trigger="mount"
                  duration={0.65}
                  stagger={0.03}
                  perspective={700}
                  creaseShading={0.4}
                  color="#f8fafc"
                />{" "}
                <FoldText
                  text="Ficha Estratégica"
                  splitBy="char"
                  hinge="top"
                  trigger="mount"
                  duration={0.65}
                  stagger={0.03}
                  perspective={700}
                  creaseShading={0.4}
                  color="#b9fc01"
                  className="fold-part-volt"
                />{" "}
                <FoldText
                  text="do Seu Negócio"
                  splitBy="char"
                  hinge="top"
                  trigger="mount"
                  duration={0.65}
                  stagger={0.03}
                  perspective={700}
                  creaseShading={0.4}
                  color="#f8fafc"
                />
              </h1>

              <p className="hero-cinema-description">
                Preencha este diagnóstico interativo e consolide com máxima clareza os fundamentos
                estratégicos da sua marca. Ao concluir, você receberá instantaneamente um{" "}
                <strong>Dossiê Executivo completo em PDF</strong> com seu posicionamento, esteira de
                ofertas, perfil de cliente e direcionamentos para rodar no CriativoOS.
              </p>

              <div className="hero-bottom-glass-cards">
                <div className="hero-glass-stat-card">
                  <div className="glass-card-icon icon-volt">
                    <FileText size={26} strokeWidth={2.4} />
                  </div>
                  <div className="glass-card-text">
                    <span className="glass-card-title">Dossiê Executivo em PDF</span>
                    <span className="glass-card-desc">
                      Diagramado na hora para download oficial
                    </span>
                  </div>
                </div>

                <div className="hero-glass-stat-card">
                  <div className="glass-card-icon icon-green">
                    <ShieldCheck size={26} strokeWidth={2.4} />
                  </div>
                  <div className="glass-card-text">
                    <span className="glass-card-title">Blindagem &amp; Princípios</span>
                    <span className="glass-card-desc">Seus limites éticos e Não Negociáveis</span>
                  </div>
                </div>

                <div className="hero-glass-stat-card">
                  <div className="glass-card-icon icon-sky">
                    <Layers size={26} strokeWidth={2.4} />
                  </div>
                  <div className="glass-card-text">
                    <span className="glass-card-title">Esteira &amp; Posicionamento</span>
                    <span className="glass-card-desc">Ofertas, público e tom de voz autoral</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-cinema-right">
            <div className="lead-gate-card">
              <div className="lead-gate-header">
                <div className="gate-step-tag">Passo Inicial · Identificação</div>
                <h2 className="gate-card-title">Inicie seu Diagnóstico</h2>
                <p className="gate-card-desc">
                  Preencha seus dados de contato principais para liberar os slides do diagnóstico e
                  receber sua ficha oficial.
                </p>
              </div>

              {erroHero && (
                <div className="gate-error-banner">
                  <span>{erroHero}</span>
                </div>
              )}

              <form onSubmit={handleAvancarHero} className="gate-form-body">
                <div className="gate-input-group">
                  <label className="gate-label">
                    Nome Completo ou Nome da Empresa <span className="req">*</span>
                  </label>
                  <div className="gate-input-wrapper">
                    <User size={18} className="gate-input-icon" />
                    <input
                      type="text"
                      className="gate-input"
                      placeholder="Ex: Carlos Mendes ou Sua Empresa"
                      value={dados.nomeCompleto}
                      onChange={(e) => handleChange("nomeCompleto", e.target.value)}
                    />
                  </div>
                </div>

                <div className="gate-input-group">
                  <label className="gate-label">
                    WhatsApp Principal com DDD <span className="req">*</span>
                  </label>
                  <div className="gate-input-wrapper">
                    <Phone size={18} className="gate-input-icon" />
                    <input
                      type="tel"
                      className="gate-input"
                      placeholder="Ex: (11) 98765-4321"
                      value={dados.whatsapp}
                      onChange={(e) => handleChange("whatsapp", formatarWhatsApp(e.target.value))}
                    />
                  </div>
                  <span className="gate-field-hint">Usado para envio de avisos e suporte.</span>
                </div>

                <div className="gate-input-group">
                  <label className="gate-label">
                    E-mail Principal <span className="req">*</span>
                  </label>
                  <div className="gate-input-wrapper">
                    <Mail size={18} className="gate-input-icon" />
                    <input
                      type="email"
                      className="gate-input"
                      placeholder="Ex: seuemail@dominio.com.br"
                      value={dados.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                    />
                  </div>
                </div>

                <div className="gate-input-group">
                  <label className="gate-label">
                    Instagram Oficial do Negócio <span className="req">*</span>
                  </label>
                  <div className="gate-input-wrapper">
                    <Instagram size={18} className="gate-input-icon" />
                    <input
                      type="text"
                      className="gate-input"
                      placeholder="Ex: @seunegocio"
                      value={dados.usuarioInstagram}
                      onChange={(e) => handleChange("usuarioInstagram", e.target.value)}
                      onBlur={(e) =>
                        handleChange("usuarioInstagram", normalizarInstagram(e.target.value))
                      }
                    />
                  </div>
                  <span className="gate-field-hint">
                    Este @ será inserido automaticamente nas artes e no dossiê.
                  </span>
                </div>

                <div className="gate-submit-wrapper">
                  <SpecularButton type="submit" variant="volt" size="lg" className="w-full">
                    <span>INICIAR DIAGNÓSTICO ESTRATÉGICO</span>
                    <ArrowRight size={18} strokeWidth={2.5} />
                  </SpecularButton>
                </div>

                <div className="gate-footer-terms">
                  <Lock size={12} />
                  <span>
                    Seus dados são confidenciais e protegidos para uso estrito do seu diagnóstico.
                  </span>
                </div>
              </form>
            </div>
          </div>
        </main>
      )}

      {slideAtual >= 1 && (
        <main className="slides-deck-container">
          <div className="quiz-layout-wrapper">
            <div className="quiz-main-column">
              <div className="quiz-viewport">
                <div
                  className="quiz-track"
                  style={{ transform: `translateX(-${(slideAtual - 1) * 100}%)` }}
                >
                  {/* SLIDE 1 */}
                  <div className="quiz-slide" data-active={slideAtual === 1}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 1 de 14</div>
                        <h2 className="slide-title">Identidade Principal</h2>
                        <p className="slide-desc">Quem é você e qual é o seu superpoder único?</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-grid-2">
                          <div className="slide-form-group">
                            <label className="slide-label">Nome Completo</label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.nomeCompleto}
                              onChange={(e) => handleChange("nomeCompleto", e.target.value)}
                              placeholder="Ex: Seu Nome Completo"
                            />
                          </div>
                          <div className="slide-form-group">
                            <label className="slide-label">Título Profissional</label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.nomeExibicao}
                              onChange={(e) => handleChange("nomeExibicao", e.target.value)}
                              placeholder="Ex: Seu Nome - Especialista / Consultor"
                            />
                          </div>
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Superpoder / Interseção Rara <span className="req">*</span>
                          </label>
                          <input
                            type="text"
                            className="slide-input"
                            value={dados.superpoder}
                            onChange={(e) => handleChange("superpoder", e.target.value)}
                            placeholder="Ex: Minha especialidade técnica + metodologia prática"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 2 */}
                  <div className="quiz-slide" data-active={slideAtual === 2}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 2 de 14</div>
                        <h2 className="slide-title">História e Bio</h2>
                        <p className="slide-desc">A sua bagagem e de onde você vem.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-form-group">
                          <label className="slide-label">Mini Bio / Resumo</label>
                          <textarea
                            rows={3}
                            className="slide-textarea"
                            value={dados.bioResumo}
                            onChange={(e) => handleChange("bioResumo", e.target.value)}
                            placeholder="Resuma quem é você..."
                          />
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">
                            História &amp; Bagagem <span className="req">*</span>
                          </label>
                          <textarea
                            rows={4}
                            className="slide-textarea"
                            value={dados.historiaOrigem}
                            onChange={(e) => handleChange("historiaOrigem", e.target.value)}
                            placeholder="Conte brevemente sua formação e marcos..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 3 */}
                  <div className="quiz-slide" data-active={slideAtual === 3}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 3 de 14</div>
                        <h2 className="slide-title">Princípios Inegociáveis</h2>
                        <p className="slide-desc">As linhas vermelhas da sua marca.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-highlight-card-gold">
                          <div className="highlight-card-title">
                            <span>✏️ Meus Não Negociáveis *</span>
                          </div>
                          <textarea
                            rows={5}
                            className="slide-textarea font-pre"
                            value={dados.naoNegociaveis}
                            onChange={(e) => handleChange("naoNegociaveis", e.target.value)}
                            placeholder="• Transparência..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 4 */}
                  <div className="quiz-slide" data-active={slideAtual === 4}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 4 de 14</div>
                        <h2 className="slide-title">O Negócio</h2>
                        <p className="slide-desc">Como sua empresa se estrutura no mercado.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-grid-2">
                          <div className="slide-form-group">
                            <label className="slide-label">
                              Nome da Empresa <span className="req">*</span>
                            </label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.nomeNegocio}
                              onChange={(e) => handleChange("nomeNegocio", e.target.value)}
                              placeholder="Ex: Nome da sua Empresa"
                            />
                          </div>
                          <div className="slide-form-group">
                            <label className="slide-label">Formato de Atuação</label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.formatoAtuacao}
                              onChange={(e) => handleChange("formatoAtuacao", e.target.value)}
                              placeholder="Ex: Digital / Nacional / Presencial"
                            />
                          </div>
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Especialidade e Nicho <span className="req">*</span>
                          </label>
                          <input
                            type="text"
                            className="slide-input"
                            value={dados.nichoEspecialidade}
                            onChange={(e) => handleChange("nichoEspecialidade", e.target.value)}
                            placeholder="Ex: Consultoria empresarial"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 5 */}
                  <div className="quiz-slide" data-active={slideAtual === 5}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 5 de 14</div>
                        <h2 className="slide-title">Posicionamento Macro</h2>
                        <p className="slide-desc">O seu papel e ponto de vista no mercado.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Posicionamento (Papel no Mercado) <span className="req">*</span>
                          </label>
                          <textarea
                            rows={3}
                            className="slide-textarea"
                            value={dados.posicionamentoMacro}
                            onChange={(e) => handleChange("posicionamentoMacro", e.target.value)}
                            placeholder="Ex: Referência em [nicho]..."
                          />
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Crença Central / Tese <span className="req">*</span>
                          </label>
                          <textarea
                            rows={3}
                            className="slide-textarea"
                            value={dados.crencaCentral}
                            onChange={(e) => handleChange("crencaCentral", e.target.value)}
                            placeholder="Ex: A crença central que você defende..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 6 */}
                  <div className="quiz-slide" data-active={slideAtual === 6}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 6 de 14</div>
                        <h2 className="slide-title">O Combate (Anti-Hype)</h2>
                        <p className="slide-desc">O que te irrita profundamente no seu mercado.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-highlight-card-red">
                          <div className="highlight-card-title text-red">
                            <span>🛑 O Que Você Combate</span>
                          </div>
                          <textarea
                            rows={4}
                            className="slide-textarea"
                            value={dados.antiHype}
                            onChange={(e) => handleChange("antiHype", e.target.value)}
                            placeholder="Ex: Promessas milagrosas..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 7 */}
                  <div className="quiz-slide" data-active={slideAtual === 7}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 7 de 14</div>
                        <h2 className="slide-title">O Público-Alvo</h2>
                        <p className="slide-desc">Com quem você quer falar.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Público Principal <span className="req">*</span>
                          </label>
                          <textarea
                            rows={3}
                            className="slide-textarea"
                            value={dados.publicoPrincipal}
                            onChange={(e) => handleChange("publicoPrincipal", e.target.value)}
                            placeholder="Ex: Empresários..."
                          />
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">Sub-Público (se houver)</label>
                          <textarea
                            rows={2}
                            className="slide-textarea"
                            value={dados.subPublico}
                            onChange={(e) => handleChange("subPublico", e.target.value)}
                            placeholder="Ex: Um segmento específico..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 8 */}
                  <div className="quiz-slide" data-active={slideAtual === 8}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 8 de 14</div>
                        <h2 className="slide-title">Filtro de Qualificação</h2>
                        <p className="slide-desc">Quem você faz questão de afastar.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-grid-2">
                          <div className="slide-form-group">
                            <label className="slide-label">Faixa de Faturamento</label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.faturamentoClientes}
                              onChange={(e) => handleChange("faturamentoClientes", e.target.value)}
                              placeholder="Ex: Acima de 10k"
                            />
                          </div>
                          <div className="slide-form-group">
                            <label className="slide-label">Maturidade</label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.maturidadeCliente}
                              onChange={(e) => handleChange("maturidadeCliente", e.target.value)}
                              placeholder="Ex: Em fase de aceleração"
                            />
                          </div>
                        </div>
                        <div className="slide-highlight-card-red">
                          <div className="highlight-card-title text-red">
                            <span>🛑 Anti-Persona *</span>
                          </div>
                          <textarea
                            rows={2}
                            className="slide-textarea"
                            value={dados.antiPersona}
                            onChange={(e) => handleChange("antiPersona", e.target.value)}
                            placeholder="Ex: Curiosos sem foco..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 9 */}
                  <div className="quiz-slide" data-active={slideAtual === 9}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 9 de 14</div>
                        <h2 className="slide-title">Dores e Sintomas</h2>
                        <p className="slide-desc">O mapa de empatia das travas do cliente.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Dores Operacionais <span className="req">*</span>
                          </label>
                          <textarea
                            rows={3}
                            className="slide-textarea"
                            value={dados.doresOperacionais}
                            onChange={(e) => handleChange("doresOperacionais", e.target.value)}
                            placeholder="Ex: Falta de tempo..."
                          />
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Dores Emocionais <span className="req">*</span>
                          </label>
                          <textarea
                            rows={3}
                            className="slide-textarea"
                            value={dados.doresEmocionais}
                            onChange={(e) => handleChange("doresEmocionais", e.target.value)}
                            placeholder="Ex: Insegurança, medo..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 10 */}
                  <div className="quiz-slide" data-active={slideAtual === 10}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 10 de 14</div>
                        <h2 className="slide-title">Desejos e Objeções</h2>
                        <p className="slide-desc">O que eles querem e o que os impede de comprar.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-form-group">
                          <label className="slide-label">
                            O Desejo Central <span className="req">*</span>
                          </label>
                          <textarea
                            rows={2}
                            className="slide-textarea"
                            value={dados.desejoCentral}
                            onChange={(e) => handleChange("desejoCentral", e.target.value)}
                            placeholder="Ex: Previsibilidade financeira..."
                          />
                        </div>
                        <div className="slide-grid-2">
                          <div className="slide-form-group">
                            <label className="slide-label">Crença no Diagnóstico</label>
                            <textarea
                              rows={2}
                              className="slide-textarea"
                              value={dados.crencasDiagnostico}
                              onChange={(e) => handleChange("crencasDiagnostico", e.target.value)}
                              placeholder="O que ele acredita que é mentira..."
                            />
                          </div>
                          <div className="slide-form-group">
                            <label className="slide-label">Principais Objeções</label>
                            <textarea
                              rows={2}
                              className="slide-textarea"
                              value={dados.principaisObjecoes}
                              onChange={(e) => handleChange("principaisObjecoes", e.target.value)}
                              placeholder="Ex: Está caro, não tenho tempo..."
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 11 */}
                  <div className="quiz-slide" data-active={slideAtual === 11}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 11 de 14</div>
                        <h2 className="slide-title">Arquitetura de Ofertas</h2>
                        <p className="slide-desc">Seus produtos e a escada de valor.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-form-group">
                          <label className="slide-label">1. Produto de Entrada (Front-End)</label>
                          <input
                            type="text"
                            className="slide-input"
                            value={dados.produtoEntrada}
                            onChange={(e) => handleChange("produtoEntrada", e.target.value)}
                            placeholder="Ex: Diagnóstico, Workshop..."
                          />
                        </div>
                        <div className="slide-highlight-card-gold">
                          <div className="highlight-card-title">
                            <span>2. Produto Principal (Carro-Chefe) *</span>
                          </div>
                          <textarea
                            rows={2}
                            className="slide-textarea"
                            value={dados.produtoPrincipal}
                            onChange={(e) => handleChange("produtoPrincipal", e.target.value)}
                            placeholder="Ex: Programa de mentoria..."
                          />
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">3. Produto High Ticket</label>
                          <input
                            type="text"
                            className="slide-input"
                            value={dados.produtoHighTicket}
                            onChange={(e) => handleChange("produtoHighTicket", e.target.value)}
                            placeholder="Ex: Consultoria In-Company..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 12 */}
                  <div className="quiz-slide" data-active={slideAtual === 12}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 12 de 14</div>
                        <h2 className="slide-title">Mecanismo e Autoridade</h2>
                        <p className="slide-desc">Por que devem confiar em você.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Mecanismo Único de Entrega <span className="req">*</span>
                          </label>
                          <textarea
                            rows={2}
                            className="slide-textarea"
                            value={dados.mecanismoEntrega}
                            onChange={(e) => handleChange("mecanismoEntrega", e.target.value)}
                            placeholder="Ex: Método dos 4 ciclos..."
                          />
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Provas de Autoridade &amp; Casos <span className="req">*</span>
                          </label>
                          <textarea
                            rows={2}
                            className="slide-textarea"
                            value={dados.provasAutoridade}
                            onChange={(e) => handleChange("provasAutoridade", e.target.value)}
                            placeholder="Mencione anos de experiência..."
                          />
                        </div>
                        <div className="slide-grid-2">
                          <div className="slide-form-group">
                            <label className="slide-label">Ativos de Autoridade</label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.ativosAutoridade}
                              onChange={(e) => handleChange("ativosAutoridade", e.target.value)}
                              placeholder="Ex: Livros, palestras..."
                            />
                          </div>
                          <div className="slide-form-group">
                            <label className="slide-label">Tráfego &amp; Parcerias</label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.estrategiaTrafego}
                              onChange={(e) => handleChange("estrategiaTrafego", e.target.value)}
                              placeholder="Ex: Meta Ads, Collabs..."
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 13 */}
                  <div className="quiz-slide" data-active={slideAtual === 13}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 13 de 14</div>
                        <h2 className="slide-title">Voz, Temas e Identidade</h2>
                        <p className="slide-desc">O conteúdo do seu discurso.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-grid-2">
                          <div className="slide-form-group">
                            <label className="slide-label">
                              Personalidade do Tom de Voz <span className="req">*</span>
                            </label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.tomDeVoz}
                              onChange={(e) => handleChange("tomDeVoz", e.target.value)}
                              placeholder="Ex: Estratégico, direto..."
                            />
                          </div>
                          <div className="slide-form-group">
                            <label className="slide-label">
                              Frase Manifesto <span className="req">*</span>
                            </label>
                            <input
                              type="text"
                              className="slide-input"
                              value={dados.fraseManifesto}
                              onChange={(e) => handleChange("fraseManifesto", e.target.value)}
                              placeholder="Ex: 'Planejamento sem execução...'"
                            />
                          </div>
                        </div>
                        <div className="slide-form-group">
                          <label className="slide-label">
                            10 Assuntos que Domina <span className="req">*</span>
                          </label>
                          <textarea
                            rows={5}
                            className="slide-textarea font-mono-field"
                            value={dados.dezAssuntos}
                            onChange={(e) => handleChange("dezAssuntos", e.target.value)}
                            placeholder="Liste de 1 a 10..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SLIDE 14 */}
                  <div className="quiz-slide" data-active={slideAtual === 14}>
                    <div className="slide-content-fade">
                      <div className="slide-card-header">
                        <div className="slide-badge">Passo 14 de 14</div>
                        <h2 className="slide-title">Identidade Visual &amp; Direção</h2>
                        <p className="slide-desc">O visual de alta performance.</p>
                      </div>
                      <div className="slide-form-grid">
                        <div className="slide-form-group">
                          <label className="slide-label">
                            Território Visual <span className="req">*</span>
                          </label>
                          <select
                            className="slide-select"
                            value={dados.territorioVisual}
                            onChange={(e) => handleChange("territorioVisual", e.target.value)}
                          >
                            <option value="Editorial Revista Bloomberg (Alto Contraste & Autoridade)">
                              Editorial Revista Bloomberg
                            </option>
                            <option value="Dark Tech Neon (Futurista, Glassmorphism & Alta Tecnologia)">
                              Dark Tech Neon
                            </option>
                            <option value="Minimalista Luxo Silencioso (Cores Neutras, Elegância & Respiro)">
                              Minimalista Luxo Silencioso
                            </option>
                            <option value="Vitalidade Orgânica (Tons Terrosos, Calor Humano & Proximidade)">
                              Vitalidade Orgânica
                            </option>
                            <option value="Dossiê Técnico / Consultivo (Gráficos, Schemas & Métricas)">
                              Dossiê Técnico / Consultivo
                            </option>
                          </select>
                        </div>

                        <div className="slide-grid-2">
                          <div className="slide-form-group">
                            <label className="slide-label">Cor Primária</label>
                            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                              <input
                                type="color"
                                className="input-color-square"
                                value={dados.corPrimaria}
                                onChange={(e) => handleChange("corPrimaria", e.target.value)}
                              />
                              <input
                                type="text"
                                className="slide-input"
                                value={dados.corPrimaria}
                                onChange={(e) => handleChange("corPrimaria", e.target.value)}
                              />
                            </div>
                          </div>
                          <div className="slide-form-group">
                            <label className="slide-label">Cor de Fundo</label>
                            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                              <input
                                type="color"
                                className="input-color-square"
                                value={dados.corFundo}
                                onChange={(e) => handleChange("corFundo", e.target.value)}
                              />
                              <input
                                type="text"
                                className="slide-input"
                                value={dados.corFundo}
                                onChange={(e) => handleChange("corFundo", e.target.value)}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="slide-form-group">
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              marginBottom: "10px",
                            }}
                          >
                            <label className="slide-label" style={{ margin: 0 }}>
                              Cores Adicionais
                            </label>
                            <button
                              type="button"
                              className="btn-slide-add-color"
                              onClick={() =>
                                setDados((prev) => ({
                                  ...prev,
                                  coresExtras: [...(prev.coresExtras || []), "#ffffff"],
                                }))
                              }
                              style={{
                                background: "rgba(185, 252, 1, 0.08)",
                                border: "1px solid rgba(185, 252, 1, 0.45)",
                                color: "#b9fc01",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                fontSize: "12px",
                                fontWeight: 700,
                                cursor: "pointer",
                              }}
                            >
                              + Adicionar Cor
                            </button>
                          </div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                            {(dados.coresExtras || []).map((cor, index) => (
                              <div
                                key={index}
                                style={{ display: "flex", gap: "8px", alignItems: "center" }}
                              >
                                <input
                                  type="color"
                                  className="input-color-square"
                                  value={cor}
                                  onChange={(e) => {
                                    const v = e.target.value;
                                    setDados((prev) => {
                                      const novas = [...prev.coresExtras];
                                      novas[index] = v;
                                      return { ...prev, coresExtras: novas };
                                    });
                                  }}
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    setDados((prev) => ({
                                      ...prev,
                                      coresExtras: prev.coresExtras.filter((_, i) => i !== index),
                                    }));
                                  }}
                                  style={{
                                    background: "transparent",
                                    border: "none",
                                    color: "#ef4444",
                                    cursor: "pointer",
                                  }}
                                  title="Remover cor"
                                >
                                  <X size={16} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="slide-grid-2">
                          <div className="slide-form-group">
                            <label className="slide-label">Fotos Próprias</label>
                            <select
                              className="slide-select"
                              value={dados.possuiFotos}
                              onChange={(e) => handleChange("possuiFotos", e.target.value)}
                            >
                              <option value="Sim, tenho acervo de fotos profissionais">
                                Sim, tenho acervo de fotos profissionais
                              </option>
                              <option value="Não tenho fotos">Não tenho fotos</option>
                            </select>
                          </div>
                          <div className="slide-form-group">
                            <label className="slide-label">Logotipo Pronto</label>
                            <select
                              className="slide-select"
                              value={dados.possuiLogo}
                              onChange={(e) => handleChange("possuiLogo", e.target.value)}
                            >
                              <option value="Sim, logo pronto em vetor/PNG">Sim, logo pronto</option>
                              <option value="Não tenho logo">Não tenho logo</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RODAPE DO SLIDE */}
                <div className="slide-nav-footer">
                  <div className="nav-footer-left">
                    {slideAtual > 1 ? (
                      <button
                        type="button"
                        className="btn-slide-prev"
                        onClick={() => setSlideAtual((prev) => prev - 1)}
                      >
                        <ChevronLeft size={18} />
                        <span>Etapa Anterior</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn-slide-prev"
                        onClick={() => setSlideAtual(0)}
                      >
                        <ChevronLeft size={18} />
                        <span>Editar Contatos</span>
                      </button>
                    )}

                    <button
                      type="button"
                      className="btn-slide-clear"
                      onClick={handleLimparTudo}
                      title="Limpar todos os campos"
                    >
                      <RotateCcw size={14} />
                      <span>Limpar</span>
                    </button>
                  </div>

                  <div className="nav-footer-right">
                    {slideAtual < 14 ? (
                      <button
                        type="button"
                        className="btn-slide-next"
                        onClick={handleNextSlide}
                      >
                        <span>Próxima Etapa</span>
                        <ChevronRight size={18} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn-slide-finish-glow"
                        onClick={handleGerarPdf}
                      >
                        <Sparkles size={18} />
                        <span>GERAR FICHA DO NEGÓCIO EM PDF</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <aside className="quiz-sidebar-tips">
              <h3>
                <Compass size={16} /> Como Preencher
              </h3>
              <div className="sidebar-topicos-list">
                {(ETAPAS_SLIDES[slideAtual - 1]?.topicos || []).map((topico, idx) => (
                  <div key={idx} className="sidebar-topico-bloco">
                    {ETAPAS_SLIDES[slideAtual - 1].topicos.length > 1 && (
                      <h4 className="topico-titulo">{topico.titulo}</h4>
                    )}
                    <p className="sidebar-dica-text">{topico.dica}</p>
                    {topico.exemplo && (
                      <div className="sidebar-exemplo-box">
                        <span className="exemplo-badge">EXEMPLO</span>
                        <p className="exemplo-texto">{topico.exemplo}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </main>
      )}

      {gerandoPdf && (
        <div className="premium-fullscreen-overlay">
          <div className="premium-loader-content">
            <Loader2 size={48} className="spinner-volt" />
            <h2 className="loading-title">Gerando Ficha Executiva</h2>
            <p className="loading-status">{statusMsg}</p>
            <div className="premium-progress-bar">
              <div className="premium-progress-fill" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FichaDoNegocioPage;
