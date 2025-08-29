import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    proxy: {
      '/api/contact': {
        target: 'https://pcwglkclynvczlvgzzrm.supabase.co/functions/v1/contact-form',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/contact/, ''),
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            proxyReq.setHeader('Authorization', 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjd2dsa2NseW52Y3psdmd6enJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5NDIxNjUsImV4cCI6MjA2ODUxODE2NX0.1kbVvvB5ymqlcRclf9__MWZ5I2j4KMWh4HNqO4YliBY');
          });
        },
      },
    },
  },
});
