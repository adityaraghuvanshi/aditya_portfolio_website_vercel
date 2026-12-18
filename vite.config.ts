import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import { createHash } from "node:crypto"
import { readFileSync } from "node:fs"
import path from "path"

/**
 * The loader paints from index.html alone: its CSS is inline, and the main stylesheet is fetched as a high-priority
 * preload that src/main.tsx applies before React renders, so it no longer blocks the first paint.
 * The inline <style> is allowed by its sha256 in the CSP header (vercel.json), not by 'unsafe-inline'. The build
 * fails when that hash is missing, so editing the loader CSS can never silently break the page in production.
 */
function loaderFirst(): Plugin {
  return {
    name: "loader-first",
    apply: "build",
    enforce: "post",
    // runs on the final emitted index.html, after Vite has inlined and processed everything
    generateBundle(_, bundle) {
      const asset = bundle["index.html"]
      if (!asset || asset.type !== "asset") throw new Error("loader-first: index.html not found in the bundle")
      const html = String(asset.source)
      const out = html.replace(/<link rel="stylesheet"([^>]*?)>/, '<link rel="preload" as="style" data-app-css$1>')
      if (out === html) throw new Error("loader-first: main stylesheet link not found in index.html")

      const csp = readFileSync(path.resolve(__dirname, "vercel.json"), "utf8")
      for (const [, css] of out.matchAll(/<style>([\s\S]*?)<\/style>/g)) {
        const hash = `'sha256-${createHash("sha256").update(css, "utf8").digest("base64")}'`
        if (!csp.includes(hash)) {
          throw new Error(`loader-first: add ${hash} to style-src in vercel.json (the inline loader CSS changed)`)
        }
      }
      asset.source = out
    },
  }
}

export default defineConfig({
  plugins: [react(), loaderFirst()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
