import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { viteSingleFile } from "vite-plugin-singlefile"

// Site tek HTML dosyası olur ve çift tıklayınca açılır: dist/index.html
// Fotoğraflar dist/fotograflar/ içinde ayrı durur, derlemeden değiştirilebilir.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
})
