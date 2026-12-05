import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';

// Render the public landing page into the production shell for crawlers and
// visitors before JavaScript loads. The client hydrates the same markup.
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const markup = renderToString(createElement(App));
  const path = 'dist/index.html';
  const html = await readFile(path, 'utf8');
  await writeFile(path, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`));
} finally {
  await server.close();
}
