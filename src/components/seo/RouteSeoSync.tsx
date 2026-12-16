import { useEffect } from "react";
import { useSiteVariant } from "../../context/SiteVariantContext";

interface RouteSeoMeta {
  title: string;
  description: string;
  robots: string;
  canonicalPath: string;
}

const DOMAIN = "https://criativoos.com.br";

const HOME_SEO: RouteSeoMeta = {
  title: "CriativoOS | Equipe de 18 Especialistas com IA e Automacao no Seu Computador",
  description:
    "Centralize operacao de computador, navegador inteligente, +266 aplicativos, Social Selling e 18 Criativos de IA com seu rosto real, nuvem 24h e WhatsApp.",
  robots:
    "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  canonicalPath: "/",
};

const ROUTE_SEO_MAP: Record<string, RouteSeoMeta> = {
  "/": HOME_SEO,
  "/apresentacao-migracao": {
    title: "CriativoOS | Apresentacao Exclusiva da Base",
    description: "Apresentacao privada Nivel Omega para condicao especial de migracao.",
    robots: "noindex, nofollow",
    canonicalPath: "/apresentacao-migracao",
  },
  "/apresentacao-black": {
    title: "CriativoOS | Apresentacao Especial Black",
    description: "Apresentacao privada Nivel Omega da condicao especial de lancamento.",
    robots: "noindex, nofollow",
    canonicalPath: "/apresentacao-black",
  },
  "/apresentacao": {
    title: "CriativoOS | Apresentacao Oficial",
    description: "Apresentacao privada Nivel Omega CriativoOS.",
    robots: "noindex, nofollow",
    canonicalPath: "/apresentacao",
  },
  "/meu-roteiro": {
    title: "CriativoOS | Teleprompter de Apresentacao",
    description: "Roteiro interno sincronizado para conducao ao vivo.",
    robots: "noindex, nofollow",
    canonicalPath: "/meu-roteiro",
  },
  "/kit-whatsapp": {
    title: "CriativoOS | Kit de Disparos WhatsApp",
    description: "Mensagens operacionais de campanha para grupos VIP e atendimento.",
    robots: "noindex, nofollow",
    canonicalPath: "/kit-whatsapp",
  },
  "/obrigado": {
    title: "CriativoOS | Download e Ativacao Oficial",
    description: "Area de download dos instaladores do CriativoOS e ativacao da licenca.",
    robots: "noindex, nofollow",
    canonicalPath: "/obrigado",
  },
  "/changelog": {
    title: "CriativoOS | Changelog e Notas de Versao",
    description:
      "Acompanhe todas as atualizacoes do CriativoOS da versao mais recente a mais antiga: novidades, melhorias, correcoes e orientacoes apos atualizar.",
    robots:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    canonicalPath: "/changelog",
  },
  "/suporte": {
    title: "CriativoOS | Central de Suporte e Tickets",
    description: "Central oficial de autoatendimento e abertura de chamados CriativoOS.",
    robots: "noindex, nofollow",
    canonicalPath: "/suporte",
  },
  "/suporte/admin": {
    title: "CriativoOS | Painel Administrativo de Suporte",
    description: "Painel interno de gestao de chamados.",
    robots: "noindex, nofollow",
    canonicalPath: "/suporte/admin",
  },
  "/ficha-do-negocio": {
    title: "CriativoOS | Ficha Estrategica do Negocio",
    description:
      "Preencha o diagnostico interativo oficial do CriativoOS e gere na hora o Dossie Executivo do seu negocio em PDF para operacao com IA.",
    robots:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    canonicalPath: "/ficha-do-negocio",
  },
  "/folha-de-personagem": {
    title: "CriativoOS | Compositor de Folha de Personagem 8K Master Sheet",
    description:
      "Crie gratis sua Folha de Personagem 8K (7680x4320px) em WebP com 7 enquadramentos, prompts tecnicos, calibre biometrico 1:1 e comparador de nitidez.",
    robots:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    canonicalPath: "/folha-de-personagem",
  },
  "/workshop": {
    title: "CriativoOS | Workshop Ao Vivo Sua Equipe & Agencia de IA",
    description:
      "Aprenda em 1 manha ao vivo a criar seu agente do zero, estruturar sua Ficha Estrategica e operar negocios ou clientes com o CriativoOS.",
    robots:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    canonicalPath: "/workshop",
  },
  "/obrigado-workshop": {
    title: "CriativoOS | Inscricao Confirmada no Workshop",
    description: "Passos de boas-vindas, acesso ao Grupo VIP e download do CriativoOS.",
    robots: "noindex, nofollow",
    canonicalPath: "/obrigado-workshop",
  },
  "/entregaveis-workshop": {
    title: "CriativoOS | Cofre de Entregaveis do Workshop",
    description: "Baixe os 3 materiais exclusivos do Workshop inserindo as senhas reveladas ao vivo.",
    robots: "noindex, nofollow",
    canonicalPath: "/entregaveis-workshop",
  },
  "/apresentacao-workshop": {
    title: "CriativoOS | Apresentacao Oficial Workshop Ao Vivo",
    description: "Apresentacao privada Nivel Omega do Workshop CriativoOS.",
    robots: "noindex, nofollow",
    canonicalPath: "/apresentacao-workshop",
  },
  "/roteiro-workshop": {
    title: "CriativoOS | Roteiro & Teleprompter do Workshop",
    description: "Roteiro privado separado em 3 Atos para conducao ao vivo do Workshop.",
    robots: "noindex, nofollow",
    canonicalPath: "/roteiro-workshop",
  },
  "/sabado-pratico": {
    title: "Sabado Pratico Ao Vivo | Silvana Rosa + CriativoOS",
    description:
      "Resolva 30 dias do seu Instagram, artes com rosto real, 1o Reel editado e CRM com Equipe de Prospeccao IA em 1 manha de Sabado. Sexta 19h30 + Sabado 09h.",
    robots:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    canonicalPath: "/sabado-pratico",
  },
  "/sabado-silvana": {
    title: "Sabado Pratico Ao Vivo | Silvana Rosa + CriativoOS",
    description:
      "Resolva 30 dias do seu Instagram, artes com rosto real, 1o Reel editado e CRM com Equipe de Prospeccao IA em 1 manha de Sabado. Sexta 19h30 + Sabado 09h.",
    robots:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    canonicalPath: "/sabado-silvana",
  },
  "/obrigado-sabado-pratico": {
    title: "Inscricao Confirmada | Sabado Pratico Silvana Rosa + CriativoOS",
    description: "Acesse o Grupo VIP, preencha sua Ficha Estrategica e baixe o CriativoOS para a Pre-Live de Sexta.",
    robots: "noindex, nofollow",
    canonicalPath: "/obrigado-sabado-pratico",
  },
  "/obrigado-sabado-silvana": {
    title: "Inscricao Confirmada | Sabado Pratico Silvana Rosa + CriativoOS",
    description: "Acesse o Grupo VIP, preencha sua Ficha Estrategica e baixe o CriativoOS para a Pre-Live de Sexta.",
    robots: "noindex, nofollow",
    canonicalPath: "/obrigado-sabado-silvana",
  },
  "/agencia-2k": {
    title: "Minha Agencia de Social Media com IA | Plano 2K - CriativoOS",
    description:
      "Monte sua Agencia de Social Media com IA em 1 Sabado com CRM Completo, Equipe de Prospeccao IA, Dossie PDF e 18 Criativos para estruturar seus primeiros 4 clientes de R$ 500/mes.",
    robots:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    canonicalPath: "/agencia-2k",
  },
  "/minha-agencia-ia": {
    title: "Minha Agencia de Social Media com IA | Plano 2K - CriativoOS",
    description:
      "Monte sua Agencia de Social Media com IA em 1 Sabado com CRM Completo, Equipe de Prospeccao IA, Dossie PDF e 18 Criativos para estruturar seus primeiros 4 clientes de R$ 500/mes.",
    robots:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    canonicalPath: "/minha-agencia-ia",
  },
  "/obrigado-agencia-2k": {
    title: "Inscricao Confirmada | Minha Agencia de Social Media com IA (Plano 2K)",
    description: "Acesse o Grupo VIP, conheca a Ficha Estrategica PDF e baixe o CriativoOS para a Pre-Live de Sexta.",
    robots: "noindex, nofollow",
    canonicalPath: "/obrigado-agencia-2k",
  },
  "/obrigado-minha-agencia-ia": {
    title: "Inscricao Confirmada | Minha Agencia de Social Media com IA (Plano 2K)",
    description: "Acesse o Grupo VIP, conheca a Ficha Estrategica PDF e baixe o CriativoOS para a Pre-Live de Sexta.",
    robots: "noindex, nofollow",
    canonicalPath: "/obrigado-minha-agencia-ia",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function toAbsoluteUrl(baseDomain: string, urlOrPath: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const cleanBase = baseDomain.replace(/\/+$/, "");
  const cleanPath = urlOrPath.startsWith("/") ? urlOrPath : `/${urlOrPath}`;
  return `${cleanBase}${cleanPath}`;
}

/**
 * Sincroniza title, description, robots, Open Graph e canonical de acordo com a variante e rota ativa,
 * mantendo a Home oficial indexavel e aplicando noindex + OG proprio nas paginas de coprodutoras.
 */
export const RouteSeoSync: React.FC<{ pathname: string }> = ({ pathname }) => {
  const variant = useSiteVariant();

  useEffect(() => {
    if (variant.salesPageOnly) {
      const baseDomain = (variant.seo.canonicalDomain || variant.officialBaseUrl).replace(/\/+$/, "");
      const isPartnerEventRoute =
        pathname === "/sabado-pratico" ||
        pathname === "/sabado-silvana" ||
        pathname === "/obrigado-sabado-pratico" ||
        pathname === "/obrigado-sabado-silvana" ||
        pathname === "/agencia-2k" ||
        pathname === "/minha-agencia-ia" ||
        pathname === "/obrigado-agencia-2k" ||
        pathname === "/obrigado-minha-agencia-ia";
      const eventMeta = isPartnerEventRoute ? ROUTE_SEO_MAP[pathname] : undefined;

      const canonicalUrl = eventMeta ? `${baseDomain}${pathname}` : `${baseDomain}/`;
      const ogImageUrl = toAbsoluteUrl(baseDomain, variant.seo.ogImage);
      const partnerName =
        variant.coBranding.enabled && variant.coBranding.label
          ? variant.coBranding.label
          : variant.name;

      let resolvedTitle = eventMeta ? eventMeta.title : variant.seo.title;
      if (eventMeta && variant.coBranding.enabled && variant.coBranding.label) {
        if (resolvedTitle.includes("Silvana Rosa") && variant.id !== "silvana") {
          resolvedTitle = resolvedTitle.replace("Silvana Rosa", partnerName);
        } else if (
          pathname === "/agencia-2k" ||
          pathname === "/minha-agencia-ia" ||
          pathname === "/obrigado-agencia-2k" ||
          pathname === "/obrigado-minha-agencia-ia"
        ) {
          resolvedTitle = `${eventMeta.title} | ${partnerName}`;
        }
      }

      const resolvedDescription = eventMeta ? eventMeta.description : variant.seo.description;
      const resolvedOgTitle = eventMeta ? resolvedTitle : variant.seo.ogTitle;
      const resolvedOgDescription = eventMeta
        ? eventMeta.description
        : variant.seo.ogDescription;
      const resolvedRobots =
        pathname.startsWith("/obrigado-")
          ? "noindex, nofollow"
          : variant.seo.robots;

      document.title = resolvedTitle;
      upsertMeta("name", "description", resolvedDescription);
      upsertMeta("name", "robots", resolvedRobots);
      upsertMeta("name", "googlebot", resolvedRobots);
      upsertMeta("property", "og:site_name", variant.seo.siteName);
      upsertMeta("property", "og:url", canonicalUrl);
      upsertMeta("property", "og:title", resolvedOgTitle);
      upsertMeta("property", "og:description", resolvedOgDescription);
      upsertMeta("property", "og:image", ogImageUrl);
      upsertMeta("property", "og:image:secure_url", ogImageUrl);
      upsertMeta("property", "og:image:alt", variant.seo.ogImageAlt);
      upsertMeta("name", "twitter:title", resolvedOgTitle);
      upsertMeta("name", "twitter:description", resolvedOgDescription);
      upsertMeta("name", "twitter:image", ogImageUrl);
      upsertCanonical(canonicalUrl);
      return;
    }

    const meta = ROUTE_SEO_MAP[pathname] ?? HOME_SEO;
    const canonicalUrl = `${DOMAIN}${meta.canonicalPath}`;

    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", meta.robots);
    upsertMeta("name", "googlebot", meta.robots);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertCanonical(canonicalUrl);
  }, [pathname, variant]);

  return null;
};
