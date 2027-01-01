import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import react from '@vitejs/plugin-react';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  publicDir: "public",
  define: {
    'process.env.NODE_ENV': '"production"'
  },
  base: "/systems/fvtt-genesys-dice-tray/",
  server: {
    port: 30001,
    open: "/",
    proxy: {
      "^(?!/systems/fvtt-genesys-dice-tray)": "http://localhost:24567/",
      "/socket.io": {
        target: "ws://localhost:24567",
        ws: true,
      },
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: false,
    sourcemap: true,
    lib: {
      name: "fvtt-genesys-dice-tray",
      entry: resolve(__dirname, "src/fvtt-genesys-dice-tray.ts"),
      formats: ["es"],
      fileName: "fvtt-genesys-dice-tray"
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});
