// Refaz public/itens/*.webp a partir dos modelos 3D. Rodar ao mudar um item.
// Precisa do Playwright: PW=/caminho/node_modules/playwright node tools/build-thumbs.mjs
import { build } from 'esbuild'; import { writeFileSync } from 'node:fs';
const { chromium } = await import((process.env.PW ?? 'playwright') + (process.env.PW ? '/index.mjs' : ''));
const js = (await build({ entryPoints: ['landing/thumbs.ts'], bundle: true, write: false, format: 'iife', minify: true })).outputFiles[0].text;
const b = await chromium.launch({ channel: 'chromium', args: ['--use-angle=metal', '--enable-gpu'] }); const p = await b.newPage(); p.on('pageerror', e => console.error(e.message)); await p.setContent('<body></body>'); await p.addScriptTag({ content: js });
const all = await p.evaluate(() => window.shoot()); let kb = 0; for (const [k, v] of Object.entries(all)) { const d = Buffer.from(v.split(',')[1], 'base64'); kb += d.length / 1024; writeFileSync(`public/itens/${k}.webp`, d); } console.log(Object.keys(all).length, 'imagens', Math.round(kb), 'KB'); await b.close();
