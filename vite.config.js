import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, existsSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const name = 'CV-DevOps-Intern.html'
const source = fileURLToPath(new URL('../' + name, import.meta.url))
const target = fileURLToPath(new URL('./public/' + name, import.meta.url))
const pdf = 'Tran-Quoc-Cuong-DevOps-Intern.pdf'
const pdfSource = fileURLToPath(new URL('../' + pdf, import.meta.url))
const pdfTarget = fileURLToPath(new URL('./public/' + pdf, import.meta.url))

// A standalone checkout uses the committed snapshot.
function syncCv() {
  if (!existsSync(source)) return
  if (!existsSync(pdfSource) || statSync(source).mtimeMs > statSync(pdfSource).mtimeMs) {
    execFileSync('python', [fileURLToPath(new URL('./export_cv.py', import.meta.url))])
  }
  copyFileSync(pdfSource, pdfTarget)
  copyFileSync(source, target)
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'sync-html-cv',
      configResolved: syncCv,
      configureServer(server) {
        if (!existsSync(source)) return
        server.watcher.add(source)
        server.watcher.on('change', (file) => {
          if (file.replaceAll('\\', '/') === source.replaceAll('\\', '/'))
            syncCv()
        })
      },
    },
  ],
})
