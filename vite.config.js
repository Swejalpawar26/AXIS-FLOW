import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // The hybrid reviews layer tries the PHP API first (api/reviews.php),
      // then falls back to IndexedDB. Start the PHP server with:
      //   php -S localhost:8000
      // when you want the API to be the active backend.
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
});
