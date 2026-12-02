export interface FichaNegocioDados {
  // Passo Inicial / Lead Capture
  nomeCompleto: string;
  whatsapp: string;
  email: string;
  usuarioInstagram: string;

  // Etapa 1: Fundador
  nomeExibicao: string;
  bioResumo: string;
  historiaOrigem: string;
  superpoder: string;
  naoNegociaveis: string;

  // Etapa 2: Negocio & Posicionamento
  nomeNegocio: string;
  nichoEspecialidade: string;
  formatoAtuacao: string;
  posicionamentoMacro: string;
  crencaCentral: string;
  antiHype: string;

  // Etapa 3: Publicos & Anti-Persona
  publicoPrincipal: string;
  subPublico: string;
  faixaEtariaGenero: string;
  maturidadeCliente: string;
  faturamentoClientes: string;
  antiPersona: string;

  // Etapa 4: Dores, Desejos & Diagnostico
  doresOperacionais: string;
  doresEmocionais: string;
  crencasDiagnostico: string;
  desejoCentral: string;
  principaisObjecoes: string;

  // Etapa 5: Esteira de Ofertas
  produtoEntrada: string;
  produtoPrincipal: string;
  produtoHighTicket: string;
  packsFerramentas: string;
  ativosAutoridade: string;
  mecanismoEntrega: string;
  provasAutoridade: string;
  estrategiaTrafego: string;

  // Etapa 6: Voz & 10 Assuntos
  tomDeVoz: string;
  fraseManifesto: string;
  vocabularioSagrado: string;
  palavrasProibidas: string;
  ctaPreferido: string;
  dezAssuntos: string;

  // Etapa 7: Identidade Visual
  territorioVisual: string;
  corPrimaria: string;
  corSecundaria: string;
  corFundo: string;
  corTexto: string;
  corAcento: string;
  coresExtras: string[];
  tipografiaPreferida: string;
  possuiFotos: string;
  possuiLogo: string;
  referenciasEsteticas: string;
  antiPadroesVisuais: string;
}
