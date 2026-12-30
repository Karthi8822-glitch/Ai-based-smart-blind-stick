import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function nexusSwVersionPlugin(): Plugin {
  return {
    name: 'nexus-sw-cache-version',
    apply: 'build',
    closeBundle() {
      const swPath = path.resolve(process.cwd(), 'dist/sw.js')
      if (!fs.existsSync(swPath)) return
      const buildVersion = new Date().toISOString().replace(/[-:.TZ]/g, '')
      const content = fs.readFileSync(swPath, 'utf-8')
      fs.writeFileSync(swPath, content.replace('__NEXUS_CACHE_VERSION__', buildVersion), 'utf-8')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), nexusSwVersionPlugin()],
})
