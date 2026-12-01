import fs from "node:fs";
import path from "node:path";

export const VALID_VARIANTS = ["official", "silvana", "dieni"];
const IMAGE_EXT_REGEX = /\.(webp|jpe?g|png|avif)$/i;
const VIRTUAL_MODULE_ID = "virtual:partner-assets";
const RESOLVED_VIRTUAL_MODULE_ID = "\0" + VIRTUAL_MODULE_ID;

export function normalizeVariantId(raw) {
  const clean = String(raw || "official").trim().toLowerCase();
  if (!VALID_VARIANTS.includes(clean)) {
    throw new Error(
      `VITE_SITE_VARIANT invalido: "${raw}". Valores aceitos: ${VALID_VARIANTS.join(", ")}.`
    );
  }
  return clean;
}

export function loadVariantJson(rootDir, variantId) {
  const filePath = path.join(rootDir, "src", "config", "variants", `${variantId}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Arquivo de configuracao da variante ausente: ${filePath}`);
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function listImagesInDir(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXT_REGEX.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true, sensitivity: "base" }));
}

function findMatchingImage(rootDir, relDirs, candidateBasenames) {
  for (const relDir of relDirs) {
    const absDir = path.join(rootDir, "public", relDir);
    const files = listImagesInDir(absDir);
    for (const base of candidateBasenames) {
      const found = files.find((name) => {
        const stem = name.replace(IMAGE_EXT_REGEX, "").toLowerCase();
        return stem === base.toLowerCase();
      });
      if (found) {
        const cleanRel = relDir.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
        return `/${cleanRel}/${found}`;
      }
    }
  }
  return undefined;
}

export function scanSinglePartnerAssets(rootDir, partnerId) {
  const baseRel = `images/partners/${partnerId}`;
  const formatsRel = `${baseRel}/formatos`;
  const galleryRel = `${baseRel}/galeria`;

  const ogImage = findMatchingImage(rootDir, [baseRel], ["og", "og-image", "capa-og"]);

  const formats = {
    carrossel: findMatchingImage(
      rootDir,
      [formatsRel, baseRel],
      ["carrossel", "01-carrossel", "formato-carrossel"]
    ),
    feed: findMatchingImage(
      rootDir,
      [formatsRel, baseRel],
      ["feed", "rosto", "post", "02-feed", "formato-feed"]
    ),
    stories: findMatchingImage(
      rootDir,
      [formatsRel, baseRel],
      ["stories", "story", "03-stories", "formato-stories"]
    ),
    anuncio: findMatchingImage(
      rootDir,
      [formatsRel, baseRel],
      ["anuncio", "ads", "criativo-anuncio", "04-anuncio", "formato-anuncio"]
    ),
    editorial: findMatchingImage(
      rootDir,
      [formatsRel, baseRel],
      ["editorial", "reels", "calendario", "05-editorial", "formato-editorial"]
    ),
  };

  const cockpit = {
    chatPreview: findMatchingImage(rootDir, [baseRel, formatsRel], ["cockpit-chat", "cockpit-1"]),
    reelsPrimary: findMatchingImage(rootDir, [baseRel, formatsRel], ["cockpit-reels", "cockpit-2"]),
    reelsSecondary: findMatchingImage(
      rootDir,
      [baseRel, formatsRel],
      ["cockpit-editorial", "cockpit-3"]
    ),
  };

  const whatsapp = {
    carrosselPreview: findMatchingImage(rootDir, [baseRel, formatsRel], ["whatsapp-1", "wa-1"]),
    ajustePreview: findMatchingImage(rootDir, [baseRel, formatsRel], ["whatsapp-2", "wa-2"]),
  };

  const galleryFiles = listImagesInDir(path.join(rootDir, "public", galleryRel));
  const gallery = galleryFiles.map((name) => `/${galleryRel}/${name}`);

  return {
    ogImage,
    formats,
    cockpit,
    whatsapp,
    gallery,
  };
}

export function scanPartnerAssetsManifest(rootDir, variantId, isBuild) {
  const manifest = {};
  const idsToScan =
    isBuild && variantId !== "official"
      ? [variantId]
      : VALID_VARIANTS.filter((id) => id !== "official");

  for (const id of idsToScan) {
    manifest[id] = scanSinglePartnerAssets(rootDir, id);
  }
  return manifest;
}

function escapeHtmlAttr(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMetaTag(html, attr, key, content) {
  const safe = escapeHtmlAttr(content);
  const regex = new RegExp(
    `(<meta\\s+[^>]*${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*content=")([^"]*)("[^>]*>)`,
    "i"
  );
  if (regex.test(html)) {
    return html.replace(regex, `$1${safe}$3`);
  }
  const reverseRegex = new RegExp(
    `(<meta\\s+[^>]*content=")([^"]*)("[^>]*${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*>)`,
    "i"
  );
  if (reverseRegex.test(html)) {
    return html.replace(reverseRegex, `$1${safe}$3`);
  }
  return html;
}

function replaceLinkHref(html, selectorRegex, newHref) {
  const safe = escapeHtmlAttr(newHref);
  return html.replace(selectorRegex, `$1${safe}$3`);
}

function inferImageMimeType(urlOrPath) {
  const lower = String(urlOrPath || "").toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".avif")) return "image/avif";
  return "image/jpeg";
}

function sanitizeTrackingId(raw, pattern) {
  const clean = String(raw || "").trim();
  if (!clean) return "";
  return pattern.test(clean) ? clean : "";
}

function buildTrackingSnippets(tracking) {
  const headParts = [];
  const bodyParts = [];

  const metaPixelId = sanitizeTrackingId(tracking.metaPixelId, /^\d{5,24}$/);
  if (metaPixelId) {
    headParts.push(`    <!-- Meta Pixel -->
    <script>
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '${metaPixelId}');
      fbq('track', 'PageView');
    </script>`);
    bodyParts.push(
      `    <noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1" alt="" /></noscript>`
    );
  }

  const gtmId = sanitizeTrackingId(tracking.gtmId, /^GTM-[A-Z0-9]{4,16}$/i);
  if (gtmId) {
    headParts.push(`    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','${gtmId}');</script>`);
    bodyParts.push(
      `    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`
    );
  }

  const ga4Id = sanitizeTrackingId(tracking.ga4Id, /^G-[A-Z0-9]{4,20}$/i);
  if (ga4Id) {
    headParts.push(`    <!-- Google Analytics 4 -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${ga4Id}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${ga4Id}');
    </script>`);
  }

  const clarityId = sanitizeTrackingId(tracking.clarityId, /^[a-z0-9]{6,20}$/i);
  if (clarityId) {
    headParts.push(`    <!-- Microsoft Clarity -->
    <script type="text/javascript">
      (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${clarityId}");
    </script>`);
  }

  return {
    headHtml: headParts.join("\n"),
    bodyHtml: bodyParts.join("\n"),
  };
}

function buildPartnerRobotsTxt(variantName) {
  return `# Robots.txt - ${variantName}
# Permite bots de previa social (WhatsApp, Instagram, Facebook, X) para exibir og:image corretamente
# A desindexacao em buscadores e feita via meta robots e header X-Robots-Tag: noindex, follow

User-agent: facebookexternalhit
Allow: /

User-agent: Facebot
Allow: /

User-agent: WhatsApp
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: TelegramBot
Allow: /

User-agent: Discordbot
Allow: /

User-agent: Slackbot
Allow: /

User-agent: *
Allow: /
`;
}

function buildPartnerHtaccess(officialBaseUrl) {
  const cleanOfficial = officialBaseUrl.replace(/\/+$/, "");
  return `# ==============================================================================
# Fallback SPA, Redirect de Rotas Centrais e Noindex - Hostinger / Apache / LiteSpeed
# Gerado automaticamente no build de coprodutora do CriativoOS
# ==============================================================================
<IfModule mod_mime.c>
  AddType text/plain .txt
  AddType application/manifest+json .webmanifest
</IfModule>

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Rotas operacionais centrais permanecem no dominio principal
  RewriteRule ^(obrigado|changelog|suporte|suporte/admin)/?$ ${cleanOfficial}/$1 [R=302,L,QSA]

  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
  Header set X-Frame-Options "SAMEORIGIN"
  <FilesMatch "\\.(html)$">
    Header set X-Robots-Tag "noindex, follow"
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>
  <FilesMatch "\\.(js|css)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(svg|webp|png|jpg|jpeg|woff2)$">
    Header set Cache-Control "public, max-age=3600, must-revalidate"
  </FilesMatch>
</IfModule>
`;
}

function removeIfExists(targetPath) {
  if (fs.existsSync(targetPath)) {
    fs.rmSync(targetPath, { recursive: true, force: true });
  }
}

export function createSiteVariantPlugin({ rootDir, variantId, env, isBuild }) {
  const variantConfig = loadVariantJson(rootDir, variantId);
  const upperId = variantId.toUpperCase();

  const readEnv = (key) => String(env[key] || process.env[key] || "").trim();
  const resolveTrack = (key, fallback) =>
    readEnv(`${key}_${upperId}`) || readEnv(key) || String(fallback || "").trim();

  const resolvedTracking = {
    metaPixelId: resolveTrack("VITE_META_PIXEL_ID", variantConfig.tracking?.metaPixelId),
    gtmId: resolveTrack("VITE_GTM_ID", variantConfig.tracking?.gtmId),
    ga4Id: resolveTrack("VITE_GA4_ID", variantConfig.tracking?.ga4Id),
    clarityId: resolveTrack("VITE_CLARITY_ID", variantConfig.tracking?.clarityId),
  };

  return {
    name: "criativoos-site-variant",

    configureServer(server) {
      const partnersDir = path.join(rootDir, "public", "images", "partners");
      server.watcher.add(partnersDir);
      const invalidate = (filePath) => {
        if (!filePath || !filePath.replace(/\\/g, "/").includes("/public/images/partners/")) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
        }
        server.ws.send({ type: "full-reload", path: "*" });
      };
      server.watcher.on("add", invalidate);
      server.watcher.on("unlink", invalidate);
    },

    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID;
      }
      return null;
    },

    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        const manifest = scanPartnerAssetsManifest(rootDir, variantId, isBuild);
        return `export const PARTNER_DETECTED_ASSETS = ${JSON.stringify(manifest, null, 2)};`;
      }
      return null;
    },

    transformIndexHtml(html) {
      let out = html;
      const detected =
        variantId !== "official" ? scanSinglePartnerAssets(rootDir, variantId) : null;

      if (variantId !== "official") {
        const domain = (
          readEnv("VITE_SITE_DOMAIN") ||
          variantConfig.seo.canonicalDomain ||
          variantConfig.officialBaseUrl
        ).replace(/\/+$/, "");

        const canonicalUrl = `${domain}/`;
        const ogImagePath =
          variantConfig.seo.ogImage && variantConfig.seo.ogImage !== "/og-criativoos.jpg"
            ? variantConfig.seo.ogImage
            : detected?.ogImage || variantConfig.seo.ogImage || "/og-criativoos.jpg";

        const ogImageAbs = /^https?:\/\//i.test(ogImagePath)
          ? ogImagePath
          : `${domain}${ogImagePath.startsWith("/") ? ogImagePath : `/${ogImagePath}`}`;
        const ogImageMime = inferImageMimeType(ogImageAbs);

        out = out.replace(
          /<title>[\s\S]*?<\/title>/i,
          `<title>${escapeHtmlAttr(variantConfig.seo.title)}</title>`
        );
        out = replaceMetaTag(out, "name", "description", variantConfig.seo.description);
        out = replaceMetaTag(out, "name", "author", variantConfig.seo.siteName);
        out = replaceMetaTag(out, "name", "publisher", variantConfig.seo.siteName);
        out = replaceMetaTag(out, "name", "robots", variantConfig.seo.robots);
        out = replaceMetaTag(out, "name", "googlebot", variantConfig.seo.robots);
        out = replaceMetaTag(out, "name", "apple-mobile-web-app-title", variantConfig.seo.siteName);

        out = replaceLinkHref(
          out,
          /(<link\s+rel="canonical"\s+href=")([^"]*)(")/i,
          canonicalUrl
        );
        out = replaceLinkHref(
          out,
          /(<link\s+rel="alternate"\s+hreflang="pt-BR"\s+href=")([^"]*)(")/i,
          canonicalUrl
        );
        out = replaceLinkHref(
          out,
          /(<link\s+rel="alternate"\s+hreflang="x-default"\s+href=")([^"]*)(")/i,
          canonicalUrl
        );

        // Remove referencias a arquivos exclusivos do dominio principal (sitemap, llms, humans)
        out = out.replace(/^[ \t]*<link\s+rel="sitemap"[^>]*>[ \t]*\r?\n?/gim, "");
        out = out.replace(
          /^[ \t]*<link\s+rel="alternate"\s+type="text\/plain"[^>]*>[ \t]*\r?\n?/gim,
          ""
        );
        out = out.replace(/^[ \t]*<link\s+rel="author"[^>]*>[ \t]*\r?\n?/gim, "");

        // Open Graph & Twitter Cards proprios da coprodutora
        out = replaceMetaTag(out, "property", "og:site_name", variantConfig.seo.siteName);
        out = replaceMetaTag(out, "property", "og:url", canonicalUrl);
        out = replaceMetaTag(out, "property", "og:title", variantConfig.seo.ogTitle);
        out = replaceMetaTag(out, "property", "og:description", variantConfig.seo.ogDescription);
        out = replaceMetaTag(out, "property", "og:image", ogImageAbs);
        out = replaceMetaTag(out, "property", "og:image:secure_url", ogImageAbs);
        out = replaceMetaTag(out, "property", "og:image:type", ogImageMime);
        out = replaceMetaTag(out, "property", "og:image:alt", variantConfig.seo.ogImageAlt);

        out = replaceMetaTag(out, "name", "twitter:url", canonicalUrl);
        out = replaceMetaTag(out, "name", "twitter:title", variantConfig.seo.ogTitle);
        out = replaceMetaTag(out, "name", "twitter:description", variantConfig.seo.ogDescription);
        out = replaceMetaTag(out, "name", "twitter:image", ogImageAbs);
        out = replaceMetaTag(out, "name", "twitter:image:alt", variantConfig.seo.ogImageAlt);

        // Substitui o JSON-LD da pagina principal por um JSON-LD enxuto da variante
        const partnerJsonLd = {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: variantConfig.seo.title,
          description: variantConfig.seo.description,
          url: canonicalUrl,
          inLanguage: "pt-BR",
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: ogImageAbs,
          },
          isPartOf: {
            "@type": "WebSite",
            name: variantConfig.seo.siteName,
            url: canonicalUrl,
          },
        };
        out = out.replace(
          /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
          `<script type="application/ld+json">\n${JSON.stringify(partnerJsonLd, null, 2)}\n    </script>`
        );
      }

      const { headHtml, bodyHtml } = buildTrackingSnippets(resolvedTracking);
      if (headHtml) {
        out = out.replace("</head>", `${headHtml}\n  </head>`);
      }
      if (bodyHtml) {
        out = out.replace(/(<body[^>]*>)/i, `$1\n${bodyHtml}`);
      }

      return out;
    },

    closeBundle() {
      if (!isBuild) return;
      const distDir = path.join(rootDir, "dist");
      if (!fs.existsSync(distDir)) return;

      // Remove .gitkeep de dentro de dist/images/partners
      const distPartnersDir = path.join(distDir, "images", "partners");
      if (fs.existsSync(distPartnersDir)) {
        const cleanGitkeep = (dir) => {
          for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
              cleanGitkeep(full);
            } else if (entry.name === ".gitkeep") {
              fs.rmSync(full, { force: true });
            }
          }
        };
        cleanGitkeep(distPartnersDir);
      }

      if (variantId === "official") {
        return;
      }

      // Nos builds de coprodutora: remove arquivos de outras parceiras, apresentacoes internas e SEO do dominio principal
      if (fs.existsSync(distPartnersDir)) {
        for (const entry of fs.readdirSync(distPartnersDir, { withFileTypes: true })) {
          if (entry.isDirectory() && entry.name !== variantId) {
            removeIfExists(path.join(distPartnersDir, entry.name));
          }
        }
      }

      removeIfExists(path.join(distDir, "apresentacao"));
      removeIfExists(path.join(distDir, "sitemap.xml"));
      removeIfExists(path.join(distDir, "llms.txt"));
      removeIfExists(path.join(distDir, "llms-full.txt"));
      removeIfExists(path.join(distDir, "humans.txt"));

      fs.writeFileSync(
        path.join(distDir, "robots.txt"),
        buildPartnerRobotsTxt(variantConfig.name),
        "utf8"
      );
      fs.writeFileSync(
        path.join(distDir, ".htaccess"),
        buildPartnerHtaccess(variantConfig.officialBaseUrl),
        "utf8"
      );
    },
  };
}
