import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const vite = await createServer({
  configFile: resolve('vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const markup = renderToString(createElement(App));
  const outputPath = resolve('dist/index.html');
  const html = await readFile(outputPath, 'utf8');
  const root = '<div id="root"></div>';

  if (!html.includes(root)) {
    throw new Error('Could not find the application root in dist/index.html');
  }

  const prerendered = html.replace(root, `<div id="root">${markup}</div>`);
  await writeFile(outputPath, prerendered);
  console.log(`Prerendered portfolio HTML (${markup.length.toLocaleString()} characters).`);
} finally {
  await vite.close();
}
