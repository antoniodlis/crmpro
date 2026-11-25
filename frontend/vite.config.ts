import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
      '/workflow-automation': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
      '/web_api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
      '/me': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
