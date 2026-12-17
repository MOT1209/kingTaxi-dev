import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base stays '/' so routes like /play/taxi work directly (BrowserRouter, model URLs).
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
  },
});
