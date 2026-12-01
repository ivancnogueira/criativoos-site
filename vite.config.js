import fs from "node:fs";
import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import {
  createSiteVariantPlugin,
  loadVariantJson,
  normalizeVariantId,
} from "./scripts/vite-variant-plugin.mjs";

const hasHero1CharacterPng = fs.existsSync(
  path.resolve(process.cwd(), "public/images/hero-cyber-operator-v2.png")
);

export default defineConfig(({ command, mode }) => {
  const rootDir = process.cwd();
  const env = loadEnv(mode, rootDir, "");
  const variantId = normalizeVariantId(
    process.env.VITE_SITE_VARIANT || env.VITE_SITE_VARIANT || "official"
  );
  const variantConfig = loadVariantJson(rootDir, variantId);
  const isBuild = command === "build";

  return {
    plugins: [
      react(),
      createSiteVariantPlugin({
        rootDir,
        variantId,
        env,
        isBuild,
      }),
    ],
    define: {
      __HAS_HERO1_CHARACTER_PNG__: JSON.stringify(hasHero1CharacterPng),
      __SITE_VARIANT__: JSON.stringify(variantId),
      __SALES_PAGE_ONLY__: JSON.stringify(Boolean(variantConfig.salesPageOnly)),
    },
    server: {
      port: 5175,
    },
    build: {
      outDir: "dist",
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom"],
            motion: ["gsap", "lucide-react"],
          },
        },
      },
    },
  };
});
