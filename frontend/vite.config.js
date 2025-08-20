import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    port: 5173,
    host: true,
    // Optional: if you prefer a dev proxy instead of setting VITE_BACKEND_URL
    // proxy: {
    //   '/chat': 'http://localhost:8000',
    //   '/health': 'http://localhost:8000',
    //   '/pdfs': 'http://localhost:8000',
    // },
  },
});
