import { mkdirSync, readFileSync, writeFileSync } from "fs"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import path from "path"
import { fileURLToPath } from "url"
import { organization, pageUrl, seo, seoFor } from "./src/content/seo.ts"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

// O GitHub Pages não permite configurar cabeçalhos. A política vai no próprio HTML.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://api.emailjs.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-src 'none'",
  "upgrade-insecure-requests",
].join("; ")

/** Gera um HTML por rota, com título, descrição e endereço próprios, além de 404, sitemap e robots. */
function staticPages(): Plugin {
  return {
    name: "jvr-static-pages",
    apply: "build",
    closeBundle() {
      const dist = path.resolve(__dirname, "dist")
      const template = readFileSync(path.join(dist, "index.html"), "utf8")

      const render = (route: string) => {
        const { title, description, noindex } = seoFor(route)
        const head = `<meta http-equiv="Content-Security-Policy" content="${CSP}" />
    <script type="application/ld+json">${JSON.stringify(organization).replace(/</g, "\\u003c")}</script>
  </head>`
        return template
          .replace(/<meta charset="UTF-8" \/>/, `$&\n    ${head.split("\n")[0]}`)
          .replace("</head>", head.split("\n").slice(1).join("\n"))
          .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`)
          .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, (_, start) => start + escape(description))
          .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + escape(title))
          .replace(/(<meta property="og:url" content="|<link rel="canonical" href=")[^"]*/g, (_, start) => start + pageUrl(route))
          .replace(/(<meta name="robots" content=")[^"]*/, (_, start) => start + (noindex ? "noindex" : "index, follow"))
          .replace('<div id="root"></div>', () => `<div id="root"></div>\n    <noscript><h1>${escape(title)}</h1><p>${escape(description)}</p><p>Ative o JavaScript para ver a página completa ou escreva para jvr.solucoes8@gmail.com.</p></noscript>`)
      }

      for (const route of Object.keys(seo)) {
        const folder = path.join(dist, route)
        mkdirSync(folder, { recursive: true })
        writeFileSync(path.join(folder, "index.html"), render(route))
      }
      writeFileSync(path.join(dist, "404.html"), render("/404"))

      const urls = Object.keys(seo).filter((route) => !seo[route].noindex).map((route) => `  <url><loc>${pageUrl(route)}</loc></url>`)
      writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`)
      writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${pageUrl("/")}sitemap.xml\n`)
    },
  }
}

export default defineConfig(() => ({
  plugins: [react(), staticPages()],
  // Keep the production build at the domain root for the custom GitHub Pages domain.
  base: "/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // O Three.js fica em um arquivo próprio, baixado só quando a cena 3D aparece.
  build: { chunkSizeWarningLimit: 700 },
}))
