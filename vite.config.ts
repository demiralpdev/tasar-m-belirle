import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { viteSingleFile } from "vite-plugin-singlefile"

// Her tasarım tek HTML dosyası olur ve çift tıklayınca açılır: TASARIM=1 | 2
// Fotoğraflar dist/fotograflar/ içinde ayrı durur, derlemeden değiştirilebilir.
const tasarim = process.env.TASARIM ?? "1"

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  build: {
    emptyOutDir: tasarim === "1",
    rollupOptions: { input: path.resolve(import.meta.dirname, `tasarim-${tasarim}.html`) },
  },
})
