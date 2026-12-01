import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeVariantId } from "./vite-variant-plugin.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const [mode = "build", rawVariant = "official", ...extraArgs] = process.argv.slice(2);
const variantId = normalizeVariantId(rawVariant);

const viteArgs =
  mode === "dev"
    ? [...extraArgs]
    : mode === "preview"
      ? ["preview", ...extraArgs]
      : ["build", ...extraArgs];

console.log(`🚀 Executando Vite (${mode}) para a variante: ${variantId}`);

const viteBin = path.join(ROOT, "node_modules", "vite", "bin", "vite.js");
const child = spawn(process.execPath, [viteBin, ...viteArgs], {
  cwd: ROOT,
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_SITE_VARIANT: variantId,
  },
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
