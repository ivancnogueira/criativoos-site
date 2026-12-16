export type CampaignWave = "official" | "migration" | "black" | "workshop";

export interface PlanOfferSpec {
  id: "individual" | "agencia10" | "ilimitado";
  code: "CRIA-IND" | "CRIA-AG10" | "CRIA-AGIL";
  name: string;
  tagline: string;
  installmentValue: string;
  installmentsText: string;
  priceCash: string;
  anchorInstallments?: string;
  anchorPrice?: string;
  billingCycle: string;
  brandsLimit: string;
  pcsLimit: string;
  criativosCount: string;
  highlighted?: boolean;
  isDecoy?: boolean;
  badge?: string;
  vitalicioIncluded: boolean;
  orderBumpNote?: string;
  checkoutUrl: string;
  features: string[];
}

export const CRIATIVOOS_RELEASE = {
  painelUrl: "https://painel.criativoaistudio.com.br",
  version: "v1.3.0",
  releasePageUrl: "https://criativoos.com.br/changelog",
  windowsFilename: "CriativoOS-Setup-1.3.0.exe",
  windowsUrl:
    "https://painel.criativoaistudio.com.br/api/releases/public/windows",
  macDmgFilename: "CriativoOS-1.3.0-universal.dmg",
  macDmgUrl:
    "https://painel.criativoaistudio.com.br/api/releases/public/macos",
  macZipFilename: "CriativoOS-1.3.0-universal.zip",
  macZipUrl:
    "https://painel.criativoaistudio.com.br/api/releases/public/macos-zip",
  linuxAppImageFilename: "CriativoOS-1.3.0-x86_64.AppImage",
  linuxAppImageUrl:
    "https://painel.criativoaistudio.com.br/api/releases/public/linux",
  linuxTarGzFilename: "CriativoOS-1.3.0-x86_64.tar.gz",
  linuxTarGzUrl:
    "https://painel.criativoaistudio.com.br/api/releases/public/linux-targz",
  checksumsUrl:
    "https://painel.criativoaistudio.com.br/api/releases/public/checksums",
} as const;

export const SITE_URLS = {
  domain: "https://criativoos.com.br",
  home: "/",
  fichaDoNegocio: "/ficha-do-negocio",
  sabadoPratico: "/sabado-pratico",
  sabadoSilvana: "/sabado-silvana",
  sabadoPraticoThankYou: "/obrigado-sabado-pratico",
  sabadoSilvanaThankYou: "/obrigado-sabado-silvana",
  agencia2k: "/agencia-2k",
  minhaAgenciaIa: "/minha-agencia-ia",
  agencia2kThankYou: "/obrigado-agencia-2k",
  minhaAgenciaIaThankYou: "/obrigado-minha-agencia-ia",
  workshop: "/workshop",
  workshopThankYou: "/obrigado-workshop",
  workshopDeliverables: "/entregaveis-workshop",
  presentationWorkshop: "/apresentacao-workshop",
  workshopScript: "/roteiro-workshop",
  presentationMigration: "/apresentacao-migracao",
  presentationBlack: "/apresentacao-black",
  presentationAlias: "/apresentacao",
  presenterScript: "/meu-roteiro",
  whatsappKit: "/kit-whatsapp",
  thankYou: "/obrigado",
  changelog: "/changelog",
  supportCenter: "/suporte",
  supportAdmin: "/suporte/admin",
} as const;

export const WHATSAPP_COMMUNITY_URL =
  "https://chat.whatsapp.com/FxVkK9yXv9vC22HcYb2mYV";

export const SUPPORT_EMAIL = "suporte@criativoos.com.br";

const env = import.meta.env ?? {};

export const SILVANA_EVENT_LINKS = {
  ticketCheckoutUrl:
    (env.VITE_SILVANA_EVENT_CHECKOUT_URL as string | undefined) ||
    "#inscricao-sabado-silvana",
  groupUrl:
    (env.VITE_SILVANA_EVENT_GROUP_URL as string | undefined) ||
    WHATSAPP_COMMUNITY_URL,
  whatsappSupportUrl:
    (env.VITE_SILVANA_EVENT_WHATSAPP_URL as string | undefined) || "",
  fichaUrl: "/ficha-do-negocio",
} as const;

export const AGENCIA_2K_LINKS = {
  ticketCheckoutUrl:
    (env.VITE_AGENCIA2K_CHECKOUT_URL as string | undefined) ||
    "#inscricao-agencia-2k",
  groupUrl:
    (env.VITE_AGENCIA2K_GROUP_URL as string | undefined) ||
    WHATSAPP_COMMUNITY_URL,
  whatsappSupportUrl:
    (env.VITE_AGENCIA2K_WHATSAPP_URL as string | undefined) || "",
  fichaUrl: "/ficha-do-negocio",
} as const;

export const WORKSHOP_LINKS = {
  ticketCheckoutUrl:
    (env.VITE_WORKSHOP_CHECKOUT_URL as string | undefined) ||
    "https://criativoos.carrinho.app/one-checkout/ocmtb/39740754",
  groupUrl:
    (env.VITE_WORKSHOP_GROUP_URL as string | undefined) ||
    "https://chat.whatsapp.com/J2fNDU3R1FuAhbaFQrRCN5",
  zoomUrl:
    (env.VITE_WORKSHOP_ZOOM_URL as string | undefined) || "#sala-workshop",
  fichaUrl: "/ficha-do-negocio",
} as const;

export const CHECKOUT_URLS = {
  official: {
    individual:
      (env.VITE_CHECKOUT_OFFICIAL_INDIVIDUAL as string | undefined) ||
      "#checkout-oficial-individual",
    agencia10:
      (env.VITE_CHECKOUT_OFFICIAL_AGENCIA10 as string | undefined) ||
      "#checkout-oficial-agencia10",
    ilimitado:
      (env.VITE_CHECKOUT_OFFICIAL_ILIMITADO as string | undefined) ||
      "#checkout-oficial-ilimitado",
  },
  migration: {
    individual:
      (env.VITE_CHECKOUT_MIGRACAO_INDIVIDUAL as string | undefined) ||
      "#checkout-migracao-individual",
    agencia10:
      (env.VITE_CHECKOUT_MIGRACAO_AGENCIA10 as string | undefined) ||
      "#checkout-migracao-agencia10",
    ilimitado:
      (env.VITE_CHECKOUT_MIGRACAO_ILIMITADO as string | undefined) ||
      "#checkout-migracao-ilimitado",
  },
  black: {
    individual:
      "https://payfast.greenn.com.br/207841/offer/OCTWeq?b_id_1=207842&b_offer_1=IMkvZN",
    agencia10:
      "https://payfast.greenn.com.br/207841/offer/kcnsgN?b_id_1=207842&b_offer_1=IMkvZN",
    ilimitado:
      "https://payfast.greenn.com.br/207841?ch_id=145806&b_id_1=207842&b_offer_1=IMkvZN",
  },
  workshop: {
    individual:
      (env.VITE_CHECKOUT_WORKSHOP_INDIVIDUAL as string | undefined) ||
      "https://silvanarosa.carrinho.app/one-checkout/ocmtb/39801483",
    agencia10:
      (env.VITE_CHECKOUT_WORKSHOP_AGENCIA10 as string | undefined) ||
      "https://silvanarosa.carrinho.app/one-checkout/ocmtb/39801553",
    ilimitado:
      (env.VITE_CHECKOUT_WORKSHOP_ILIMITADO as string | undefined) ||
      "https://silvanarosa.carrinho.app/one-checkout/ocmtb/39801595",
  },
} as const;

export const SUPPORT_CENTER_URL = SITE_URLS.supportCenter;

export const SUPPORT_WHATSAPP_URL =
  (env.VITE_SUPPORT_WHATSAPP_URL as string | undefined) || SITE_URLS.supportCenter;

export const OFFICIAL_PUBLIC_PLANS: readonly PlanOfferSpec[] = [
  {
    id: "individual",
    code: "CRIA-IND",
    name: "Individual",
    tagline: "Ideal para criadores, especialistas e negócios próprios com todos os 18 Criativos e Nuvem 24h.",
    installmentValue: "R$ 32,15",
    installmentsText: "12x de R$ 32,15",
    priceCash: "R$ 297",
    billingCycle: "Licença Anual com 12 meses de atualizações",
    brandsLimit: "Até 2 marcas/VPS",
    pcsLimit: "2 computadores",
    criativosCount: "Todos os 18",
    vitalicioIncluded: false,
    orderBumpNote:
      "Opcional no checkout: adicione Acesso Vitalício para até 2 marcas/servidores VPS sem taxa de renovação anual por +R$ 97.",
    checkoutUrl: CHECKOUT_URLS.official.individual,
    features: [
      "Todos os 18 Criativos liberados (Conteúdo, Social Selling Direct/WhatsApp, Rosto Real, PDFs e Vídeo Reels + Cenas IA)",
      "Operador de Computador, Navegador Inteligente e +266 aplicativos conectados em rotinas visuais",
      "Rode no computador ou em servidor na Nuvem 24h (VPS) dentro da cota de até 2 marcas/servidores",
      "10 inteligências artificiais gratuitas já inclusas ou sua conta do ChatGPT, Claude, Gemini ou Grok",
      "Peça tarefas pelo WhatsApp, receba Área de Membros, Comunidade Oficial e Central de Ajuda",
    ],
  },
  {
    id: "agencia10",
    code: "CRIA-AG10",
    name: "Agência 10",
    tagline: "Para social medias e empresas que atendem múltiplos clientes e rodam servidores na Nuvem 24h.",
    installmentValue: "R$ 97,09",
    installmentsText: "12x de R$ 97,09",
    priceCash: "R$ 897",
    billingCycle: "Licença Anual com 12 meses de atualizações",
    brandsLimit: "Até 10 marcas/VPS",
    pcsLimit: "3 computadores",
    criativosCount: "Todos os 18",
    isDecoy: true,
    badge: "Intermediário",
    vitalicioIncluded: false,
    checkoutUrl: CHECKOUT_URLS.official.agencia10,
    features: [
      "Todos os 18 Criativos liberados (Conteúdo, Social Selling Pro, Rosto Real, PDFs e Estúdio de Vídeo Reels)",
      "Até 10 marcas ou servidores na Nuvem 24h (VPS) em pastas e credenciais isoladas por cliente",
      "Operador de Computador, Navegador Inteligente e +266 apps em até 3 computadores da operação",
      "Rotinas semanais que preparam pautas, prospecção e relatórios automáticos na nuvem 24h",
      "Área de Membros completa, Comunidade Oficial e Central de Chamados incluídas",
    ],
  },
  {
    id: "ilimitado",
    code: "CRIA-AGIL",
    name: "Agência Ilimitada",
    tagline: "Escala ilimitada de marcas e servidores VPS na Nuvem 24h para equipes e agências.",
    installmentValue: "R$ 107,91",
    installmentsText: "12x de R$ 107,91",
    priceCash: "R$ 997",
    billingCycle: "Licença Anual · Apenas +R$ 10,82/mês de diferença",
    brandsLimit: "Marcas/VPS ilimitados",
    pcsLimit: "5 computadores",
    criativosCount: "Todos os 18",
    highlighted: true,
    badge: "Mais Escolhido · Melhor Custo-Benefício",
    vitalicioIncluded: false,
    checkoutUrl: CHECKOUT_URLS.official.ilimitado,
    features: [
      "Cadastre quantas marcas, servidores na Nuvem 24h (VPS) e clientes quiser, sem limite",
      "Todos os 18 Criativos completos (Conteúdo, Social Selling Direct/WhatsApp, Rosto Real e Estúdio de Vídeo)",
      "Operador de Computador, Navegador Inteligente e rotinas com +266 aplicativos em escala",
      "Instale em até 5 computadores ou servidores da sua equipe com a mesma licença",
      "Área de Membros completa, Comunidade VIP e atualizações automáticas do ciclo anual",
    ],
  },
];

export function getCampaignOfferPlans(
  edition: "migration" | "black" | "workshop"
): readonly PlanOfferSpec[] {
  if (edition === "migration") {
    return [
      {
        id: "individual",
        code: "CRIA-IND",
        name: "Individual",
        tagline: "Migração simbólica de Membro Fundador com todos os 18 Criativos e Nuvem 24h.",
        anchorInstallments: "12x de R$ 32,15",
        anchorPrice: "R$ 297",
        installmentValue: "R$ 5,09",
        installmentsText: "12x de R$ 5,09",
        priceCash: "R$ 47",
        billingCycle: "Licença Anual (12 meses)",
        brandsLimit: "2 marcas/VPS",
        pcsLimit: "2 PCs",
        criativosCount: "Todos os 18",
        vitalicioIncluded: false,
        orderBumpNote:
          "No checkout: por +R$ 37 você transforma em VITALÍCIO sem renovação anual (todos os 18 Criativos + VPS já vêm liberados).",
        checkoutUrl: CHECKOUT_URLS.migration.individual,
        features: [
          "Todos os 18 Criativos completos (Conteúdo, Social Selling, Rosto Real e Vídeos Reels + Cenas IA)",
          "Operador de PC, Navegador Inteligente, +266 aplicativos e servidor na Nuvem 24h (até 2 marcas/VPS)",
          "10 inteligências artificiais gratuitas já inclusas ou sua assinatura de IA atual + WhatsApp",
        ],
      },
      {
        id: "agencia10",
        code: "CRIA-AG10",
        name: "Agência 10",
        tagline: "Licença anual para atender até 10 marcas ou servidores na Nuvem 24h (VPS).",
        anchorInstallments: "12x de R$ 97,09",
        anchorPrice: "R$ 897",
        installmentValue: "R$ 9,42",
        installmentsText: "12x de R$ 9,42",
        priceCash: "R$ 87",
        billingCycle: "Licença Anual (12 meses)",
        brandsLimit: "10 marcas/VPS",
        pcsLimit: "3 PCs",
        criativosCount: "Todos os 18",
        isDecoy: true,
        badge: "Licença Anual",
        vitalicioIncluded: false,
        checkoutUrl: CHECKOUT_URLS.migration.agencia10,
        features: [
          "Todos os 18 Criativos completos + automações no PC, Direct/WhatsApp e Nuvem 24h",
          "Licença anual para até 10 marcas ou servidores VPS (não inclui o Acesso Vitalício)",
          "Ativação liberada em até 3 computadores + 266 apps conectados",
        ],
      },
      {
        id: "ilimitado",
        code: "CRIA-AGIL",
        name: "Agência Ilimitada",
        tagline: "Por apenas +R$ 1,08/mês (ou +R$ 10 à vista) você leva Marcas & Servidores VPS Ilimitados e Vitalício.",
        anchorInstallments: "12x de R$ 107,91",
        anchorPrice: "R$ 997",
        installmentValue: "R$ 10,50",
        installmentsText: "12x de R$ 10,50",
        priceCash: "R$ 97",
        billingCycle: "PASSAPORTE VITALÍCIO FUNDADOR INCLUSO",
        brandsLimit: "Marcas/VPS ilimitados",
        pcsLimit: "5 PCs",
        criativosCount: "Todos os 18",
        highlighted: true,
        badge: "VITALÍCIO FUNDADOR INCLUSO · +R$ 1,08/mês vs. Ag. 10",
        vitalicioIncluded: true,
        checkoutUrl: CHECKOUT_URLS.migration.ilimitado,
        features: [
          "EXCLUSIVO: Acesso Vitalício sem taxa de renovação anual incluso sem custo extra",
          "Marcas, clientes e servidores na Nuvem 24h (VPS) ilimitados em até 5 computadores",
          "Todos os 18 Criativos completos incluindo Social Selling Pro, Rosto Real e Estúdio de Vídeo Reels",
        ],
      },
    ];
  }

  if (edition === "workshop") {
    return [
      {
        id: "individual",
        code: "CRIA-IND",
        name: "Individual",
        tagline: "Condição fechada de aluno do Workshop com todos os 18 Criativos e Nuvem 24h.",
        anchorInstallments: "12x de R$ 32,15",
        anchorPrice: "R$ 297",
        installmentValue: "R$ 10,50",
        installmentsText: "12x de R$ 10,50",
        priceCash: "R$ 97,00",
        billingCycle: "Licença Anual (12 meses)",
        brandsLimit: "2 marcas/VPS",
        pcsLimit: "2 PCs",
        criativosCount: "Todos os 18",
        vitalicioIncluded: false,
        orderBumpNote:
          "No checkout: por +R$ 37 você transforma em VITALÍCIO sem renovação anual (todos os 18 Criativos + VPS já vêm liberados).",
        checkoutUrl: CHECKOUT_URLS.workshop.individual,
        features: [
          "Todos os 18 Criativos completos (Conteúdo, Social Selling Pro, Rosto Real e Vídeos Reels + Cenas IA)",
          "Operador de PC, Navegador Inteligente, +266 apps e servidor VPS Nuvem 24h (até 2 marcas/VPS)",
          "Peça tarefas e aprove tudo direto pelo seu WhatsApp com 10 IAs gratuitas inclusas",
        ],
      },
      {
        id: "agencia10",
        code: "CRIA-AG10",
        name: "Agência 10",
        tagline: "Licença anual intermediária para atender até 10 clientes ou servidores VPS isolados.",
        anchorInstallments: "12x de R$ 97,09",
        anchorPrice: "R$ 897",
        installmentValue: "R$ 19,16",
        installmentsText: "12x de R$ 19,16",
        priceCash: "R$ 177,00",
        billingCycle: "Licença Anual (12 meses)",
        brandsLimit: "10 marcas/VPS",
        pcsLimit: "3 PCs",
        criativosCount: "Todos os 18",
        isDecoy: true,
        badge: "Licença Anual",
        vitalicioIncluded: false,
        checkoutUrl: CHECKOUT_URLS.workshop.agencia10,
        features: [
          "Todos os 18 Criativos completos + automações no PC, Direct/WhatsApp e Nuvem 24h",
          "Licença anual para até 10 marcas ou servidores VPS (não inclui o Acesso Vitalício)",
          "Ativação em até 3 computadores + 266 aplicativos conectados",
        ],
      },
      {
        id: "ilimitado",
        code: "CRIA-AGIL",
        name: "Agência Ilimitada",
        tagline: "Por apenas +R$ 2,16/mês (ou +R$ 20 à vista) você libera Clientes & VPS Ilimitados e Vitalício.",
        anchorInstallments: "12x de R$ 107,91",
        anchorPrice: "R$ 997",
        installmentValue: "R$ 21,32",
        installmentsText: "12x de R$ 21,32",
        priceCash: "R$ 197,00",
        billingCycle: "PASSAPORTE VITALÍCIO WORKSHOP INCLUSO",
        brandsLimit: "Marcas/VPS ilimitados",
        pcsLimit: "5 PCs",
        criativosCount: "Todos os 18",
        highlighted: true,
        badge: "VITALÍCIO WORKSHOP + BÔNUS SÁBADO · +R$ 2,16/mês vs. Ag. 10",
        vitalicioIncluded: true,
        checkoutUrl: CHECKOUT_URLS.workshop.ilimitado,
        features: [
          "EXCLUSIVO: Acesso Vitalício sem mensalidade e sem renovação anual incluso",
          "Clientes, marcas e servidores VPS 24h ilimitados em pastas isoladas (até 5 PCs)",
          "Todos os 18 Criativos completos incluindo Rosto Real, Concorrentes, Social Selling e Vídeos Reels",
        ],
      },
    ];
  }

  return [
    {
      id: "individual",
      code: "CRIA-IND",
      name: "Individual",
      tagline: "Condição oficial de Lançamento & Black Friday com todos os 18 Criativos e Nuvem 24h.",
      anchorInstallments: "12x de R$ 32,15",
      anchorPrice: "R$ 297",
      installmentValue: "R$ 9,97",
      installmentsText: "12x de R$ 9,97",
      priceCash: "R$ 97,00",
      billingCycle: "Licença Anual (12 meses)",
      brandsLimit: "2 marcas/VPS",
      pcsLimit: "2 PCs",
      criativosCount: "Todos os 18",
      vitalicioIncluded: false,
      orderBumpNote:
        "No checkout: por +R$ 37 você transforma em VITALÍCIO sem renovação anual (todos os 18 Criativos + VPS já vêm liberados).",
      checkoutUrl: CHECKOUT_URLS.black.individual,
      features: [
        "Todos os 18 Criativos completos (Conteúdo, Social Selling Pro, Rosto Real e Vídeos Reels + Cenas IA)",
        "Operador de PC, Navegador Inteligente, +266 apps e servidor na Nuvem 24h (até 2 marcas/VPS)",
        "Peça tarefas e aprove tudo direto pelo seu WhatsApp com 10 IAs gratuitas inclusas",
      ],
    },
    {
      id: "agencia10",
      code: "CRIA-AG10",
      name: "Agência 10",
      tagline: "Licença anual intermediária para até 10 clientes ou servidores VPS isolados.",
      anchorInstallments: "12x de R$ 97,09",
      anchorPrice: "R$ 897",
      installmentValue: "R$ 18,20",
      installmentsText: "12x de R$ 18,20",
      priceCash: "R$ 177,00",
      billingCycle: "Licença Anual (12 meses)",
      brandsLimit: "10 marcas/VPS",
      pcsLimit: "3 PCs",
      criativosCount: "Todos os 18",
      isDecoy: true,
      badge: "Licença Anual",
      vitalicioIncluded: false,
      checkoutUrl: CHECKOUT_URLS.black.agencia10,
      features: [
        "Todos os 18 Criativos completos + automações no PC, Direct/WhatsApp e Nuvem 24h",
        "Licença anual para até 10 marcas ou servidores VPS (não inclui o Acesso Vitalício)",
        "Até 3 computadores conectados + 266 aplicativos sem taxa por tarefa",
      ],
    },
    {
      id: "ilimitado",
      code: "CRIA-AGIL",
      name: "Agência Ilimitada",
      tagline: "Por apenas +R$ 2,05/mês (ou +R$ 20 à vista) você libera Clientes & VPS Ilimitados e Vitalício.",
      anchorInstallments: "12x de R$ 107,91",
      anchorPrice: "R$ 997",
      installmentValue: "R$ 20,25",
      installmentsText: "12x de R$ 20,25",
      priceCash: "R$ 197,00",
      billingCycle: "PASSAPORTE VITALÍCIO BLACK FRIDAY INCLUSO",
      brandsLimit: "Marcas/VPS ilimitados",
      pcsLimit: "5 PCs",
      criativosCount: "Todos os 18",
      highlighted: true,
      badge: "VITALÍCIO BLACK FRIDAY INCLUSO · +R$ 2,05/mês vs. Ag. 10",
      vitalicioIncluded: true,
      checkoutUrl: CHECKOUT_URLS.black.ilimitado,
      features: [
        "EXCLUSIVO: Acesso Vitalício sem mensalidade e sem renovação anual incluso",
        "Marcas, clientes e servidores na Nuvem 24h (VPS) ilimitados em até 5 computadores",
        "Todos os 18 Criativos completos incluindo Social Selling Pro, Rosto Real e Estúdio de Vídeo Reels",
      ],
    },
  ];
}
