import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/UserCRMCampaign': {
        target: 'http://localhost:62194',
        changeOrigin: true
      },
      '/api': {
        target: 'http://localhost:62194',
        changeOrigin: true
      }
    }
  }
})
