import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  // sockjs-client expects Node's `global` object, which doesn't exist in the
  // browser. Without this, the app crashes on load with a blank white screen.
  define: {
    global: 'globalThis'
  }
});
