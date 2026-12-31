// Empacota a engine do quarto (public/room.js) e o código da landing (public/landing.js).
import { build } from 'esbuild';
await build({ entryPoints: ['lib/room/index.ts'], outfile: 'public/room.js', bundle: true, format: 'esm', minify: true, target: 'es2020', legalComments: 'none' });
await build({ entryPoints: ['landing/main.ts'], outfile: 'public/landing.js', bundle: true, format: 'esm', minify: true, target: 'es2020', legalComments: 'none' });
console.log('public/room.js e public/landing.js prontos');
