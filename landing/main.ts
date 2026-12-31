// Landing: um único quarto 3D atrás da página inteira. Cada seção pede uma cena.
import Lenis from 'lenis';
import { BOSSES, ITEMS, bossOf, itemOf } from '../lib/core/catalog';
import { BODY, CLASSES, CLASS_KEYS, RACES, randomBody, type Body } from '../lib/core/hero';
import { play } from '../lib/ui/sound';
import type { BossKind, DevClass } from '../lib/core/types';
import type { Loadout, Room } from '../lib/room/engine';
type DayPhase = Parameters<Room['setSky']>[0]; type WeatherKind = Parameters<Room['setSky']>[1];

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!, root = document.documentElement; const still = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer: fine)').matches; const wide = () => innerWidth >= 900; const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
let touched = false; const fx = (n: string) => play(n, touched); addEventListener('pointerdown', () => { touched = true; }, { once: true });
let saved = false; try { saved = !!localStorage.getItem('habitexe.save'); } catch { /* sem armazenamento */ }
if (saved) document.querySelectorAll<HTMLAnchorElement>('a[data-play]').forEach(a => { a.href = '/home'; if (!a.classList.contains('s')) a.textContent = 'continuar jogando'; });

// ---------- estado ----------
let room: Room | null = null, scene = '', cls: DevClass = 'frontend', body: Body = { ...BODY }, boss: BossKind = 'bug', level = 0, arenaBoss: BossKind = 'bug'; let sky: [DayPhase, WeatherKind] = ['night', 'clear'];
const ROOMS: [number, string, Loadout][] = [
  [1, 'Cadeira da cozinha, monitor de tubo e a pizza de terça.', { desk: 'desk_basic', chair: 'chair_simple', monitor: 'monitor_crt', keyboard: 'keyboard_membrane', peripherals: 'periph_simple_mouse', pc: 'pc_beige', window: 'window_round', wall: 'wall_poster', environment: 'env_messy', pet: 'pet_duck' }],
  [4, 'Faxina feita, cadeira gamer e um gato que não paga aluguel.', { desk: 'desk_normal', chair: 'chair_gamer', monitor: 'monitor_24', keyboard: 'keyboard_mechanical', peripherals: 'periph_gaming_mouse', pc: 'pc_beige', window: 'window_round', wall: 'wall_neon', environment: 'env_plant', pet: 'pet_cat' }],
  [9, 'Três telas, torre de vidro e a cidade inteira na janela.', { desk: 'desk_standing', chair: 'chair_herman_miller', monitor: 'monitor_triple', keyboard: 'keyboard_custom_rgb', peripherals: 'periph_stream_deck', pc: 'pc_glass', window: 'window_panoramic', wall: 'wall_neon', environment: 'env_pro_lighting', pet: 'pet_drone' }],
  [12, 'Trono, portal neon e o bug que virou bicho de estimação.', { desk: 'desk_waterfall', chair: 'chair_throne', monitor: 'monitor_triple', keyboard: 'keyboard_custom_rgb', peripherals: 'periph_stream_deck', pc: 'pc_reactor', window: 'window_neon', wall: 'wall_floppy', environment: 'env_pro_lighting', pet: 'pet_bug' }],
];
let hub: Loadout = { ...ROOMS[0][2] };
const dress = (): Loadout => ({ body: JSON.stringify(body), cls, rank: scene === 'setup' && level === 3 ? '2' : '1', outfit: `set_${cls}`, hat: `hat_${cls}` });
const paint = () => room?.setLoadout({ ...(scene === 'setup' ? ROOMS[level][2] : hub), ...dress() });

// ---------- cenas ----------
const insets = () => { if (!room) return; const W = innerWidth, H = innerHeight, w = wide(); const none = { left: 0, right: 0, top: 0, bottom: 0 }; const L: Record<string, typeof none> = w ? { hero: { left: W * 0.3, right: 0, top: 10, bottom: 0 }, classes: { left: W * 0.34, right: 0, top: 76, bottom: H * 0.17 }, golpe: { left: W * 0.24, right: 0, top: 120, bottom: 20 }, chefes: { ...none, left: W * 0.27, top: 40, bottom: H * 0.2 }, setup: { left: W * 0.26, right: 0, top: 60, bottom: 20 }, ceu: { left: W * 0.3, right: 0, top: 50, bottom: 0 }, fim: { ...none, bottom: W / H > 1.55 ? 0 : H * 0.42 } } : { hero: { ...none, top: 96, bottom: H * 0.5 }, classes: { ...none, top: 60, bottom: H * 0.58 }, golpe: { ...none, top: 120, bottom: H * 0.52 }, chefes: { ...none, top: 50, bottom: H * 0.55 }, setup: { ...none, top: 56, bottom: H * 0.46 }, ceu: { ...none, top: 56, bottom: H * 0.42 }, fim: { ...none, bottom: H * 0.46 } }; room.setInsets(L[scene] ?? none); };
function enter(next: string) {
  if (next === scene || !room) return; const prev = scene; scene = next; root.dataset.at = next; if (next === 'off') { setTimeout(() => { if (scene === 'off') room?.setVisible(false); }, 500); return; } const r = room; r.setVisible(true);
  const go = () => {
    if (scene !== next) return; r.setCamera(null); r.setArena(null); r.setTerminal(null); r.setBoss(null); r.setPace(3.4); { const w: [DayPhase, WeatherKind] = next === 'ceu' ? sky : [next === 'golpe' ? 'sunset' : 'night', 'clear']; r.setSky(w[0], w[1]); } paint(); insets();
    if (next === 'hero') { r.setView('room', true); r.setCamera({}, wide() ? 1.22 : 1.12); }
    if (next === 'classes') { r.setView('avatar', true); setTimeout(() => scene === 'classes' && r.emote(), 500); }
    if (next === 'golpe') { r.setView('boss', true); r.setBoss(boss); r.showBoss(true); }
    if (next === 'chefes') r.setArena(arenaBoss, short(arenaBoss));
    if (next === 'setup') { r.setView('start', true); r.setCamera(CAMS[level], wide() ? 1.12 : 1); }
    if (next === 'ceu') r.setView('window', true);
    if (next === 'fim') { r.setView('monitor', true); r.setPace(1.5); r.setTerminal(prompt()); setTimeout(() => { if (scene === 'fim') { r.setView('crt'); } }, 350); }
  };
  if (prev && prev !== 'off') r.cut(go); else go();
}
const CAMS: Parameters<Room['setCamera']>[0][] = [{ dir: [1, 0.74, 1] }, { dir: [0.8, 0.5, 1.1], w: 8.4, h: 7.4 }, { dir: [1.25, 0.42, 0.75], w: 8, h: 6.8 }, { dir: [1, 0.6, 1], w: 8.6, h: 7.6 }];
const secs = [...document.querySelectorAll<HTMLElement>('[data-scene]')];
let sy = -1; function onScroll() {
  const y = scrollY, H = innerHeight, mid = H * 0.5; if (room && ready) { const s = secs.find(e => { const b = e.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; }); if (s) enter(s.dataset.scene!); }
  const h = $('#top'); if (Math.abs(y - sy) > 6 || y < 10) { h.classList.toggle('up', y > sy && y > 160 && !h.contains(document.activeElement)); h.classList.toggle('solid', y > 40); sy = y; }
  const b = $('#setup').getBoundingClientRect(), k = Math.min(3, Math.max(0, Math.floor(-b.top / (b.height - H) * 4))); if (k !== level) setLevel(k);
}
function setLevel(k: number) { level = k; $('#lvn').textContent = String(ROOMS[k][0]); $('#lvt').textContent = ROOMS[k][1]; const b = $('#lvn'); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); if (scene === 'setup') { paint(); room?.setCamera(CAMS[k], wide() ? 1.12 : 1); if (k === 3) room?.cheer(); } }
$('#lvt').textContent = ROOMS[0][1];

// ---------- classes ----------
let scr = 0; function scramble(el: HTMLElement, to: string) { cancelAnimationFrame(scr); if (still) { el.textContent = to; return; } const t0 = performance.now(), G = '#%&/<>*+=01'; const f = (t: number) => { const n = (t - t0) / 34; el.textContent = [...to].map((c, i) => (i < n - 3 ? c : i < n ? G[(i * 7 + Math.floor(n)) % G.length] : '')).join('') || ' '; if (n < to.length + 3) scr = requestAnimationFrame(f); else el.textContent = to; }; scr = requestAnimationFrame(f); }
function pickClass(c: DevClass, quiet = false) { cls = c; const d = CLASSES[c]; $('#classes').style.setProperty('--c', d.color); if (quiet) $('#cn').textContent = d.short; else scramble($('#cn'), d.short); $('#cb').textContent = d.blurb; $('#cp').textContent = d.perk; $('#cw').textContent = d.weapon; document.querySelectorAll<HTMLElement>('#cls button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === c))); links(); drawMoves(); if (quiet) return; fx('tap'); paint(); setTimeout(() => scene === 'classes' && room?.emote(), 120); }
$('#cls').innerHTML = CLASS_KEYS.map(c => `<button type="button" data-k="${c}" style="--b:${CLASSES[c].color}"><img src="/itens/class_${c}.webp" alt="" width="118" height="118">${CLASSES[c].short}</button>`).join(''); $('#cls').onclick = e => { const b = (e.target as HTMLElement).closest('button'); if (b) pickClass(b.dataset.k as DevClass); };
const links = () => { if (!saved) document.querySelectorAll<HTMLAnchorElement>('a[data-play]').forEach(a => { a.href = `/start?classe=${cls}`; }); };
$('#dice').onclick = () => { body = randomBody(); const others = CLASS_KEYS.filter(c => c !== cls); pickClass(others[Math.floor(Math.random() * others.length)]); $('#combo').textContent = `${RACES.find(r => r.key === body.race)!.name}, ${body.height > 0.66 ? 'alto' : body.height < 0.33 ? 'baixinho' : 'altura média'}, ${body.muscle > 0.6 ? 'fortão' : body.weight > 0.6 ? 'gordinho' : 'na dele'}`; fx('coin'); };

// ---------- combate ----------
const MOVES = [['Beber água', 12, 'easy', '#00ff88'], ['Codar 30 minutos', 20, 'medium', '#ffc93c'], ['Dormir antes da meia-noite', 34, 'hard', '#ff5470']] as const; const MAX = 100; let hp = MAX, dead = false, hits = 0;
const power = (i: number) => { const [, d, diff] = MOVES[i]; let v: number = d; if (cls === 'backend' && diff === 'hard') v *= 1.3; if (cls === 'mobile' && diff === 'easy') v *= 1.6; if (cls === 'qa' && hp < 40) v *= 1.5; if (cls === 'data') v *= 1 + Math.min(0.5, hits * 0.1); const crit = (cls === 'security' && !hits) || (cls === 'frontend' && (hits + 1) % 4 === 0); return { v: Math.round(v * (crit ? 2 : 1)), crit }; };
function drawMoves() { document.querySelectorAll<HTMLElement>('#moves b').forEach((b, i) => { const p = power(i); b.textContent = `${p.v}${p.crit ? '!' : ''}`; }); }
function drawHp() { const d = bossOf(boss); $('#golpe').style.setProperty('--b', d.color); $('#golpe').style.setProperty('--h', String(hp / MAX)); $('#bn').textContent = d.name; $('#hpn').textContent = `${hp} de ${MAX}`; drawMoves(); }
$('#moves').innerHTML = MOVES.map(([n, , , c]) => `<button type="button" style="--d:${c}"><i></i>${n}<b></b></button>`).join('');
$('#moves').onclick = e => { const b = (e.target as HTMLElement).closest('button'); if (!b || dead) return; const { v, crit } = power([...b.parentElement!.children].indexOf(b)); hits++; const next = Math.max(0, hp - v), kill = !next; if (kill) dead = true; hp = next; b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 160); room?.attack(v, crit, kill); fx('tap'); setTimeout(() => { drawHp(); fx(crit ? 'crit' : 'hit'); if (!kill) return; const k = $('#ko'); setTimeout(() => { k.classList.add('on'); fx('level'); }, 700); setTimeout(() => { k.classList.remove('on'); boss = BOSSES[(BOSSES.findIndex(x => x.kind === boss) + 1) % BOSSES.length].kind; hp = MAX; hits = 0; dead = false; drawHp(); if (scene === 'golpe') room?.setBoss(boss); }, 2600); }, still || !room ? 0 : 880); };

// ---------- chefes ----------
const short = (k: BossKind) => ({ bug: 'Null', deadline: 'Deadline', legacy: 'Golem', merge: 'Merge', meeting: 'Reunião', panic: 'Kernel Panic' })[k];
function pickBoss(k: BossKind, quiet = false) { arenaBoss = k; const d = bossOf(k), l = itemOf(d.loot)!; $('#chefes').style.setProperty('--b', d.color); $('#bq').textContent = d.line; $('#bd').textContent = `Vencendo até domingo, ele larga: ${l.name}.`; $<HTMLImageElement>('#bl').src = `/itens/${l.key}.webp`; document.querySelectorAll<HTMLElement>('#bosses button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k))); if (!quiet) { fx('hit'); if (scene === 'chefes') room?.cut(() => room?.setArena(k, short(k))); } }
$('#bosses').innerHTML = BOSSES.map(b => `<button type="button" data-k="${b.kind}" style="--b:${b.color}"><img src="/itens/boss_${b.kind}.webp" alt="" width="92" height="92">${b.name.split(',')[0]}</button>`).join(''); $('#bosses').onclick = e => { const b = (e.target as HTMLElement).closest('button'); if (b && b.dataset.k !== arenaBoss) pickBoss(b.dataset.k as BossKind); };

// ---------- céu ----------
const SKY: [string, DayPhase, WeatherKind][] = [['manhã', 'morning', 'clear'], ['tarde', 'day', 'clear'], ['pôr do sol', 'sunset', 'clear'], ['noite', 'night', 'clear'], ['chuva', 'night', 'rain'], ['neve', 'day', 'snow'], ['tempestade', 'night', 'storm']];
const pickSky = (i: number, quiet = false) => { sky = [SKY[i][1], SKY[i][2]]; [...$('#sky').children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); if (!quiet) { fx('tap'); room?.cut(() => { if (scene === 'ceu') room?.setSky(...sky); }); } };
$('#sky').innerHTML = SKY.map(s => `<button type="button">${s[0]}</button>`).join(''); $('#sky').onclick = e => { const b = (e.target as HTMLElement).closest('button'); if (b) pickSky([...$('#sky').children].indexOf(b)); };

// ---------- itens ----------
const LOOT = ITEMS.filter(i => !i.cls); const COLS = () => getComputedStyle($('#grid')).gridTemplateColumns.split(' ').length;
function pickItem(k: string, quiet = false) { const i = itemOf(k)!; $<HTMLImageElement>('#di').src = `/itens/${k}.webp`; $('#dn').textContent = i.name; $('#dt').textContent = i.note; $('#dp').textContent = i.loot ? `só cai de ${bossOf(i.loot).name}` : i.price ? `${i.price} moedas, a partir do nível ${i.level}` : 'já vem com você'; document.querySelectorAll<HTMLElement>('#grid button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k))); if (!quiet) fx('tap'); }
$('#grid').innerHTML = LOOT.map(i => `<button type="button" data-k="${i.key}" aria-label="${i.name.replace(/"/g, '&quot;')}"><img src="/itens/${i.key}.webp" alt="" loading="lazy" width="92" height="92"></button>`).join(''); const onItem = (e: Event) => { const b = (e.target as HTMLElement).closest<HTMLElement>('button'); if (b && b.getAttribute('aria-pressed') !== 'true') pickItem(b.dataset.k!, e.type !== 'click'); }; $('#grid').onclick = onItem; if (fine) $('#grid').addEventListener('pointerover', onItem);
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { const n = COLS(); [...$('#grid').children].forEach((b, i) => (b as HTMLElement).style.setProperty('--t', `${Math.min(460, (i % n + Math.floor(i / n)) * 30)}ms`)); $('#grid').classList.add('in'); o.disconnect(); } }, { threshold: 0.08 }).observe($('#grid'));

// ---------- fim: o que se digita aparece no monitor 3D ----------
const nome = $<HTMLInputElement>('#nome'); const prompt = () => ['$ habit init', '> nome do herói:', nome.value || '...']; nome.oninput = () => { if (scene === 'fim') room?.setTerminal(prompt()); fx('tap'); }; $('#init').onsubmit = e => { e.preventDefault(); location.href = saved ? '/home' : `/start?classe=${cls}&nome=${encodeURIComponent(nome.value.trim())}`; };

// ---------- terminal da abertura: cada comando acontece no quarto ----------
const CMDS: [string, string, () => void][] = [
  ['habit done treinar --hard', '<u>+60 XP  +40 moedas</u>', () => { room?.cheer(); room?.reward('+60xp'); }],
  ['habit shop buy cadeira-gamer', 'entregue no quarto', () => { hub = { ...hub, chair: 'chair_gamer' }; paint(); }],
  ['habit shop buy neon', 'fecha a tag, por favor', () => { hub = { ...hub, wall: 'wall_neon' }; paint(); }],
  ['habit pet add gato', 'ele vai deitar no teclado', () => { hub = { ...hub, pet: 'pet_cat' }; paint(); }],
  ['habit shop buy ultrawide', '200 colunas, sem culpa', () => { hub = { ...hub, monitor: 'monitor_ultrawide', desk: 'desk_waterfall' }; paint(); }],
];
async function terminal() {
  const log = $('#log'), lines: string[] = []; const show = (cur = '') => { log.innerHTML = [...lines.slice(wide() ? -4 : 0, wide() ? undefined : 0), `<span><b>$</b> ${cur}<s></s></span>`].join('\n'); };
  if (still) { lines.push(`<span><b>$</b> ${CMDS[0][0]}</span>`, `<span>${CMDS[0][1]}</span>`); log.innerHTML = lines.join('\n'); return; } show();
  for (let i = 0; ; i = (i + 1) % CMDS.length) { while (scene !== 'hero' || document.hidden) await wait(400); if (!i && lines.length) { hub = { ...ROOMS[0][2] }; paint(); lines.length = 0; } await wait(1500); const [c, out, run] = CMDS[i]; for (let n = 1; n <= c.length; n++) { show(c.slice(0, n)); await wait(34 + (n % 5) * 9); } await wait(260); if (scene === 'hero') run(); lines.push(`<span><b>$</b> ${c}</span>`, `<span>${out}</span>`); if (!wide()) log.innerHTML = `<span>${out}</span>`; else show(); await wait(1900); }
}

// ---------- rolagem, cursor, ímã, konami ----------
const lenis = still ? null : new Lenis({ lerp: 0.1 }); if (lenis) { const f = (t: number) => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); } addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { room?.resize($('#room').clientWidth, $('#room').clientHeight); insets(); });
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')!); if (!t) return; e.preventDefault(); if (lenis) lenis.scrollTo(t, { duration: 1.1 }); else t.scrollIntoView(); t.tabIndex = -1; t.focus({ preventScroll: true }); }));
if (fine) {
  const cur = $('#cur'), mag = [...document.querySelectorAll<HTMLElement>('[data-magnet]')]; addEventListener('pointermove', e => { root.classList.add('c'); cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; const t = e.target as HTMLElement; cur.classList.toggle('on', !!t.closest?.('a,button,label')); cur.style.visibility = t.closest?.('input') ? 'hidden' : ''; room?.look(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
    if (!still) for (const m of mag) { const b = m.getBoundingClientRect(), dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height / 2; m.style.transform = Math.hypot(dx, dy) < 130 ? `translate(${dx * 0.18}px,${dy * 0.24}px)` : ''; } }, { passive: true }); document.addEventListener('mouseleave', () => root.classList.remove('c'));
}
let kc = 0; const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']; addEventListener('keydown', e => { touched = true; kc = e.key === KONAMI[kc] || e.key.toLowerCase() === KONAMI[kc] ? kc + 1 : e.key === KONAMI[0] ? 1 : 0; if (kc === KONAMI.length) { kc = 0; body = { ...randomBody(), race: 'infernal', skin: 'f4', height: 1, muscle: 1 }; hub = { ...ROOMS[3][2] }; paint(); room?.cheer(); fx('level'); const t = $('#toast'); t.textContent = 'Modo lendário: quarto nível 12 liberado aqui na página'; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 4200); } });

// ---------- abertura ----------
pickClass('frontend', true); pickBoss('bug', true); pickSky(3, true); pickItem('pet_cat', true); drawHp(); let ready = false; const bar = (v: number) => $('#bar').style.setProperty('--v', `${v}%`); const reveal = () => { $('#boot').classList.add('off'); setTimeout(() => $('#boot').remove(), 400); };
let seen = still || scrollY > 200 || !!location.hash; try { seen ||= !!sessionStorage.getItem('intro'); sessionStorage.setItem('intro', '1'); } catch { /* segue */ }
async function boot() {
  bar(20); const safety = setTimeout(() => { reveal(); root.dataset.at ??= 'hero'; $('#hero').classList.add('in'); }, 9000);
  try {
    const url = '/room.js'; const { createRoom } = await import(url) as typeof import('../lib/room/index'); bar(55); await Promise.all([document.fonts.load('32px "Press Start 2P"'), document.fonts.load('700 32px "JetBrains Mono"')]).catch(() => {}); scene = 'boot'; const cv = $<HTMLCanvasElement>('#room');
    await new Promise<void>(ok => { room = createRoom(cv, { loadout: { ...hub, ...dress() }, phase: 'night', view: seen ? 'room' : 'crt', reducedMotion: still, interactive: false, maxPixelRatio: fine ? 1.75 : 1.5, quality: fine ? 'high' : 'normal', onReady: ok }); if (new URLSearchParams(location.search).has('dev')) (window as unknown as { room: Room }).room = room; }); bar(100); clearTimeout(safety); const r = room!; let skip = false; const stop = () => { skip = true; }; for (const t of ['pointerdown', 'wheel', 'keydown', 'touchstart']) addEventListener(t, stop, { once: true, passive: true }); const pause = async (ms: number) => { for (let i = 0; i < ms && !skip; i += 40) await wait(40); };
    if (!seen) { r.setTerminal(['']); reveal(); const L = ['$ habit.exe', '> montando quarto', '> acordando herói', '+1 chefe à solta']; for (let i = 0; i < L.length; i++) { if (!i) for (let n = 2; n <= L[0].length && !skip; n += 2) { r.setTerminal([L[0].slice(0, n)]); await pause(50); } r.setTerminal(L.slice(0, i + 1)); await pause(230); } await pause(200); r.setPace(1.9); r.setView('room'); scene = 'hero'; root.dataset.at = 'hero'; r.setCamera({}, wide() ? 1.22 : 1.12); insets(); setTimeout(() => $('#hero').classList.add('in'), skip ? 0 : 620); setTimeout(() => { if (scene === 'hero') { r.setPace(3.4); r.setTerminal(null); } }, 2400); }
    else { scene = ''; reveal(); $('#hero').classList.add('in'); } ready = true; onScroll(); void terminal();
  } catch (e) { console.warn('quarto 3D indisponível', e); clearTimeout(safety); reveal(); root.dataset.at = 'hero'; $('#hero').classList.add('in'); void terminal(); }
}
void boot();
