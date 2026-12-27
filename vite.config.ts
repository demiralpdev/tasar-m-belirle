import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { viteSingleFile } from "vite-plugin-singlefile"

// İki sayfa, her biri tek HTML dosyası: dist/index.html ve dist/randevu.html (SAYFA=randevu).
// Fotoğraflar dist/fotograflar/ içinde ayrı durur, derlemeden değiştirilebilir.
const sayfa = process.env.SAYFA ?? "index"

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  build: {
    emptyOutDir: sayfa === "index",
    rollupOptions: { input: path.resolve(import.meta.dirname, `${sayfa}.html`) },
  },
})
