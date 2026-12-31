// Empacota o código da landing (public/landing.js).
import { build } from 'esbuild';
await build({ entryPoints: ['landing/main.ts'], outfile: 'public/landing.js', bundle: true, format: 'esm', minify: true, target: 'es2020', legalComments: 'none' });
console.log('public/landing.js pronto');
