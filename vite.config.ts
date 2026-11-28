import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { generateSitemapXml } from "./src/seo/sitemapGenerator";

function dynamicSitemapPlugin(): Plugin {
  const sitemapMiddleware = (req: any, res: any, next: () => void) => {
    const reqPath = (req.url || "").split("?")[0];
    if (reqPath === "/sitemap.xml" || reqPath === "/sitemap-pages.xml") {
      try {
        const xml = generateSitemapXml("https://productreviews.review");
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/xml; charset=utf-8");
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader("Cache-Control", "public, max-age=300, s-maxage=300");
        res.setHeader("Content-Length", Buffer.byteLength(xml, "utf8"));
        if (req.method === "HEAD") {
          res.end();
          return;
        }
        res.end(xml);
        return;
      } catch (err) {
        console.warn("[vite dynamic-sitemap] Error generating sitemap:", err);
      }
    }
    next();
  };

  return {
    name: "dynamic-sitemap-middleware",
    configureServer(server) {
      server.middlewares.use(sitemapMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(sitemapMiddleware);
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), dynamicSitemapPlugin()],
  server: {
    port: 3000,
    host: "0.0.0.0"
  }
});
