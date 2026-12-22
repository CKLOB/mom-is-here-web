import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// "/" is the static landing (index.html); every other route is the React app (app.html).
// Vercel does the same through vercel.json; this mirrors it for `vite dev` and `vite preview`.
const toApp = (req: { url?: string }, _res: unknown, next: () => void) => {
  const path = (req.url ?? '/').split('?')[0];
  if (path !== '/' && !path.includes('.') && !/^\/(@|src\/|node_modules\/)/.test(path)) req.url = '/app.html';
  next();
};
const spaFallback: Plugin = {
  name: 'spa-fallback',
  configureServer: (server) => void server.middlewares.use(toApp),
  configurePreviewServer: (server) => void server.middlewares.use(toApp),
};

export default defineConfig({
  plugins: [react(), spaFallback],
  build: { rollupOptions: { input: { index: 'index.html', app: 'app.html' } } },
});
