import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    cssCodeSplit: false,           // combine CSS
    assetsInlineLimit: 100000000,  // inline images/fonts
    rollupOptions: {
      input: path.resolve(__dirname, 'index.html'),
      output: {
        entryFileNames: `index.js`,        // no hash
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'index.css';            // no hash for CSS
          }
          return assetInfo.name;
        },
        manualChunks: undefined,           // disables code splitting
      },
    },
  },
})
