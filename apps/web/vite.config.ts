import { defineConfig } from "vite"
import { devtools } from "@tanstack/devtools-vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { fileURLToPath } from "node:url"

const config = defineConfig({
  resolve: {
    alias: {
      "@workspace/ui/components": fileURLToPath(
        new URL("../../packages/ui/src/components", import.meta.url),
      ),
      "@workspace/ui/lib": fileURLToPath(
        new URL("../../packages/ui/src/lib", import.meta.url),
      ),
      "@workspace/ui/globals.css": fileURLToPath(
        new URL("../../packages/ui/src/styles/globals.css", import.meta.url),
      ),
    },
    tsconfigPaths: true,
  },
  plugins: [devtools(), tailwindcss(), tanstackStart(), viteReact()],
})

export default config
