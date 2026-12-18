import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"
import { heroFontsReady, preloadPortrait } from "@/lib/hero-assets"

/**
 * In production the main stylesheet arrives as a preload (see vite.config.ts) so it never delays the loader's first
 * paint. Apply it, then render once it and the hero's fonts are in, so the hero is laid out once, styled, in its own
 * fonts. In dev there is no such link. The loader covers the page meanwhile.
 */
function applyAppCss(): Promise<void> {
  const preload = document.querySelector<HTMLLinkElement>("link[data-app-css]")
  if (!preload) return Promise.resolve()
  return new Promise((resolve) => {
    // a new stylesheet link reuses the preloaded file and reliably fires load (a rel switch may not)
    const sheet = document.createElement("link")
    sheet.rel = "stylesheet"
    sheet.crossOrigin = preload.crossOrigin
    sheet.onload = sheet.onerror = () => resolve()
    sheet.href = preload.href
    preload.after(sheet)
  })
}

// decode the portrait while the rest gets ready (the loader waits on the same promise). The fonts are asked for only
// once the stylesheet that declares them is applied.
preloadPortrait()

// a cap so nothing can hold the render back for long
const capped = (p: Promise<void>, ms: number) => Promise.race([p, new Promise<void>((r) => window.setTimeout(r, ms))])

capped(applyAppCss().then(heroFontsReady), 5000).then(() => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
