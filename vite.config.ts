import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => {
  const isSingle = mode === 'single';

  return {
    plugins: [react(), tailwindcss(), ...(isSingle ? [viteSingleFile()] : [])],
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
    preview: {
      allowedHosts: [
        'multiple-husked-scorecard.ngrok-free.dev',
        '.ngrok-free.dev',
        '.ngrok-free.app',
      ],
    },
    ...(isSingle
      ? {
          build: {
            outDir: 'dist-single',
            emptyOutDir: true,
            assetsInlineLimit: 100000000,
          },
        }
      : {}),
  };
});
