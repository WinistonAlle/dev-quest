// Empacota a engine do quarto para a landing estática (public/room.js).
import { build } from 'esbuild';
await build({ entryPoints: ['lib/room/index.ts'], outfile: 'public/room.js', bundle: true, format: 'esm', minify: true, target: 'es2020', legalComments: 'none' });
console.log('public/room.js pronto');
