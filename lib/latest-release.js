const DEFAULT_REPO = "ivancnogueira/criativo-studio";
const DEFAULT_PAINEL_URL = "https://painel.criativoaistudio.com.br";
const CACHE_TTL_MS = 5 * 60 * 1000;

export const FALLBACK_RELEASE = {
  version: "v1.3.0",
  cleanVersion: "1.3.0",
  publishedAt: null,
  releasePageUrl: "https://criativoos.com.br/changelog",
  windows: {
    filename: "CriativoOS-Setup-1.3.0.exe",
    url: `${DEFAULT_PAINEL_URL}/api/releases/public/windows`,
    sizeBytes: null,
  },
  macDmg: {
    filename: "CriativoOS-1.3.0-universal.dmg",
    url: `${DEFAULT_PAINEL_URL}/api/releases/public/macos`,
    sizeBytes: null,
  },
  macZip: {
    filename: "CriativoOS-1.3.0-universal.zip",
    url: `${DEFAULT_PAINEL_URL}/api/releases/public/macos-zip`,
    sizeBytes: null,
  },
  linuxAppImage: {
    filename: "CriativoOS-1.3.0-x86_64.AppImage",
    url: `${DEFAULT_PAINEL_URL}/api/releases/public/linux`,
    sizeBytes: null,
  },
  linuxTarGz: {
    filename: "CriativoOS-1.3.0-x86_64.tar.gz",
    url: `${DEFAULT_PAINEL_URL}/api/releases/public/linux-targz`,
    sizeBytes: null,
  },
  checksumsUrl: `${DEFAULT_PAINEL_URL}/api/releases/public/checksums`,
  source: "fallback",
};

let releaseCache = {
  cacheKey: null,
  fetchedAt: 0,
  data: null,
};

function pickAsset(assets, matcher, fallbackItem) {
  const found = assets.find((asset) => {
    const name = String(asset?.name || "");
    const lower = name.toLowerCase();
    return Boolean(asset?.browser_download_url) && !lower.endsWith(".blockmap") && matcher(lower, name);
  });
  if (!found) return { ...fallbackItem };
  return {
    filename: String(found.name),
    url: String(found.browser_download_url),
    sizeBytes: Number.isFinite(Number(found.size)) ? Number(found.size) : null,
  };
}

export function parseGithubReleasePayload(ghData) {
  const rawTag = String(ghData?.tag_name || FALLBACK_RELEASE.version).trim();
  const version = rawTag.startsWith("v") ? rawTag : `v${rawTag}`;
  const cleanVersion = version.replace(/^v/i, "");
  const assets = Array.isArray(ghData?.assets) ? ghData.assets : [];

  const windows = pickAsset(assets, (lower) => lower.endsWith(".exe"), FALLBACK_RELEASE.windows);
  const macDmg = pickAsset(assets, (lower) => lower.endsWith(".dmg"), FALLBACK_RELEASE.macDmg);
  const macZip = pickAsset(
    assets,
    (lower) => lower.endsWith(".zip") && (lower.includes("mac") || lower.includes("darwin") || lower.includes("universal")),
    FALLBACK_RELEASE.macZip
  );
  const linuxAppImage = pickAsset(assets, (lower) => lower.endsWith(".appimage"), FALLBACK_RELEASE.linuxAppImage);
  const linuxTarGz = pickAsset(assets, (lower) => lower.endsWith(".tar.gz"), FALLBACK_RELEASE.linuxTarGz);
  const checksumAsset = assets.find((a) => String(a?.name || "").toLowerCase() === "sha256sums.txt");

  return {
    version,
    cleanVersion,
    publishedAt: ghData?.published_at ? String(ghData.published_at) : null,
    releasePageUrl: ghData?.html_url ? String(ghData.html_url) : FALLBACK_RELEASE.releasePageUrl,
    windows,
    macDmg,
    macZip,
    linuxAppImage,
    linuxTarGz,
    checksumsUrl: checksumAsset?.browser_download_url
      ? String(checksumAsset.browser_download_url)
      : FALLBACK_RELEASE.checksumsUrl,
    source: "github-live",
  };
}

export function parsePainelReleasePayload(data) {
  const rawVer = String(data?.version || FALLBACK_RELEASE.version).trim();
  const version = rawVer.startsWith("v") ? rawVer : `v${rawVer}`;
  const cleanVersion = String(data?.cleanVersion || version.replace(/^v/i, ""));
  const dl = data?.downloads || {};
  const mapItem = (item, fallback) =>
    item?.url
      ? {
          filename: String(item.filename || fallback.filename),
          url: String(item.url),
          sizeBytes: Number.isFinite(Number(item.size_bytes)) ? Number(item.size_bytes) : null,
        }
      : { ...fallback };

  return {
    version,
    cleanVersion,
    publishedAt: data?.publishedAt ? String(data.publishedAt) : null,
    releasePageUrl: FALLBACK_RELEASE.releasePageUrl,
    windows: mapItem(dl.windows, FALLBACK_RELEASE.windows),
    macDmg: mapItem(dl.macDmg, FALLBACK_RELEASE.macDmg),
    macZip: mapItem(dl.macZip, FALLBACK_RELEASE.macZip),
    linuxAppImage: mapItem(dl.linuxAppImage, FALLBACK_RELEASE.linuxAppImage),
    linuxTarGz: mapItem(dl.linuxTarGz, FALLBACK_RELEASE.linuxTarGz),
    checksumsUrl: dl.checksums?.url ? String(dl.checksums.url) : FALLBACK_RELEASE.checksumsUrl,
    source: "painel-live",
  };
}

export async function getLatestReleaseInfo({
  painelUrl = process.env.CRIATIVOOS_PAINEL_URL || DEFAULT_PAINEL_URL,
  repo = process.env.CRIATIVOOS_RELEASE_REPO || DEFAULT_REPO,
  fetchImpl = globalThis.fetch,
  forceRefresh = false,
} = {}) {
  if (process.env.CRIATIVOOS_DISABLE_EXTERNAL_RELEASE_FETCH === "1" || typeof fetchImpl !== "function") {
    return { ...FALLBACK_RELEASE, source: "fallback" };
  }

  const cleanPainel = String(painelUrl || DEFAULT_PAINEL_URL).trim().replace(/\/+$/, "");
  const cacheKey = `${cleanPainel}|${repo}`;
  const now = Date.now();
  if (
    !forceRefresh &&
    releaseCache.data &&
    releaseCache.cacheKey === cacheKey &&
    now - releaseCache.fetchedAt < CACHE_TTL_MS
  ) {
    return { ...releaseCache.data, source: "cache" };
  }

  const preferGithub = process.env.CRIATIVOOS_RELEASE_SOURCE === "github";

  if (!preferGithub) {
    try {
      const pRes = await fetchImpl(`${cleanPainel}/api/releases/public-latest`, {
        headers: { Accept: "application/json", "User-Agent": "CriativoOS-Site/1.0" },
        signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(4000) : undefined,
      });
      if (pRes.ok) {
        const pData = await pRes.json();
        if (pData && pData.version && pData.downloads) {
          const parsed = parsePainelReleasePayload(pData);
          releaseCache = { cacheKey, fetchedAt: now, data: parsed };
          return parsed;
        }
      }
    } catch {
      // Tenta fallback abaixo
    }
  }

  try {
    const headers = {
      Accept: "application/vnd.github+json",
      "User-Agent": "CriativoOS-Site/1.0",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetchImpl(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers,
      signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(4000) : undefined,
    });
    if (!res.ok) {
      throw new Error(`GitHub HTTP ${res.status}`);
    }

    const ghData = await res.json();
    const parsed = parseGithubReleasePayload(ghData);
    releaseCache = {
      cacheKey,
      fetchedAt: now,
      data: parsed,
    };
    return parsed;
  } catch {
    if (releaseCache.data && releaseCache.cacheKey === cacheKey) {
      return { ...releaseCache.data, source: "stale-cache" };
    }
    return { ...FALLBACK_RELEASE, source: "fallback" };
  }
}
