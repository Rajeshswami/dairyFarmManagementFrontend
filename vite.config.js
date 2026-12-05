import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return
          }

          if (
            id.includes('react-dom') ||
            id.includes('/react/') ||
            id.includes('react-router')
          ) {
            return 'react-vendor'
          }

          if (
            id.includes('react-bootstrap') ||
            id.includes('/bootstrap/')
          ) {
            return 'ui-vendor'
          }

          if (
            id.includes('jspdf') ||
            id.includes('xlsx')
          ) {
            return 'report-vendor'
          }

          if (id.includes('axios')) {
            return 'http-vendor'
          }
        },
      },
    },
  },
})
