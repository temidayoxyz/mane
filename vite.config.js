import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/mane/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        scents: resolve(__dirname, 'scents.html'),
        atelier: resolve(__dirname, 'atelier.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
