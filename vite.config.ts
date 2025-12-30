import { defineConfig } from 'vite';
import { crx } from '@crxjs/vite-plugin';
import manifest from './src/manifest.json';

export default defineConfig({
  plugins: [crx({ manifest: manifest as any })],
  build: {
    sourcemap: 'inline',
    rollupOptions: {
      input: {
        popup: 'src/popup/popup.html',
        offscreen: 'src/offscreen/offscreen.html'
      }
    }
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
