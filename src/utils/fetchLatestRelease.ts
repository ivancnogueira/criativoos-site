import { CRIATIVOOS_RELEASE } from "../config/campaignLinks";

export interface ReleaseAssetLink {
  filename: string;
  url: string;
}

export interface DynamicReleaseState {
  version: string;
  releasePageUrl: string;
  windows: ReleaseAssetLink;
  macDmg: ReleaseAssetLink;
  macZip: ReleaseAssetLink;
  linuxAppImage: ReleaseAssetLink;
  linuxTarGz: ReleaseAssetLink;
}

export const INITIAL_RELEASE: DynamicReleaseState = {
  version: CRIATIVOOS_RELEASE.version,
  releasePageUrl: CRIATIVOOS_RELEASE.releasePageUrl,
  windows: {
    filename: CRIATIVOOS_RELEASE.windowsFilename,
    url: CRIATIVOOS_RELEASE.windowsUrl,
  },
  macDmg: {
    filename: CRIATIVOOS_RELEASE.macDmgFilename,
    url: CRIATIVOOS_RELEASE.macDmgUrl,
  },
  macZip: {
    filename: CRIATIVOOS_RELEASE.macZipFilename,
    url: CRIATIVOOS_RELEASE.macZipUrl,
  },
  linuxAppImage: {
    filename: CRIATIVOOS_RELEASE.linuxAppImageFilename,
    url: CRIATIVOOS_RELEASE.linuxAppImageUrl,
  },
  linuxTarGz: {
    filename: CRIATIVOOS_RELEASE.linuxTarGzFilename,
    url: CRIATIVOOS_RELEASE.linuxTarGzUrl,
  },
};

interface RawPainelAsset {
  filename?: string | null;
  url?: string | null;
}

interface RawPainelPayload {
  version?: string | null;
  cleanVersion?: string | null;
  downloads?: {
    windows?: RawPainelAsset | null;
    macDmg?: RawPainelAsset | null;
    macZip?: RawPainelAsset | null;
    linuxAppImage?: RawPainelAsset | null;
    linuxTarGz?: RawPainelAsset | null;
  } | null;
}

function normalizeVersion(rawVersion: unknown, cleanVersion?: unknown): string {
  const raw = String(rawVersion || cleanVersion || "").trim();
  if (!raw) return INITIAL_RELEASE.version;
  return raw.startsWith("v") ? raw : `v${raw}`;
}

function pickAsset(
  asset: Partial<ReleaseAssetLink> | RawPainelAsset | null | undefined,
  fallback: ReleaseAssetLink
): ReleaseAssetLink {
  if (!asset?.url) return fallback;
  return {
    filename: String(asset.filename || fallback.filename),
    url: String(asset.url),
  };
}

function sanitizeReleasePageUrl(rawUrl: unknown): string {
  const url = String(rawUrl || "").trim();
  if (!url || url.includes("github.com/") || url.endsWith("/downloads")) {
    return CRIATIVOOS_RELEASE.releasePageUrl;
  }
  return url;
}

async function fetchJsonSafely(url: string): Promise<unknown | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    if (!contentType.includes("application/json")) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchLatestRelease(): Promise<DynamicReleaseState> {
  const localData = (await fetchJsonSafely(
    "/api/release/latest"
  )) as Partial<DynamicReleaseState> | null;
  if (localData?.version && localData?.windows?.url) {
    return {
      version: normalizeVersion(localData.version),
      releasePageUrl: sanitizeReleasePageUrl(localData.releasePageUrl),
      windows: pickAsset(localData.windows, INITIAL_RELEASE.windows),
      macDmg: pickAsset(localData.macDmg, INITIAL_RELEASE.macDmg),
      macZip: pickAsset(localData.macZip, INITIAL_RELEASE.macZip),
      linuxAppImage: pickAsset(localData.linuxAppImage, INITIAL_RELEASE.linuxAppImage),
      linuxTarGz: pickAsset(localData.linuxTarGz, INITIAL_RELEASE.linuxTarGz),
    };
  }

  const painelBase = CRIATIVOOS_RELEASE.painelUrl.replace(/\/+$/, "");
  const painelData = (await fetchJsonSafely(
    `${painelBase}/api/releases/public-latest`
  )) as RawPainelPayload | null;

  if (painelData && (painelData.version || painelData.cleanVersion) && painelData.downloads) {
    const dl = painelData.downloads;
    return {
      version: normalizeVersion(painelData.version, painelData.cleanVersion),
      releasePageUrl: CRIATIVOOS_RELEASE.releasePageUrl,
      windows: pickAsset(dl.windows, INITIAL_RELEASE.windows),
      macDmg: pickAsset(dl.macDmg, INITIAL_RELEASE.macDmg),
      macZip: pickAsset(dl.macZip, INITIAL_RELEASE.macZip),
      linuxAppImage: pickAsset(dl.linuxAppImage, INITIAL_RELEASE.linuxAppImage),
      linuxTarGz: pickAsset(dl.linuxTarGz, INITIAL_RELEASE.linuxTarGz),
    };
  }

  return INITIAL_RELEASE;
}
