import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createServer, defineConfig, loadEnv, type Plugin, type ResolvedConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { renderCvMarkdown, renderLlmsTxt } from "./src/data/cvMarkdown.ts";
import { buildJsonLd, renderRobotsTxt, renderSitemap } from "./src/data/seo.ts";
import { CV } from "./src/data/cv.ts";

const normalizeBasePath = (value: string): string => {
  const trimmedValue = value.trim();

  if (!trimmedValue || trimmedValue === "/") {
    return "/";
  }

  return `/${trimmedValue.replace(/^\/+|\/+$/g, "")}/`;
};

type CvMarkdownModule = typeof import("./src/data/cvMarkdown.ts");

const buildDate = new Date().toISOString().slice(0, 10);

const TEXT_FILES: Record<string, (mod: CvMarkdownModule) => string> = {
  "cv.md": (mod) => mod.renderCvMarkdown(),
  "llms.txt": (mod) => mod.renderLlmsTxt(),
  "robots.txt": () => renderRobotsTxt(),
  "sitemap.xml": () => renderSitemap(buildDate),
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

function structuredData(): Plugin {
  return {
    name: "structured-data",
    transformIndexHtml(html, ctx) {
      const pagePath = ctx.path.replace(/index\.html$/, "");
      const isPage = ctx.path.endsWith("index.html");
      return {
        html: html.replaceAll("%SITE_URL%", CV.website),
        tags: isPage
          ? [
              {
                tag: "script",
                attrs: { type: "application/ld+json" },
                children: buildJsonLd(pagePath, buildDate),
                injectTo: "head",
              },
            ]
          : [],
      };
    },
  };
}

// Renders each page to static HTML after the client build, so crawlers and AI agents that
// don't run JavaScript still get the full CV. main.tsx hydrates it in the browser.
function prerender(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "prerender",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const server = await createServer({
        configFile: false,
        root: config.root,
        logLevel: "error",
        appType: "custom",
        server: { middlewareMode: true, hmr: false, ws: false },
        plugins: [react()],
      });
      try {
        const { PAGE_RENDERERS } = (await server.ssrLoadModule("/src/entry-server.tsx")) as {
          PAGE_RENDERERS: Record<string, () => string>;
        };
        for (const [page, render] of Object.entries(PAGE_RENDERERS)) {
          const file = resolve(config.root, config.build.outDir, page);
          const html = await readFile(file, "utf8");
          const placeholder = '<div id="root"></div>';
          if (!html.includes(placeholder)) {
            throw new Error(`prerender: ${placeholder} not found in ${page}`);
          }
          await writeFile(file, html.replace(placeholder, `<div id="root">${render()}</div>`));
        }
      } finally {
        await server.close();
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
    plugins: [react(), tailwindcss(), cvTextFiles(), structuredData(), prerender()],
    build: {
      rollupOptions: {
        input: {
          main: resolve(import.meta.dirname, "index.html"),
          cv: resolve(import.meta.dirname, "cv/index.html"),
          fieldTracing: resolve(import.meta.dirname, "case-studies/field-tracing/index.html"),
          notFound: resolve(import.meta.dirname, "404.html"),
        },
      },
    },
  };
});
