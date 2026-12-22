// npm install && node build.mjs [output file]  ->  one self-contained index.html
import { build } from 'esbuild'; import { readFileSync as r, writeFileSync as w } from 'fs';
const OUT = process.argv[2] || 'index.html';
const F = 'node_modules/', fonts = [['Instrument Sans', '400 700', '@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal'], ['Jost', '500', '@fontsource/jost/files/jost-latin-500-normal'], ['Bodoni Moda', '500', '@fontsource/bodoni-moda/files/bodoni-moda-latin-500-normal'], ['Italiana', '400', '@fontsource/italiana/files/italiana-latin-400-normal'], ['Syncopate', '400', '@fontsource/syncopate/files/syncopate-latin-400-normal'], ['Pinyon Script', '400', '@fontsource/pinyon-script/files/pinyon-script-latin-400-normal']]
  .map(([n, wt, p]) => `@font-face{font-family:"${n}";font-weight:${wt};font-display:block;src:url(data:font/woff2;base64,${r(F + p + '.woff2').toString('base64')}) format("woff2")}`).join('\n');
const o = await build({ entryPoints: ['src/ui.js'], bundle: true, write: false, minify: true, format: 'iife', target: 'safari16', legalComments: 'inline' });
const js = o.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
w(OUT, r('src/index.html', 'utf8').replace('/*CSS*/', () => fonts + '\n' + r('src/style.css', 'utf8')).replace('/*JS*/', () => js));
console.log(OUT, (r(OUT).length / 1e6).toFixed(2) + ' MB');
