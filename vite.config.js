import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'development' ? '/' : '/', 
  server: {
    host: '0.0.0.0',
    port: 3002,
    open: true,
  },
  build: {
    outDir: 'dist',
  },
}));