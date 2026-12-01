import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';

function devHomePrerender(): Plugin {
  return {
    name: 'dev-home-prerender',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0] ?? '';
        if (url !== '/' && url !== '/index.html') return next();
        try {
          const fs = await import('node:fs/promises');
          const rawHtml = await fs.readFile(new URL('./index.html', import.meta.url), 'utf8');
          const transformed = await server.transformIndexHtml(url, rawHtml);
          const { render } = await server.ssrLoadModule('/src/entry-server.tsx');
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(transformed.replace('<!--app-html-->', render()));
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [devHomePrerender()],
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        'ai-agent': fileURLToPath(new URL('./ai-agent/index.html', import.meta.url)),
        computer: fileURLToPath(new URL('./computer/index.html', import.meta.url)),
        'vibe-coding': fileURLToPath(new URL('./vibe-coding/index.html', import.meta.url)),
        history: fileURLToPath(new URL('./history/index.html', import.meta.url)),
        finance: fileURLToPath(new URL('./finance/index.html', import.meta.url)),
        fitness: fileURLToPath(new URL('./fitness/index.html', import.meta.url)),
        food: fileURLToPath(new URL('./food/index.html', import.meta.url)),
        music: fileURLToPath(new URL('./music/index.html', import.meta.url)),
      },
    },
  },
});
