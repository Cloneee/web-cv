import { resolve } from "node:path";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { renderCvMarkdown, renderLlmsTxt } from "./src/data/cvMarkdown.ts";

const normalizeBasePath = (value: string): string => {
  const trimmedValue = value.trim();

  if (!trimmedValue || trimmedValue === "/") {
    return "/";
  }

  return `/${trimmedValue.replace(/^\/+|\/+$/g, "")}/`;
};

type CvMarkdownModule = typeof import("./src/data/cvMarkdown.ts");

const TEXT_FILES: Record<string, (mod: CvMarkdownModule) => string> = {
  "cv.md": (mod) => mod.renderCvMarkdown(),
  "llms.txt": (mod) => mod.renderLlmsTxt(),
};

// Generates /cv.md and /llms.txt from src/data/cv.ts so the AI-readable CV never drifts
// from the printable one.
function cvTextFiles(): Plugin {
  return {
    name: "cv-text-files",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const fileName = (req.url || "").split("?")[0].replace(/^\//, "");
        const render = TEXT_FILES[fileName];
        if (!render) {
          return next();
        }
        // Loaded through Vite on each request so edits to cv.ts show without a restart
        const mod = (await server.ssrLoadModule("/src/data/cvMarkdown.ts")) as CvMarkdownModule;
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end(render(mod));
      });
    },
    generateBundle() {
      for (const [fileName, render] of Object.entries(TEXT_FILES)) {
        this.emitFile({
          type: "asset",
          fileName,
          source: render({ renderCvMarkdown, renderLlmsTxt }),
        });
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const base = env.VITE_BASE_PATH || (mode === "github-pages" ? "/" : "/");

  return {
    base: normalizeBasePath(base),
    plugins: [react(), tailwindcss(), cvTextFiles()],
    build: {
      rollupOptions: {
        input: {
          main: resolve(import.meta.dirname, "index.html"),
          cv: resolve(import.meta.dirname, "cv/index.html"),
        },
      },
    },
  };
});
