import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import { readdir, readFile, writeFile } from 'node:fs/promises';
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

  const assetFiles = await readdir(resolve('dist/assets'));
  const portraitAsset = assetFiles.find((file) => file.startsWith('rei-') && /\.(png|jpe?g|webp)$/i.test(file));
  if (!portraitAsset) throw new Error('Could not locate the bundled Rei portrait in dist/assets');
  const markupWithBundledAssets = markup.replaceAll('/src/assets/rei.png', `/assets/${portraitAsset}`);
  const prerendered = html.replace(root, `<div id="root">${markupWithBundledAssets}</div>`);
  await writeFile(outputPath, prerendered);
  console.log(`Prerendered portfolio HTML (${markupWithBundledAssets.length.toLocaleString()} characters); portrait: ${portraitAsset}.`);
} finally {
  await vite.close();
}
