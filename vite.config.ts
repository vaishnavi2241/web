import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    allowedHosts: [
      'multiple-husked-scorecard.ngrok-free.dev',
      '.ngrok-free.dev',
      '.ngrok-free.app',
    ],
  },
});
