import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    cssCodeSplit: true,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        // Do not speculative-preload the authenticated shell on the PIN gate.
        deps.filter((dep) => !/SiteApp|motion|icons|framer|lucide/i.test(dep)),
    },
  },
})
