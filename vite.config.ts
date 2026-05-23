
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Tích hợp trực tiếp mã API vào biến môi trường của ứng dụng
    'process.env.API_KEY': JSON.stringify('AIzaSyCo3faTYIJIqqICzot0h-bvOGtaQbMnVsQ')
  },
  server: {
    port: 5173,
    open: true
  }
});
