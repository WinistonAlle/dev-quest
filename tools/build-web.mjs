// Build de produção: exporta o app e põe a landing na raiz.
import { execSync } from 'node:child_process';
import { readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
const sh = c => execSync(c, { stdio: 'inherit' });
sh('node tools/build-landing.mjs');
sh('npx expo export -p web');
renameSync('dist/index.html', 'dist/app.html');
// WhatsApp e afins só aceitam a imagem do card com endereço completo.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const page = readFileSync('dist/landing.html', 'utf8');
writeFileSync('dist/index.html', host ? page.replace('content="/og-3.jpg"', `content="https://${host}/og-3.jpg"`) : page);
rmSync('dist/landing.html');
