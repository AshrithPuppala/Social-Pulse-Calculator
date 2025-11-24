import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    // Replace process.cwd() with path.resolve('.') to avoid type errors when Node types are missing
    const env = loadEnv(mode, path.resolve('.'), '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        proxy: {
          '/api': {
            target: 'http://localhost:8000',
            changeOrigin: true,
            secure: false,
          }
        }
      },
      plugins: [react()],
      build: {
        outDir: 'build',
      },
      resolve: {
        alias: {
          // Replace __dirname with path.resolve('.') as __dirname is not available in some ESM/TS contexts
          '@': path.resolve('.'),
        }
      }
    };
});