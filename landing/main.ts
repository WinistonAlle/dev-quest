// Landing: a página é uma lista de tarefas. O jogo só aparece como recompensa, dentro de uma janela.
import Lenis from 'lenis';
import { DIFF } from '../lib/core/catalog';
import { DRAFT_KEY, parseDraft, type Draft } from '../lib/core/draft';
import { BODY } from '../lib/core/hero';
import type { Loadout, Room } from '../lib/room/engine';

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!; const still = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer: fine)').matches; const esc = (s: string) => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }; const saved = !!read('habitexe.save');
if (saved) document.querySelectorAll<HTMLAnchorElement>('a[data-play]').forEach(a => { a.href = '/home'; a.textContent = a.classList.contains('s') ? 'abrir' : 'abrir minha lista'; });
const LABEL = { daily: 'todo dia', weekly: '1x por semana', once: 'uma vez só' } as const; const pts = (d: Draft) => (d.freq === 'once' ? DIFF[d.diff].todo : DIFF[d.diff].habit)[0];

// ---------- a lista do topo: o que a pessoa escrever vai junto para o cadastro ----------
let mine: Draft[] = saved ? [] : parseDraft(read(DRAFT_KEY)); type Item = Draft & { done?: boolean };
let items: Item[] = [...mine, { name: 'Beber 2 litros de água', diff: 'easy', freq: 'daily' }, { name: 'Ler 10 páginas', diff: 'medium', freq: 'daily' }, { name: 'Organizar as contas', diff: 'medium', freq: 'weekly' }, { name: 'Renovar a CNH', diff: 'hard', freq: 'once' }]; items = items.slice(0, Math.max(4, mine.length));
const row = (i: Item, n: number) => `<li><button type="button" class="it" role="checkbox" aria-checked="${!!i.done}" data-n="${n}"><i class="ck"></i><span><span class="tx">${esc(i.name)}</span><small>${LABEL[i.freq]}, ${DIFF[i.diff].label}</small></span><b>+${pts(i)}</b></button></li>`;
function totals() { const d = items.filter(i => i.done); $('#bar i').style.transform = `scaleX(${d.length / items.length})`; $('#coins b').textContent = String(d.reduce((a, i) => a + pts(i), 0)); }
const draw = () => { $('#list').innerHTML = items.map(row).join(''); totals(); }; draw();
$('#list').onclick = e => { const b = (e.target as HTMLElement).closest('button'); if (!b) return; const i = items[+b.dataset.n!]; i.done = !i.done; b.setAttribute('aria-checked', String(i.done)); totals(); if (i.done) { const r = b.querySelector('.ck')!.getBoundingClientRect(); wave(r.left + 15, r.top + 15); } };
let freq: Draft['freq'] = 'daily'; const setFreq = (f: Draft['freq']) => { freq = f; document.querySelectorAll<HTMLElement>('#freq button').forEach(b => { const on = b.dataset.f === f; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; }); }; setFreq('daily');
$('#freq').onclick = e => { const b = (e.target as HTMLElement).closest('button'); if (b) setFreq(b.dataset.f as Draft['freq']); }; $('#freq').onkeydown = e => { const o = ['daily', 'weekly', 'once'] as const, k = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: 2, ArrowUp: 2 } as Record<string, number>)[e.key]; if (!k) return; e.preventDefault(); setFreq(o[(o.indexOf(freq) + k) % 3]); $(`#freq [data-f=${freq}]`).focus(); };
const keep = (d: Draft) => { mine = parseDraft(JSON.stringify([d, ...mine])); try { localStorage.setItem(DRAFT_KEY, JSON.stringify(mine)); } catch { /* sem armazenamento */ } };
$('#add').onsubmit = e => { e.preventDefault(); const f = $<HTMLInputElement>('#nome'), name = f.value.trim(); if (!name) { f.focus(); return; } if (items.some(i => i.name === name)) { $('#kept').textContent = 'Esse já está na lista.'; return; } const d: Draft = { name, diff: 'medium', freq }; if (!saved) keep(d); items = [d, ...items].slice(0, Math.max(5, mine.length)); f.value = ''; draw(); $('#kept').textContent = saved ? 'Aqui é só demonstração. Abra a sua lista para anotar de verdade.' : 'Guardado. Vai estar na sua lista quando você começar.'; };
$('#date').textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

// ---------- fundo do topo: os quadradinhos do histórico ----------
const cv = $<HTMLCanvasElement>('#cells'), g = cv.getContext('2d')!; const heat = new Map<number, number>(), SZ = 34; let cols = 0, rows = 0, raf = 0, waves: { x: number; y: number; t: number }[] = []; const TONE = ['#0b2a1e', '#0d4a31', '#0a7a4c'];
function size() { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio); cv.width = r.width * d; cv.height = r.height * d; g.setTransform(d, 0, 0, d, 0, 0); cols = Math.ceil(r.width / SZ); rows = Math.ceil(r.height / SZ); paint(performance.now()); }
function paint(t: number) {
  raf = 0; g.clearRect(0, 0, cols * SZ, rows * SZ); waves = waves.filter(w => t - w.t < 1100); for (const w of waves) { const rad = (t - w.t) * 0.85, a = 1 - (t - w.t) / 1100; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (Math.abs(Math.hypot(i * SZ + 17 - w.x, j * SZ + 17 - w.y) - rad) < 24) heat.set(j * cols + i, Math.max(heat.get(j * cols + i) ?? 0, a)); }
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const h = heat.get(j * cols + i) ?? 0; g.fillStyle = h > 0.05 ? TONE[Math.min(2, Math.floor(h * 3))] : '#0c0e14'; g.fillRect(i * SZ + 2, j * SZ + 2, SZ - 4, SZ - 4); }
  for (const [k, v] of heat) { if (v < 0.05) heat.delete(k); else heat.set(k, v * 0.945); } if (heat.size || waves.length) raf = requestAnimationFrame(paint);
}
const kick = () => { if (!raf) raf = requestAnimationFrame(paint); }; const wave = (x: number, y: number) => { if (still) return; const r = cv.getBoundingClientRect(); waves.push({ x: x - r.left, y: y - r.top, t: performance.now() }); kick(); };
new ResizeObserver(size).observe(cv); if (fine && !still) $('#hero').addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); heat.set(Math.floor((e.clientY - r.top) / SZ) * cols + Math.floor((e.clientX - r.left) / SZ), 1); kick(); }, { passive: true });

// ---------- semana e histórico ----------
const DAYS = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom']; const W: [string, string, string, number[]][] = [['Beber 2 litros de água', 'hábito de todo dia', '#00ff88', [1, 1, 1, 0, 1, 1, 1]], ['Organizar as contas', 'hábito de 1x por semana', '#ffc93c', [0, 0, 0, 0, 0, 1, 0]], ['Renovar a CNH', 'tarefa: feita, sai da lista', '#4fdcff', [0, 1, 0, 0, 0, 0, 0]]];
$('#week').innerHTML = `<div class="wr hdr"><span></span><div class="dy">${DAYS.map(d => `<i>${d}</i>`).join('')}</div></div>` + W.map(([n, k, c, d]) => `<div class="wr" style="--k:${c}"><div><strong>${n}</strong><small>${k}</small></div><div class="dy">${d.map((y, i) => `<i${y ? ' class="y"' : ''} style="--d:${i}"></i>`).join('')}</div></div>`).join('');
const HEAT = ['transparent', '#0c5a3a', '#07945a', '#03c974', '#00ff88']; $('#heat').innerHTML = Array.from({ length: 119 }, (_, k) => { const c = Math.floor(k / 7), r = Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1; const v = c === 8 && k % 7 > 1 ? 0 : Math.round(Math.max(0, Math.min(4, (r - 0.24) * (2.2 + c * 0.24)))); return `<i style="--h:${HEAT[v]};--c:${c}"></i>`; }).join('');

// ---------- recompensa: quatro marcas, quatro versões do quarto ----------
const base: Loadout = { desk: 'desk_basic', chair: 'chair_simple', monitor: 'monitor_crt', keyboard: 'keyboard_membrane', peripherals: 'periph_simple_mouse', pc: 'pc_beige', window: 'window_round', wall: 'wall_poster', environment: 'env_messy', pet: 'pet_duck', body: JSON.stringify(BODY), cls: 'frontend', rank: '0', outfit: 'outfit_hoodie', hat: '' };
const STEPS: [string, string, Loadout][] = [
  ['Arrumar a mesa', 'faxina e uma cadeira melhor', { chair: 'chair_gamer', environment: 'env_plant' }], ['Treinar', 'mesa e monitor novos', { desk: 'desk_waterfall', monitor: 'monitor_ultrawide' }],
  ['Dormir antes da meia-noite', 'luz neon e um gato', { wall: 'wall_neon', pet: 'pet_cat', keyboard: 'keyboard_custom_rgb' }], ['Publicar algo no GitHub', 'computador e janela dos sonhos', { pc: 'pc_glass', window: 'window_neon', environment: 'env_pro_lighting' }]];
const on = [false, false, false, false]; let room: Room | null = null, loading = false; const look = () => STEPS.reduce<Loadout>((a, s, i) => (on[i] ? { ...a, ...s[2] } : a), base); const WHEN = ['primeiro dia', 'primeiras semanas', 'depois de um tempo', 'quase lá', 'quarto completo'];
$('#steps').innerHTML = STEPS.map(([n, w], i) => `<button type="button" class="it" role="checkbox" aria-checked="false" data-n="${i}"><i class="ck"></i><span><span class="tx">${n}</span><small>rende ${w}</small></span></button>`).join('');
$('#steps').onclick = e => { const b = (e.target as HTMLElement).closest('button'); if (!b) return; const i = +b.dataset.n!; on[i] = !on[i]; b.setAttribute('aria-checked', String(on[i])); $('#rl').textContent = WHEN[on.filter(Boolean).length]; void open(); room?.setLoadout(look()); if (on[i]) room?.cheer(); };
async function open() {
  if (room || loading) return; loading = true; const c = $<HTMLCanvasElement>('#room');
  try { const url = '/room.js'; const { createRoom } = await import(url) as typeof import('../lib/room/index'); await document.fonts.load('32px "Press Start 2P"').catch(() => {}); room = createRoom(c, { loadout: look(), phase: 'night', view: 'room', reducedMotion: still, interactive: false, maxPixelRatio: fine ? 1.75 : 1.5, quality: fine ? 'high' : 'normal', onReady: () => { $('.rv').classList.add('on'); $('#rp').setAttribute('aria-hidden', 'true'); } }); room.setInsets({ left: 0, right: 0, top: 10, bottom: 10 }); new ResizeObserver(() => room!.resize(c.clientWidth, c.clientHeight)).observe(c); room.setLoadout(look()); }
  catch (err) { console.warn('quarto 3D indisponível, fica a imagem', err); }
}
new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v) void open(); room?.setVisible(v); }, { rootMargin: '500px 0px' }).observe($('.rv'));

// ---------- a página se risca conforme é lida ----------
const secs = [...document.querySelectorAll<HTMLElement>('.todo')]; const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: 0.18 }); document.querySelectorAll('.wr:not(.hdr), .hw').forEach(e => seen.observe(e));
const tick = (s: HTMLElement) => { if (s.classList.contains('done')) return; s.classList.add('done'); const n = document.querySelectorAll('.todo.done').length; [...$('#pb').children].forEach((b, i) => b.classList.toggle('on', i < n)); $('#pt').textContent = `${n} de 5 ${n === 1 ? 'lida' : 'lidas'}`; $('#prog').setAttribute('aria-label', `${n} de 5 seções lidas`); };
let sy = -1; function onScroll() { const y = scrollY, h = $('#top'); if (Math.abs(y - sy) > 6 || y < 10) { h.classList.toggle('up', y > sy && y > 160 && !h.contains(document.activeElement)); h.classList.toggle('solid', y > 40); sy = y; } for (const s of secs) if (s.id !== 'fim' && s.querySelector('h2')!.getBoundingClientRect().bottom < innerHeight * 0.42) tick(s); }
const um = $<HTMLInputElement>('#um'); um.oninput = () => { if (um.value.trim()) { tick($('#fim')); $('#hint').textContent = 'Boa. Ele já entra na sua lista como hábito de todo dia.'; } }; if (saved) { $('#go').textContent = 'abrir minha lista'; um.hidden = true; $('#fim h2 span').textContent = 'Voltar para a sua lista'; $('#hint').textContent = 'Ela está como você deixou.'; }
$('#last').onsubmit = e => { e.preventDefault(); const name = um.value.trim(); if (!saved && name) keep({ name, diff: 'medium', freq: 'daily' }); location.href = saved ? '/home' : '/start'; };
const lenis = still ? null : new Lenis({ lerp: 0.1 }); if (lenis) { const f = (t: number) => { lenis.raf(t); requestAnimationFrame(f); }; requestAnimationFrame(f); } addEventListener('scroll', onScroll, { passive: true });
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')!); e.preventDefault(); if (lenis) lenis.scrollTo(t, { duration: 1 }); else t.scrollIntoView(); t.tabIndex = -1; t.focus({ preventScroll: true }); }));
let first = !still; try { first &&= !sessionStorage.getItem('intro'); sessionStorage.setItem('intro', '1'); } catch { /* segue */ } setTimeout(() => { $('#boot').classList.add('off'); onScroll(); setTimeout(() => $('#boot').remove(), 300); if (first) setTimeout(() => { if (!items.some(i => i.done)) $('#list button').click(); }, 700); }, first ? 750 : 0);
