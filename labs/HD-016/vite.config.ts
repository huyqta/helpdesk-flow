import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Trình duyệt gọi cùng origin. Vite mới gửi tiếp tới Nest ở cổng 3000.
      '/api': {
        target: 'http://127.0.0.1:3000',
        rewrite: path => path.replace(/^\/api(?=\/|$)/, ''),
      },
    },
  },
});
