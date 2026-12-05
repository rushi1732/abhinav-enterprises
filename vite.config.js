import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-router')) {
            return 'vendor-react';
          }
          if (
            id.includes('node_modules/gsap') ||
            id.includes('node_modules/lenis') ||
            id.includes('node_modules/motion')
          ) {
            return 'vendor-motion';
          }
          return undefined;
        },
      },
    },
  },
});
