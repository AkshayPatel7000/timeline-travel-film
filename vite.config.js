import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const CSP = [
  "default-src 'self'", "connect-src 'self' https://tiles.openfreemap.org", "img-src 'self' data: blob:", "media-src blob:", "font-src 'self' data:",
  "worker-src 'self' blob:", "style-src 'self' 'unsafe-inline'", "script-src 'self'", "form-action 'none'", "base-uri 'none'",
].join('; ');

/** Adds the security policy to the built page only; the dev server needs inline scripts. */
const csp = { name: 'csp', apply: 'build', transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }] };

export default defineConfig({
  base: './',                                  // works at a domain root or in a subfolder
  plugins: [react(), csp],
  build: { chunkSizeWarningLimit: 1500 },      // MapLibre is large and loads only when Days needs it
  test: { environment: 'jsdom' },
});
