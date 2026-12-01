'use strict';
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const irand = (a, b) => Math.floor(rand(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const stage = $('#stage');

/* =====================================================
   PERSONAJES (SVG originales, estilo chibi)
   El minion sos vos; Miku es ella.
   ===================================================== */
let uid = 0;
function minionSVG(holding = true) {
  const id = 'mc' + (uid++);
  const armR = holding
    ? '<path d="M51 55 L66 66" stroke="#FFD93B" stroke-width="5.5" stroke-linecap="round"/><circle cx="66" cy="66" r="3.8" fill="#2a2a2a"/>'
    : '<path d="M51 55 L58 70" stroke="#FFD93B" stroke-width="5.5" stroke-linecap="round"/><circle cx="58.5" cy="71" r="3.8" fill="#2a2a2a"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 100" overflow="visible">
  <defs><clipPath id="${id}"><rect x="8" y="8" width="44" height="84" rx="22"/></clipPath></defs>
  <ellipse cx="23" cy="97" rx="6.5" ry="3" fill="#2a2a2a"/><ellipse cx="37" cy="97" rx="6.5" ry="3" fill="#2a2a2a"/>
  <rect x="20" y="86" width="6" height="10" fill="#2f6db5"/><rect x="34" y="86" width="6" height="10" fill="#2f6db5"/>
  <g class="arm-l"><path d="M9 55 L1 68" stroke="#FFD93B" stroke-width="5.5" stroke-linecap="round"/><circle cx="0.5" cy="69" r="3.8" fill="#2a2a2a"/></g>
  ${armR}
  <rect x="8" y="8" width="44" height="84" rx="22" fill="#FFD93B"/>
  <g clip-path="url(#${id})">
    <rect x="40" y="0" width="20" height="100" fill="#e6b800" opacity=".35"/>
    <rect x="0" y="68" width="60" height="40" fill="#2f6db5"/>
    <rect x="0" y="29" width="60" height="7" fill="#2a2a2a"/>
  </g>
  <rect x="17" y="54" width="26" height="16" rx="2" fill="#2f6db5"/>
  <path d="M17 57 L9 47 M43 57 L51 47" stroke="#2f6db5" stroke-width="3" stroke-linecap="round"/>
  <circle cx="19.5" cy="58" r="1.4" fill="#1b1b1b"/><circle cx="40.5" cy="58" r="1.4" fill="#1b1b1b"/>
  <circle cx="30" cy="62.5" r="3" fill="#1d4a80"/>
  <circle cx="30" cy="33" r="11" fill="#c8ced5" stroke="#8a939d" stroke-width="3"/>
  <circle cx="30" cy="33" r="7.5" fill="#fff"/>
  <g class="eye blink"><circle cx="30" cy="34" r="4" fill="#7a4a22"/><circle cx="30" cy="34" r="2" fill="#111"/><circle cx="28.6" cy="32.4" r="1.1" fill="#fff"/></g>
  <path d="M23 47 Q30 55 37 47 Z" fill="#5a2d0c"/>
  <path d="M30 8 L30 1 M26 9 L22.5 2 M34 9 L37.5 2" stroke="#222" stroke-width="1"/>
  </svg>`;
}

function mikuSVG(o = {}) {
  const g = 'mk' + (uid++);
  const H = `url(#${g}h)`, EY = `url(#${g}e)`, SK = '#ffe8dc';
  const cap = o.cap ? `
  <g transform="rotate(-8 40 20)">
    <path d="M28 22 L28 28 Q40 33 52 28 L52 22 Z" fill="#2a2a32"/>
    <path d="M20 20 L40 11 L60 20 L40 29 Z" fill="#1f1f26"/>
    <path d="M20 20 L40 11 L60 20" stroke="#3a3a46" stroke-width=".8" fill="none"/>
    <circle cx="40" cy="20" r="1.3" fill="#ffd93b"/>
    <path d="M40 20 L57 23 L58 32" stroke="#ffd93b" stroke-width="1.1" fill="none"/>
    <path d="M56.6 31 L59.4 31 L60 36 L56 36 Z" fill="#ffd93b"/>
  </g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 130" overflow="visible">
  <defs>
    <linearGradient id="${g}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7af2e6"/><stop offset=".45" stop-color="#33c9bd"/><stop offset="1" stop-color="#138f87"/></linearGradient>
    <linearGradient id="${g}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#083f3c"/><stop offset=".55" stop-color="#13a89c"/><stop offset="1" stop-color="#a6f7ec"/></linearGradient>
  </defs>
  <g class="tail tl">
    <path d="M17 26 C2 34 -4 62 2 90 C5 104 3 114 -2 124 C6 122 12 116 13 108 C16 116 18 122 16 128 C24 120 24 106 20 92 C16 74 18 50 24 32 Z" fill="${H}"/>
    <path d="M14 36 C6 58 5 84 9 108 M19 40 C14 62 14 86 17 112" stroke="#0f7f78" stroke-width=".8" fill="none" opacity=".55"/>
  </g>
  <g class="tail tr2">
    <path d="M63 26 C78 34 84 62 78 90 C75 104 77 114 82 124 C74 122 68 116 67 108 C64 116 62 122 64 128 C56 120 56 106 60 92 C64 74 62 50 56 32 Z" fill="${H}"/>
    <path d="M66 36 C74 58 75 84 71 108 M61 40 C66 62 66 86 63 112" stroke="#0f7f78" stroke-width=".8" fill="none" opacity=".55"/>
  </g>
  <path d="M18 34 C16 52 20 62 24 66 L56 66 C60 62 64 52 62 34 Z" fill="#138f87"/>
  <rect x="31.5" y="100" width="5.5" height="9" fill="${SK}"/><rect x="43" y="100" width="5.5" height="9" fill="${SK}"/>
  <path d="M30 105 h9 v18 q0 3 -3 3 h-7 q-2 0 -2 -2 z" fill="#1f1f26"/><path d="M41 105 h9 v19 q0 2 -2 2 h-7 q-3 0 -3 -3 z" fill="#1f1f26"/>
  <rect x="30" y="105" width="9" height="1.8" fill="#39c5bb"/><rect x="41" y="105" width="9" height="1.8" fill="#39c5bb"/>
  <path d="M26 86 L54 86 L60 101 L20 101 Z" fill="#23232b"/>
  <path d="M31 87 L28 100 M35.5 87 L34.5 100 M40 87 L40 100 M44.5 87 L45.5 100 M49 87 L52 100" stroke="#3b3b47" stroke-width=".8"/>
  <path d="M20.5 100 L59.5 100" stroke="#39c5bb" stroke-width="1.8"/>
  <g class="arm-hold">
    <path d="M29 68 L14 96" stroke="${SK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M24.5 76.5 L16.2 92" stroke="#1f1f26" stroke-width="7" stroke-linecap="round"/>
    <path d="M14 91 L19.5 94" stroke="#39c5bb" stroke-width="1.4"/>
    <circle cx="14" cy="96" r="3.3" fill="${SK}"/>
  </g>
  <path d="M29 64 L51 64 L53 88 L27 88 Z" fill="#e2e6e8"/>
  <path d="M29 64 L51 64 L53 88 L27 88 Z" fill="none" stroke="#b9c2c6" stroke-width=".6"/>
  <rect x="37" y="56" width="6" height="9" fill="#f6d8c9"/>
  <path d="M32.5 63 L40 70.5 L47.5 63 L44 63 L40 67 L36 63 Z" fill="#c9d1d4"/>
  <path d="M38.3 66 L41.7 66 L43 81 L40 85 L37 81 Z" fill="#39c5bb"/>
  <path d="M38.3 66 L41.7 66 L41 69 L39 69 Z" fill="#23a59a"/>
  <g class="arm-leek">
    <path d="M51 68 L63 80" stroke="${SK}" stroke-width="5" stroke-linecap="round"/>
    <text x="50.2" y="72.6" font-size="3.2" font-weight="700" fill="#e0457b" font-family="Arial,sans-serif" transform="rotate(45 52 71)">01</text>
    <path d="M56 73 L62 79" stroke="#1f1f26" stroke-width="7" stroke-linecap="round"/>
    <path d="M60 92 L67 66" stroke="#f4f7ec" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M67 66 L72 46 M67 66 L76 50 M67 66 L69 44" stroke="#4caf50" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="63" cy="80" r="3.3" fill="${SK}"/>
  </g>
  <ellipse cx="40" cy="39" rx="23" ry="22.5" fill="${SK}"/>
  <rect x="13" y="34" width="6.5" height="12" rx="2.5" fill="#2a2a32"/><rect x="60.5" y="34" width="6.5" height="12" rx="2.5" fill="#2a2a32"/>
  <rect x="14.5" y="37" width="2" height="6" rx="1" fill="#5ff3e6"/><rect x="63.5" y="37" width="2" height="6" rx="1" fill="#5ff3e6"/>
  <path d="M18 30 C14 44 14 58 17 68 L21 54 L23 40 Z" fill="${H}"/><path d="M62 30 C66 44 66 58 63 68 L59 54 L57 40 Z" fill="${H}"/>
  <path d="M16 41 C13 12 67 12 64 41 C62.5 36 61 32 59 29 L57 41 L53 29 L48.5 39 L45 27 L40.5 37 L36 27 L32.5 39 L28 29 L24 41 L21.5 30 C19.5 33 17.5 37 16 41 Z" fill="${H}"/>
  <path d="M27 19.5 Q40 13.5 53 19.5" stroke="#d6fffb" stroke-width="2" fill="none" stroke-linecap="round" opacity=".75"/>
  <rect x="10.5" y="20" width="8" height="9" rx="1.5" fill="#1f1f26" stroke="#ff3e7f" stroke-width="1.4" transform="rotate(-12 14.5 24.5)"/>
  <rect x="61.5" y="20" width="8" height="9" rx="1.5" fill="#1f1f26" stroke="#ff3e7f" stroke-width="1.4" transform="rotate(12 65.5 24.5)"/>
  <path d="M17.5 45 Q19 54.5 29.5 55.3" stroke="#2a2a32" stroke-width="1" fill="none"/><circle cx="30" cy="55.3" r="1.2" fill="#2a2a32"/>
  <g class="m-eyes blink">
    <ellipse cx="31" cy="45" rx="5" ry="6.4" fill="${EY}"/><ellipse cx="49" cy="45" rx="5" ry="6.4" fill="${EY}"/>
    <ellipse cx="31" cy="46" rx="2.3" ry="3.3" fill="#063532"/><ellipse cx="49" cy="46" rx="2.3" ry="3.3" fill="#063532"/>
    <circle cx="29.1" cy="42.6" r="1.9" fill="#fff"/><circle cx="47.1" cy="42.6" r="1.9" fill="#fff"/>
    <circle cx="33" cy="48.4" r=".9" fill="#fff"/><circle cx="51" cy="48.4" r=".9" fill="#fff"/>
    <path d="M25.6 41.6 Q31 37 36.6 40.6 M25.6 41.6 L23.6 40.6 M26.4 40.2 L24.8 38.6" stroke="#18292a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M54.4 41.6 Q49 37 43.4 40.6 M54.4 41.6 L56.4 40.6 M53.6 40.2 L55.2 38.6" stroke="#18292a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  </g>
  <ellipse cx="25.5" cy="52" rx="3.4" ry="1.7" fill="#ff8fab" opacity=".6"/><ellipse cx="54.5" cy="52" rx="3.4" ry="1.7" fill="#ff8fab" opacity=".6"/>
  <path d="M36.8 53 Q40 58.6 43.2 53 Z" fill="#c2414f"/><path d="M38.3 55.7 Q40 57.6 41.7 55.7 Z" fill="#ff8fa0"/>
  ${cap}
  </svg>`;
}
// "Apps" enemigas: íconos cuadrados con cara (dibujo propio, sin logos oficiales)
function appSVG(letters, fill, line, prop, rx = 10) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
  <path d="M22 62 L22 76 M58 62 L58 76" stroke="#111" stroke-width="5" stroke-linecap="round"/>
  <path d="M16 78 H28 M52 78 H64" stroke="#111" stroke-width="4" stroke-linecap="round"/>
  <path d="M10 40 L1 52 M70 40 L79 30" stroke="#111" stroke-width="4" stroke-linecap="round"/>
  ${prop}
  <rect x="9" y="6" width="62" height="58" rx="${rx}" fill="${fill}" stroke="${line}" stroke-width="4"/>
  <text x="40" y="30" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="22" fill="${line}">${letters}</text>
  <path d="M20 36 L33 41 M60 36 L47 41" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <circle cx="29" cy="47" r="5.5" fill="#fff"/><circle cx="51" cy="47" r="5.5" fill="#fff"/>
  <circle cx="30.5" cy="48" r="2.6" fill="#000"/><circle cx="49.5" cy="48" r="2.6" fill="#000"/>
  <path d="M31 59 Q40 53 49 59" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}
const APPS = [
  { key: 'ps', name: 'PHOTOSHOP', lv: 40, max: 55,
    svg: appSVG('Ps', '#001a30', '#31a8ff', '<circle cx="76" cy="24" r="6" fill="none" stroke="#111" stroke-width="3" stroke-dasharray="3 2"/>'),
    moves: [
      { n: 'NO RESPONDE', min: 9, max: 14, acc: 100, w: 3, after: '(la ruedita sigue girando...)' },
      { n: 'CAPA 1 COPIA 37', min: 10, max: 15, acc: 95, w: 3 },
      { n: 'SE CERRO SIN GUARDAR', min: 15, max: 21, acc: 80, w: 2, after: '¡Se perdieron 3 horas de trabajo!' },
      { n: 'FILTRO SEPIA', min: 2, max: 4, acc: 100, w: 1, weak: true },
    ] },
  { key: 'ai', name: 'ILLUSTRATOR', lv: 55, max: 65,
    svg: appSVG('Ai', '#331400', '#ff9a00', '<path d="M74 34 L80 20 L68 20 Z" fill="#111"/>'),
    moves: [
      { n: 'PUNTOS DE ANCLA', min: 10, max: 15, acc: 100, w: 3 },
      { n: 'PLUMA ENREDADA', min: 12, max: 17, acc: 95, w: 3 },
      { n: 'MESA DE TRABAJO 47', min: 15, max: 20, acc: 85, w: 2, after: '¿Cuál era la versión buena?' },
      { n: 'CLIP ART', min: 2, max: 4, acc: 100, w: 1, weak: true },
    ] },
  { key: 'ca', name: 'CANVA', lv: 99, max: 85,
    svg: appSVG('Ca', '#1d1340', '#00d1d8', '<path d="M70 30 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 Z" fill="#111"/>', 29),
    moves: [
      { n: 'PLANTILLA GENERICA', min: 11, max: 16, acc: 100, w: 3, after: '¡Igual a otras 40 millones!' },
      { n: 'STICKERS ANIMADOS', min: 12, max: 17, acc: 95, w: 3 },
      { n: 'LO HAGO YO EN CANVA', min: 18, max: 25, acc: 80, w: 2, after: '¡El cliente dice que lo hizo en 5 minutos!' },
      { n: 'COMIC SANS', min: 2, max: 4, acc: 100, w: 1, weak: true },
    ] },
];
$('#cMinion').insertAdjacentHTML('afterbegin', minionSVG(true));
$('#cMiku').insertAdjacentHTML('afterbegin', mikuSVG());

/* ---------- escenario: estrellas, copa, frutos, flores ---------- */
$('#stars').innerHTML = Array.from({ length: 70 }, () =>
  `<i style="left:${rand(0, 100)}%;top:${rand(0, 70)}%;animation-delay:${rand(0, 2)}s;animation-duration:${rand(1, 2.4)}s"></i>`).join('');

const LEAVES = [[150,105,66,'#7be3a1'],[100,135,52,'#ff8fc8'],[200,128,52,'#39c5bb'],[65,200,46,'#b79cff'],[238,195,46,'#ffb38a'],
  [150,175,56,'#ffe066'],[45,245,30,'#39c5bb'],[262,248,30,'#ff8fc8'],[110,205,40,'#7be3a1'],[192,205,40,'#b79cff']];
$('#canopy').innerHTML = LEAVES.map(([x, y, r, c], i) =>
  `<circle class="leaf" cx="${x}" cy="${y}" r="${r}" fill="${c}" style="transition-delay:${i * 0.12}s"/>`).join('');

const FRUITS = [['⭐',150,40],['pball',95,118],['🍌',205,112],['🍥',150,82],['🎨',150,128],['rball',62,195],
  ['🎓',150,170],['🏎️',240,185],['🎤',108,207],['pball',195,210],['🌸',45,245],['🍜',262,245]];
$('#fruits').innerHTML = FRUITS.map(([k, x, y]) => {
  const inner = k === 'pball' ? '<i class="pball"></i>' : k === 'rball' ? '<i class="rball"></i>' : k;
  return `<div class="fruit" style="left:${x / 3}%;top:${y / 4.2}%"><span style="animation-delay:${rand(0, 1)}s">${inner}</span></div>`;
}).join('');

$('#flowers').innerHTML = Array.from({ length: 16 }, (_, i) =>
  `<span style="left:${rand(-2, 94)}%;bottom:${rand(1, 13)}cqh;transition-delay:${i * 0.07}s">${pick(['🌷','🌼','🌸','🌻','🌺'])}</span>`).join('');

const nameEl = $('#finName');
nameEl.innerHTML = Array.from(nameEl.textContent).map((ch, i) =>
  ch === ' ' ? ' ' : `<span style="--i:${i}">${ch}</span>`).join('');

/* =====================================================
   AUDIO (todo sintetizado, melodías originales)
   ===================================================== */
let actx = null, master, musicBus, sfxBus, noiseBuf, muted = false;
let musicOn = false, musicWanted = false, nextT = 0, step = 0;
const sndBtn = $('#snd'), hint = $('#hint');

function initAudio() {
  if (actx) { if (actx.state === 'suspended') actx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    actx = new AC();
    master = actx.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(actx.destination);
    musicBus = actx.createGain(); musicBus.gain.value = 0.32; musicBus.connect(master);
    sfxBus = actx.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(master);
    noiseBuf = actx.createBuffer(1, actx.sampleRate, actx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const b = actx.createBufferSource(); b.buffer = actx.createBuffer(1, 1, 22050); b.connect(actx.destination); b.start(0);
  } catch (e) { actx = null; return; }
  hint.classList.remove('show');
  updSnd();
  if (musicWanted) startMusic();
}
function updSnd() { sndBtn.textContent = (!actx || muted) ? '🔇' : '🔊'; }
sndBtn.addEventListener('click', e => {
  e.stopPropagation();
  if (!actx) { initAudio(); return; }
  muted = !muted;
  master.gain.setTargetAtTime(muted ? 0 : 0.9, actx.currentTime, 0.05);
  updSnd();
});
stage.addEventListener('pointerdown', () => { if (!actx) initAudio(); else if (actx.state === 'suspended') actx.resume(); });

const mf = m => 440 * Math.pow(2, (m - 69) / 12);
function tone(freq, t, dur, type = 'square', vol = 0.2, bus = sfxBus, slideTo = null) {
  if (!actx) return;
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(bus);
  o.start(t); o.stop(t + dur + 0.05);
}
function noise(t, dur, vol = 0.3, bus = sfxBus, freq = 3000, ftype = 'lowpass') {
  if (!actx) return;
  const s = actx.createBufferSource(); s.buffer = noiseBuf;
  const f = actx.createBiquadFilter(); f.type = ftype; f.frequency.value = freq;
  const g = actx.createGain();
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(bus);
  s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
}

const SONGS = {
  main: { e8: 60 / 132 / 2, roots: [36, 43, 45, 41], chords: [[60,64,67],[59,62,67],[57,60,64],[57,60,65]],
    lead: [[76,79,84,79,76,79,81,79],[74,79,83,79,74,71,74,79],[72,76,81,76,72,76,79,76],[77,76,74,72,74,76,77,79],
           [84,0,84,83,84,0,79,0],[83,0,83,81,79,0,74,0],[81,0,81,79,76,0,72,74],[77,79,81,77,79,0,0,0]] },
  battle: { e8: 60 / 164 / 2, roots: [45, 41, 43, 40], chords: [[57,60,64],[53,57,60],[55,59,62],[52,56,59]],
    lead: [[69,72,76,72,69,72,76,79],[77,76,72,69,72,76,77,76],[74,79,83,79,74,79,83,86],[83,80,76,80,83,80,76,71],
           [81,0,81,79,77,0,76,0],[77,0,77,76,74,0,72,0],[74,76,79,83,86,83,79,76],[80,0,83,0,88,0,0,0]] },
};
let song = SONGS.main;
function setSong(name) { song = SONGS[name]; step = 0; }
function playStep(s, t) {
  const bar = Math.floor(s / 8) % 8, i = s % 8, c = bar % 4, e8 = song.e8;
  const n = song.lead[bar][i];
  if (n) tone(mf(n), t, e8 * 0.9, 'square', 0.085, musicBus);
  tone(mf(song.roots[c] + (i % 2 ? 12 : 0)), t, e8 * 0.85, 'triangle', 0.3, musicBus);
  tone(mf(song.chords[c][i % 3] + 12), t, e8 * 0.5, 'triangle', 0.06, musicBus);
  if (i % 2 === 0) tone(150, t, 0.13, 'sine', 0.55, musicBus, 40);
  else noise(t, 0.04, 0.07, musicBus, 7000, 'highpass');
  if (i === 2 || i === 6) noise(t, 0.12, 0.16, musicBus, 2200, 'bandpass');
}
function schedule() {
  if (!actx) return;
  while (nextT < actx.currentTime + 0.15) { playStep(step, nextT); nextT += song.e8; step++; }
}
function startMusic() {
  if (musicOn || !actx) return;
  musicOn = true; nextT = actx.currentTime + 0.05; step = 0;
  setInterval(schedule, 25);
}
function duck(v) { if (actx) musicBus.gain.setTargetAtTime(v, actx.currentTime, 0.25); }

const now = () => actx ? actx.currentTime : 0;
const sfx = {
  blip() { tone(rand(820, 1000), now(), 0.03, 'square', 0.04); },
  sel() { tone(1320, now(), 0.05, 'square', 0.08); },
  pop() { tone(380, now(), 0.15, 'sine', 0.3, sfxBus, 1300); },
  sparkle() { const t = now(); [0,1,2,3,4].forEach(k => tone(mf(84 + k * 3), t + k * 0.05, 0.18, 'triangle', 0.14)); },
  glitch() { const t = now(); for (let k = 0; k < 9; k++) noise(t + k * 0.05, 0.045, 0.3, sfxBus, rand(400, 6000), 'bandpass'); tone(60, t, 0.45, 'sawtooth', 0.15); },
  beep(hi) { tone(hi ? 1046 : 523, now(), hi ? 0.6 : 0.25, 'square', 0.14); },
  zoom() { const t = now(); tone(90, t, 1.1, 'sawtooth', 0.22, sfxBus, 760); tone(96, t, 1.1, 'sawtooth', 0.18, sfxBus, 790); noise(t, 1, 0.18, sfxBus, 1400); },
  puff() { noise(now(), 0.22, 0.3, sfxBus, 1300); },
  boom() { const t = now(); noise(t, 0.7, 0.4, sfxBus, 600); tone(80, t, 0.5, 'sine', 0.35, sfxBus, 30); },
  hit() { const t = now(); noise(t, 0.18, 0.45, sfxBus, 2600); tone(220, t, 0.2, 'square', 0.15, sfxBus, 60); },
  heal() { const t = now(); [0,1,2,3,4,5].forEach(k => tone(mf(72 + k * 2), t + k * 0.06, 0.1, 'square', 0.08)); },
  faint() { tone(700, now(), 0.9, 'square', 0.12, sfxBus, 70); },
  low() { const t = now(); tone(1100, t, 0.08, 'square', 0.06); tone(880, t + 0.12, 0.08, 'square', 0.06); },
  evolve() { const t = now(); for (let k = 0; k < 14; k++) tone(mf(60 + k * 2), t + k * 0.07, 0.1, 'square', 0.07); },
  fanfare() { const t = now(); [[72,0],[76,.12],[79,.24],[84,.36],[79,.6],[84,.72]].forEach(([m, d]) => tone(mf(m), t + d, d > .5 ? .5 : .14, 'square', 0.12)); },
  drone() { const t = now(); tone(55, t, 4.5, 'sawtooth', 0.16, sfxBus, 50); tone(82.4, t, 4.5, 'sawtooth', 0.1, sfxBus, 78); },
  whoosh() { noise(now(), 0.45, 0.32, sfxBus, 1800, 'bandpass'); },
  grow() { const t = now(); for (let k = 0; k < 20; k++) tone(mf(55 + k), t + k * 0.09, 0.12, 'triangle', 0.08); },
  fail() { const t = now(); tone(330, t, 0.22, 'square', 0.1); tone(220, t + 0.22, 0.45, 'square', 0.1); },
};

/* =====================================================
   PARTÍCULAS (confeti y fuegos artificiales)
   ===================================================== */
const cv = $('#fx'), cx = cv.getContext('2d');
let W = 0, H = 0;
function resize() {
  const r = stage.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
  W = r.width; H = r.height;
  cv.width = W * dpr; cv.height = H * dpr;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
window.addEventListener('resize', resize);
const parts = [];
function confetti(n, colors) {
  for (let i = 0; i < n; i++) parts.push({ k: 'c', x: rand(0, W), y: rand(-H * 0.6, -10), vx: rand(-1, 1), vy: rand(2, 4.5),
    a: rand(0, 6), va: rand(-.15, .15), w: rand(6, 11), h: rand(4, 7), c: pick(colors), ph: rand(0, 6) });
}
function firework(x, y, colors) {
  const c = pick(colors), n = 46;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, s = rand(2.2, 5.5);
    parts.push({ k: 's', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, c: Math.random() < .2 ? '#fff' : c, life: 1, d: rand(.012, .022) });
  }
}
function tick() {
  cx.clearRect(0, 0, W, H);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    if (p.k === 'c') {
      p.ph += 0.08; p.x += p.vx + Math.sin(p.ph) * 0.8; p.y += p.vy; p.a += p.va;
      if (p.y > H + 20) { parts.splice(i, 1); continue; }
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, Math.cos(p.ph * 2));
      cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
    } else {
      p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.06; p.x += p.vx; p.y += p.vy; p.life -= p.d;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      cx.globalAlpha = p.life; cx.fillStyle = p.c;
      cx.beginPath(); cx.arc(p.x, p.y, 2.4, 0, 6.283); cx.fill(); cx.globalAlpha = 1;
    }
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
const PARTY = ['#ff5fa2', '#39c5bb', '#ffd93b', '#b79cff', '#7be3a1', '#ff8a00', '#5ec8ff'];

/* =====================================================
   HELPERS DE GUION
   ===================================================== */
const show = sel => $(sel).classList.add('on');
const hide = sel => $(sel).classList.remove('on');
function flash() { const f = $('#flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
function shake() { stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); setTimeout(() => stage.classList.remove('shake'), 750); }
async function type(el, txt, sp = 32) {
  el.textContent = '';
  const chars = Array.from(txt);
  for (let i = 0; i < chars.length; i++) { el.textContent += chars[i]; if (i % 2 === 0) sfx.blip(); await wait(sp); }
}
async function say(who, txt, ms = 1800) {
  const b = $('#b-' + who);
  b.textContent = txt; b.classList.add('on'); sfx.blip();
  await wait(ms);
  b.classList.remove('on');
  await wait(220);
}
function spawnNote() {
  const n = document.createElement('div');
  n.className = 'note';
  n.textContent = pick(['♪', '♫', '♬', '♩']);
  n.style.left = rand(40, 50) + '%';
  n.style.bottom = `calc(18cqh + ${rand(30, 42)}cqw)`;
  n.style.setProperty('--dx', rand(5, 30) + 'cqw');
  n.style.setProperty('--dy', -rand(10, 40) + 'cqw');
  n.style.setProperty('--r', rand(-40, 40) + 'deg');
  $('#notes').appendChild(n);
  setTimeout(() => n.remove(), 1900);
}

/* =====================================================
   ESCENAS
   ===================================================== */
// 1. El amague: pantalla de "pago"
async function payScene() {
  await wait(1300);
  $('#mpSplash').classList.add('off');
  await new Promise(res => {
    const btn = $('#payBtn');
    const t = setTimeout(res, 6500);  // si no toca, avanza sola
    btn.addEventListener('click', () => { clearTimeout(t); initAudio(); res(); }, { once: true });
  });
  show('#mpProc');
  await wait(2200);
  show('#mpFail'); hide('#mpProc'); sfx.fail();
  await wait(1500);
  $('#fail2').classList.add('on'); sfx.pop();
  await wait(1900);
}

// 2. Glitch
async function glitchScene() {
  stage.classList.add('glitching'); sfx.glitch();
  await wait(550);
  hide('#pay'); show('#glitch');
  await wait(250);
  stage.classList.remove('glitching');
  const gt = $('#gText'), gs = $('#gSub');
  await wait(900);
  gt.textContent = gt.dataset.text = 'LICENCIADA.exe';
  gs.textContent = 'cargando nueva versión...';
  $('#gBar').style.width = '100%';
  sfx.glitch();
  await wait(1600);
  stage.classList.add('glitching'); sfx.glitch();
  await wait(350);
  stage.classList.remove('glitching');
}

// 3. El mundo: el minion (vos) y Miku (ella) plantan la semilla
async function worldScene() {
  document.title = '🎓 ¡Licenciada!';
  sndBtn.classList.add('show');
  if (!actx) hint.classList.add('show');
  musicWanted = true; startMusic();
  hide('#glitch'); show('#world');
  const duo = $('#duo'), world = $('#world');
  await wait(500);
  duo.classList.add('walk');
  duo.style.transition = 'transform 3.2s linear';
  duo.style.transform = 'translateX(5cqw)';
  await wait(3300);
  duo.classList.remove('walk');
  await say('minion', '¡Bello, mi amor! 👋', 1400);
  await say('miku', '¡Hola, mi minion! ♪', 1400);
  await say('minion', '¿Sabés qué día es hoy? 🤭', 1700);
  await say('miku', '¿Día de bananas gratis? 🍌', 1700);
  $('#cMinion').classList.add('jump'); sfx.sparkle();
  await say('minion', '¡¡NOOO!! ¡¡HOY TE RECIBISTE, LICENCIADAAA!! 🎓', 2300);
  $('#cMinion').classList.remove('jump');
  await say('miku', '¡¡AAAAH SÍ!! 💙', 1400);
  await say('minion', 'Te traje una semilla para festejar 🌱', 1900);
  await say('miku', '¡A plantarla! ✨', 1100);

  const seed = $('#seed');
  seed.classList.add('throw'); sfx.whoosh();
  await wait(1050);
  seed.classList.remove('throw'); seed.classList.add('glow'); sfx.sparkle();
  await say('minion', '¿Y si le cantás? 🥺', 1500);
  await say('miku', '¡Obvio! ♪', 1100);

  $('#cMiku').classList.add('sing');
  const nt = setInterval(spawnNote, 200);
  await wait(1100);
  seed.classList.add('gone');
  const tree = $('#treeWrap');
  tree.classList.add('grow'); world.classList.add('day'); sfx.grow();
  await wait(2900);
  tree.classList.add('bloom'); sfx.sparkle();
  confetti(60, PARTY);
  await wait(1500);
  for (const f of $$('.fruit')) { f.classList.add('on'); sfx.pop(); await wait(140); }
  await wait(500);
  clearInterval(nt);
  $('#cMiku').classList.remove('sing');
  tree.classList.add('sway');
  await say('minion', 'Ooooooh 🤩', 1300);
  await say('miku', '¡Es un árbol LICENCIADO! ♪', 1700);
  await say('minion', 'Y todavía hay más... 😏', 1700);
}

/* =====================================================
   4. BATALLA ESTILO GAME BOY (jugable)
   ===================================================== */
const GBPAL = [[15, 56, 15], [48, 98, 48], [139, 172, 15], [155, 188, 15]];
async function pixelSprite(svg, canvas) {
  const w = canvas.width, h = canvas.height, c = canvas.getContext('2d');
  const img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  c.clearRect(0, 0, w, h);
  c.drawImage(img, 0, 0, w, h);
  try {
    const d = c.getImageData(0, 0, w, h), p = d.data, op = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const k = i * 4;
      if (p[k + 3] < 110) { p[k + 3] = 0; continue; }
      op[i] = 1;
      const L = 0.299 * p[k] + 0.587 * p[k + 1] + 0.114 * p[k + 2];
      const col = GBPAL[L < 70 ? 0 : L < 135 ? 1 : L < 205 ? 2 : 3];
      p[k] = col[0]; p[k + 1] = col[1]; p[k + 2] = col[2]; p[k + 3] = 255;
    }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (op[i]) continue;
      if ((x > 0 && op[i - 1]) || (x < w - 1 && op[i + 1]) || (y > 0 && op[i - w]) || (y < h - 1 && op[i + w])) {
        const k = i * 4; p[k] = 15; p[k + 1] = 56; p[k + 2] = 15; p[k + 3] = 255;
      }
    }
    c.putImageData(d, 0, 0);
  } catch (e) {
    canvas.style.filter = 'grayscale(1) sepia(1) hue-rotate(40deg) saturate(2.2) brightness(.75)';
  }
}
APPS.forEach(ap => { ap.cv = document.createElement('canvas'); ap.cv.width = 52; ap.cv.height = 52; });
const spritesReady = Promise.all([
  ...APPS.map(ap => pixelSprite(ap.svg, ap.cv)),
  pixelSprite(mikuSVG(), $('#pSprite')),
  pixelSprite(mikuSVG({ cap: true }), $('#pSprite2')),
]).catch(() => {});

const gbMsgEl = $('#gbMsg'), gbMore = $('#gbMore'), gbMenuEl = $('#gbMenu'), gbScreen = $('#gbScreen');
let inputMode = null, advRes = null, skipType = false, menu = null;

async function gbSay(t, auto = 2600) {
  gbMenuEl.classList.remove('on');
  gbMore.style.visibility = 'hidden';
  inputMode = 'typing'; skipType = false;
  gbMsgEl.textContent = '';
  const ch = Array.from(t);
  for (let i = 0; i < ch.length; i++) {
    if (skipType) { gbMsgEl.textContent = t; break; }
    gbMsgEl.textContent += ch[i];
    if (i % 3 === 0) sfx.blip();
    await wait(26);
  }
  gbMore.style.visibility = 'visible';
  await new Promise(res => {
    advRes = res; inputMode = 'adv';
    if (auto) setTimeout(() => { if (advRes === res) { advRes = null; inputMode = null; res(); } }, auto);
  });
  gbMore.style.visibility = 'hidden';
}
function gbMenu(items, { cols = 2, full = false, back = false, prompt = null } = {}) {
  if (prompt !== null) gbMsgEl.textContent = prompt;
  gbMore.style.visibility = 'hidden';
  gbMenuEl.className = 'gb-menu on' + (full ? ' full' : '') + (cols === 1 ? ' single' : '');
  gbMenuEl.innerHTML = items.map((it, i) =>
    `<button data-i="${i}" class="${i === 0 ? 'sel' : ''}${it.dis ? ' dis' : ''}">${it.label}${it.sub ? `<small>${it.sub}</small>` : ''}</button>`).join('');
  return new Promise(res => { menu = { items, cols, sel: 0, res, back }; inputMode = 'menu'; });
}
function menuRefresh() { $$('button', gbMenuEl).forEach((b, i) => b.classList.toggle('sel', i === menu.sel)); }
function menuDone(v) { const r = menu.res; menu = null; inputMode = null; gbMenuEl.classList.remove('on'); sfx.sel(); r(v); }
function menuChoose() { if (menu.items[menu.sel].dis) { sfx.fail(); return; } menuDone(menu.sel); }
function press(k) {
  if (inputMode === 'typing' && (k === 'a' || k === 'b')) { skipType = true; return; }
  if (inputMode === 'adv' && (k === 'a' || k === 'b')) { const r = advRes; advRes = null; inputMode = null; sfx.sel(); r(); return; }
  if (inputMode !== 'menu') return;
  const n = menu.items.length, c = menu.cols;
  let s = menu.sel;
  if (k === 'a') return menuChoose();
  if (k === 'b') { if (menu.back) menuDone(-1); return; }
  if (k === 'up') s -= c; else if (k === 'down') s += c; else if (k === 'left') s -= 1; else if (k === 'right') s += 1;
  if (s >= 0 && s < n && s !== menu.sel) { menu.sel = s; menuRefresh(); sfx.blip(); }
}
$$('#ov-gb [data-k]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); press(b.dataset.k); }));
gbMenuEl.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || inputMode !== 'menu') return;
  menu.sel = +b.dataset.i; menuRefresh(); menuChoose();
});
$('#gbText').addEventListener('click', () => press('a'));
window.addEventListener('keydown', e => {
  if (!$('#ov-gb').classList.contains('on')) return;
  const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', z: 'a', Z: 'a', Enter: 'a', ' ': 'a', x: 'b', X: 'b', Backspace: 'b', Escape: 'b' };
  if (map[e.key]) { e.preventDefault(); press(map[e.key]); }
});

const P = { hp: 100, max: 100, boost: 1, cheered: false };
const E = { hp: 55, max: 55, app: APPS[0] };
let MOVES = [], BAG = {}, lowTimer = null, appIdx = 0;
function setHp(who, v, instant) {
  const o = who === 'p' ? P : E, bar = $(who === 'p' ? '#pHp' : '#eHp');
  const from = o.hp;
  o.hp = Math.max(0, Math.min(o.max, v));
  if (instant) { bar.style.transition = 'none'; void bar.offsetWidth; }
  bar.style.width = (o.hp / o.max * 100) + '%';
  if (instant) { void bar.offsetWidth; bar.style.transition = ''; }
  if (who === 'p') {
    const el = $('#pHpN');
    if (instant) el.textContent = `${o.hp}/${o.max}`;
    else {
      const steps = 16;
      for (let i = 1; i <= steps; i++) setTimeout(() => { el.textContent = `${Math.round(from + (o.hp - from) * i / steps)}/${o.max}`; }, i * 50);
    }
    clearInterval(lowTimer); lowTimer = null;
    if (o.hp > 0 && o.hp <= o.max * 0.25) lowTimer = setInterval(sfx.low, 900);
  }
}
async function hitFx(who) {
  sfx.hit();
  const sp = who === 'p' ? $('#pSprite') : $('#eSprite');
  if (who === 'p') { gbScreen.classList.remove('hit'); void gbScreen.offsetWidth; gbScreen.classList.add('hit'); }
  sp.classList.remove('blinkhit'); void sp.offsetWidth; sp.classList.add('blinkhit');
  await wait(650);
}
function pickEnemyMove() {
  const pool = [];
  E.app.moves.forEach(m => { const w = m.w + (m.acc < 90 && E.hp < E.max * 0.35 ? 3 : 0); for (let i = 0; i < w; i++) pool.push(m); });
  return pick(pool);
}
function loadApp(i, tired) {
  appIdx = i; E.app = APPS[i];
  E.max = tired ? Math.round(E.app.max * 0.75) : E.app.max;
  setHp('e', E.max, true);
  $('#eName').textContent = E.app.name;
  $('#eLv').textContent = ':L' + E.app.lv;
  $('#eParty').innerHTML = APPS.map((_, k) => `<i class="${k < i ? 'off' : ''}"></i>`).join('');
  const es = $('#eSprite'), c = es.getContext('2d');
  c.clearRect(0, 0, es.width, es.height); c.drawImage(E.app.cv, 0, 0);
  es.style.filter = E.app.cv.style.filter || '';
  es.classList.remove('faint', 'blinkhit');
}
async function sendApp(i, tired) {
  const es = $('#eSprite');
  loadApp(i, tired);
  es.classList.remove('enter'); void es.offsetWidth; es.classList.add('enter'); sfx.pop();
  await wait(500);
}

async function chooseAction() {
  while (true) {
    const m = await gbMenu([{ label: 'LUCHA' }, { label: 'MOCHILA' }, { label: 'MINION' }, { label: 'HUIR' }], { prompt: '¿Qué hará\nMARIA LUZ?' });
    if (m === 0) {
      const k = await gbMenu(MOVES.map(mv => ({ label: mv.n, sub: `PP ${mv.pp}/${mv.ppMax}`, dis: mv.pp <= 0 })), { full: true, back: true });
      if (k < 0) continue;
      return { t: 'move', m: MOVES[k] };
    }
    if (m === 1) {
      const k = await gbMenu([
        { label: 'MATE', sub: `x${BAG.mate} · +30 PS`, dis: !BAG.mate },
        { label: 'ALFAJOR', sub: `x${BAG.alf} · +50 PS`, dis: !BAG.alf },
        { label: 'VOLVER' }], { full: true, back: true });
      if (k < 0 || k === 2) continue;
      return { t: 'item', k };
    }
    if (m === 2) return { t: 'cheer' };
    await gbSay('¡No se puede huir del CLIENTE! (ya te mandó 14 audios)', 2600);
  }
}
async function playerTurn(a) {
  if (a.t === 'item') {
    const it = a.k === 0 ? ['MATE', 30, 'mate'] : ['ALFAJOR', 50, 'alf'];
    BAG[it[2]]--;
    await gbSay(`MARIA LUZ usó ${it[0]}.`, 1600);
    sfx.heal(); setHp('p', P.hp + it[1]);
    await gbSay(`¡Recuperó ${it[1]} PS!`, 1600);
    return;
  }
  if (a.t === 'cheer') {
    if (!P.cheered) {
      P.cheered = true; P.boost = 1.5;
      await gbSay('Tu MINION grita desde la tribuna:', 1600);
      await gbSay('"¡BANANAAA! ¡VAMOS MI AMOR, VOS PODÉS!"', 2200);
      sfx.heal();
      await gbSay('¡El ATAQUE de MARIA LUZ subió mucho!', 1800);
    } else {
      await gbSay('El MINION ya está gritando a full...', 1600);
      await gbSay('¡Pero se quedó sin voz! 😵', 1600);
    }
    return;
  }
  const mv = a.m;
  mv.pp--;
  await gbSay(`¡MARIA LUZ usó ${mv.n}!`, 1500);
  if (mv.heal) {
    sfx.heal(); setHp('p', P.hp + mv.heal);
    await gbSay(`¡Deshizo el daño! +${mv.heal} PS`, 1700);
    return;
  }
  if (Math.random() * 100 > mv.acc) { await gbSay('¡Pero falló!', 1500); return; }
  const crit = Math.random() < 0.12;
  const eff = mv.vs === E.app.key;
  const dmg = Math.round(irand(mv.min, mv.max) * (eff ? 1.6 : 1) * P.boost * (crit ? 1.5 : 1));
  await hitFx('e');
  setHp('e', E.hp - dmg);
  await wait(500);
  if (crit) await gbSay('¡Un golpe crítico!', 1300);
  if (eff) await gbSay('¡Es súper efectivo!', 1400);
}
async function enemyTurn() {
  const mv = pickEnemyMove();
  await gbSay(`¡${E.app.name} enemigo usó ${mv.n}!`, 1700);
  if (Math.random() * 100 > mv.acc) { await gbSay('¡Pero falló! 😮‍💨', 1400); return; }
  const dmg = irand(mv.min, mv.max);
  await hitFx('p');
  setHp('p', P.hp - dmg);
  await wait(500);
  if (mv.weak) await gbSay('No es muy efectivo... ¡ella es diseñadora!', 1900);
  else if (mv.after) await gbSay(mv.after, 1800);
}
// devuelve true si gana todo; false si pierde (para revancha desde la app actual)
async function battle(startIdx, retry) {
  MOVES = [
    { n: 'KERNING', min: 13, max: 18, acc: 95, pp: 15, ppMax: 15, vs: 'ca' },
    { n: 'PANTONE', min: 14, max: 19, acc: 90, pp: 10, ppMax: 10, vs: 'ai' },
    { n: 'MOCKUP 3D', min: 22, max: 30, acc: 70, pp: 6, ppMax: 6, vs: 'ps' },
    { n: 'CTRL+Z', heal: 30, acc: 100, pp: 2, ppMax: 2 },
  ];
  BAG = { mate: 2, alf: 1 };
  P.boost = 1; P.cheered = false;
  setHp('p', P.max, true);
  loadApp(startIdx, retry);
  $('#pName').textContent = 'MARIA LUZ';
  $$('.gb-sp').forEach(s => s.classList.remove('faint', 'blinkhit', 'enter'));
  $('#pSprite').style.visibility = ''; $('#pSprite2').style.visibility = '';
  $('#gbFade').className = 'gb-fade';
  gbScreen.classList.remove('ready', 'intro');
  gbMsgEl.textContent = '';
  void gbScreen.offsetWidth;
  gbScreen.classList.add('intro');
  await wait(1000);
  gbScreen.classList.add('ready');
  await wait(1300);
  if (retry) await gbSay(`¡Revancha! ${E.app.name} quedó cansado...`, 2200);
  else {
    await gbSay('¡EL CLIENTE te desafía!', 2000);
    await gbSay(`EL CLIENTE envió a ${E.app.name}.`, 1900);
  }
  await gbSay('¡Adelante, MARIA LUZ!', 1500);
  while (true) {
    await playerTurn(await chooseAction());
    if (E.hp <= 0) {
      sfx.faint(); $('#eSprite').classList.add('faint');
      await wait(800);
      await gbSay(`¡${E.app.name} enemigo se debilitó!`, 2000);
      if (appIdx === APPS.length - 1) return true;
      const nx = APPS[appIdx + 1];
      await gbSay(`EL CLIENTE va a enviar a ${nx.name}.`, 2000);
      await sendApp(appIdx + 1, false);
      await gbSay(`¡EL CLIENTE envió a ${nx.name}!`, 1800);
      continue;
    }
    await enemyTurn();
    if (P.hp <= 0) {
      clearInterval(lowTimer); lowTimer = null;
      sfx.faint(); $('#pSprite').classList.add('faint');
      await wait(800);
      await gbSay('¡MARIA LUZ se debilitó!', 2000);
      await gbSay('MARIA LUZ corrió al buffet de la facu por un café...', 2600);
      $('#gbFade').classList.add('on');
      await wait(800);
      $('#gbFade').classList.remove('on');
      await gbMenu([{ label: '¡REVANCHA!' }], { cols: 1, full: true });
      return false;
    }
  }
}
async function battleScene() {
  await spritesReady;
  setSong('battle');
  show('#ov-gb');
  await wait(700);
  let won = await battle(0, false);
  while (!won) won = await battle(appIdx, true);
  clearInterval(lowTimer); lowTimer = null;
  setSong('main');
  sfx.fanfare();
  await gbSay('¡Derrotaste al CLIENTE!', 2000);
  await gbSay('EL CLIENTE: "...¿Me hacés un logo gratis? Es para mi emprendimiento"', 2800);
  await gbSay('MARIA LUZ: "NO." 💅', 1600);
  await gbSay('¡MARIA LUZ ganó 9999 PTS. EXP.!', 2000);
  await gbSay('¿Qué? ¡MARIA LUZ está evolucionando!', 1800);
  const a = $('#pSprite'), b = $('#pSprite2');
  b.style.transform = 'none';
  for (const ms of [420, 360, 300, 240, 180, 140, 110, 90, 70, 60, 50, 50]) {
    a.style.visibility = 'hidden'; b.style.visibility = 'visible'; await wait(ms);
    a.style.visibility = 'visible'; b.style.visibility = 'hidden'; await wait(ms);
    if (ms > 200) sfx.evolve();
  }
  $('#gbFade').className = 'gb-fade white on';
  await wait(500);
  a.style.visibility = 'hidden'; b.style.visibility = 'visible';
  $('#pName').textContent = 'LIC.MARIA';
  $('#gbFade').classList.remove('on');
  sfx.fanfare(); confetti(50, ['#9bbc0f', '#306230', '#ffd93b', '#fff']);
  await gbSay('¡Felicitaciones! MARIA LUZ evolucionó a LICENCIADA EN DISEÑO!', 3000);
  await gbSay('LIC. MARIA LUZ aprendió TITULO.', 2000);
  // ella sigue con birrete en el mundo
  const old = $('#cMiku svg');
  old.insertAdjacentHTML('afterend', mikuSVG({ cap: true }));
  old.remove();
  $('#gbFade').className = 'gb-fade on';
  await wait(700);
  hide('#ov-gb');
  await wait(500);
}

// 5. Largada de F1 con el 43
async function f1Scene() {
  show('#ov-f1');
  await wait(900);
  const cols = $$('#lights .col');
  for (const c of cols) { c.classList.add('on'); sfx.beep(false); await wait(650); }
  await wait(rand(600, 1100));
  cols.forEach(c => c.classList.remove('on'));
  sfx.beep(true);
  $('#f1Go').classList.add('on');
  await wait(300);
  $('#car').classList.add('zoom'); sfx.zoom();
  await wait(1400);
  $('#radio').classList.add('on');
  await type($('#radioText'), '“Box, box... Luz: P1 en la facultad. ¡Sos LICENCIADA! Increíble trabajo, increíble.” 🇦🇷🏆', 34);
  await wait(2000);
  hide('#ov-f1');
  await wait(400);
}

// 6. Jutsu: clones de sombra (de minions)
async function clonesScene() {
  show('#ov-clones');
  await wait(300);
  $('#jutsu').classList.add('on'); shake(); sfx.boom();
  await wait(900);
  const field = $('#cloneField');
  const lines = ['¡BANANA!', '¡LICENCIADA!', '¡De veras!', 'Bello!', '¡Kampai!', '¡Dattebayo!', '¡Lic. Luz!', '¡Te amo!'];
  const clones = [];
  for (let i = 0; i < 16; i++) {
    const c = document.createElement('div');
    c.className = 'clone';
    const x = rand(2, 82), y = rand(22, 70);
    c.style.left = x + '%'; c.style.top = y + '%';
    c.innerHTML = minionSVG(false) + `<div class="say">${pick(lines)}</div>`;
    field.appendChild(c);
    const p = document.createElement('div');
    p.className = 'puff';
    p.style.left = `calc(${x}% + 7.5cqw)`; p.style.top = `calc(${y}% + 12cqw)`;
    field.appendChild(p);
    setTimeout(() => p.remove(), 600);
    requestAnimationFrame(() => c.classList.add('in'));
    clones.push(c);
    sfx.puff();
    await wait(110);
  }
  $('#ninjaCap').classList.add('on');
  await wait(3600);
  for (const c of clones) {
    c.classList.remove('in'); c.classList.add('out');
    const p = document.createElement('div');
    p.className = 'puff'; p.style.left = `calc(${c.style.left} + 7.5cqw)`; p.style.top = `calc(${c.style.top} + 12cqw)`;
    field.appendChild(p);
    sfx.puff();
    await wait(50);
  }
  await wait(500);
  field.innerHTML = '';
  hide('#ov-clones');
  await wait(300);
}

// 7. Expansión de dominio
async function domainScene() {
  duck(0.06);
  show('#ov-domain');
  await wait(600);
  $('#domHand').classList.add('on'); sfx.drone();
  await wait(1300);
  $('#domKanji').classList.add('on');
  await wait(1700);
  flash(); sfx.boom(); shake();
  $('#ov-domain').classList.add('expand');
  await wait(1800);
  $('#domSub').classList.add('on');
  await wait(3300);
  flash();
  duck(0.32);
  hide('#ov-domain');
  await wait(400);
}

// 8. River
async function riverScene() {
  show('#ov-river'); sfx.whoosh();
  await wait(700);
  $('#dale').classList.add('on'); sfx.boom();
  confetti(160, ['#e30613', '#ffffff', '#e30613', '#111111']);
  await wait(1300);
  $('#madrid').classList.add('on'); sfx.pop();
  await wait(2800);
  hide('#ov-river');
  await wait(400);
}

// 9. Chiste de diseñadora: Comic Sans -> Ctrl+Z
async function fontScene() {
  const o = $('#ov-font');
  show('#ov-font');
  await wait(2300);
  $('#oops').classList.add('on');
  await type($('#oopsText'), 'Ehh... perdón. Me olvidé que sos DISEÑADORA 😳');
  await wait(700);
  const undo = $('#undo');
  for (let i = 0; i < 3; i++) {
    const k = document.createElement('span'); k.textContent = 'Ctrl + Z';
    undo.appendChild(k); sfx.blip(); sfx.pop();
    await wait(380);
  }
  await wait(300);
  undo.innerHTML = '';
  o.classList.add('clean'); sfx.sparkle();
  await wait(3800);
  hide('#ov-font');
  await wait(500);
}

// 10. Final
async function finale() {
  $('#world').classList.add('finale');
  $('#duo').classList.add('wave');
  $('#cMiku').classList.add('sing');
  sfx.fanfare();
  confetti(120, PARTY);
  for (let i = 0; i < 4; i++) setTimeout(() => { firework(rand(W * .15, W * .85), rand(H * .1, H * .4), PARTY); sfx.boom(); }, i * 300);
  setInterval(() => {
    if (document.hidden) return;
    firework(rand(W * .1, W * .9), rand(H * .08, H * .42), PARTY);
    sfx.puff();
  }, 900);
  setInterval(() => { if (!document.hidden) confetti(14, PARTY); }, 1500);
  await wait(1500);
  $('#finCard').classList.add('on');
  const loop = [['minion', '¡Felicidades, Lic! 🎓'], ['miku', '¡Gracias, mi minion! ♪'], ['minion', 'Tulaliloo ti amo! 💛'], ['miku', '¡Yo también te amo! 💙']];
  let i = 0;
  while (true) {
    const [who, txt] = loop[i++ % loop.length];
    await say(who, txt, 2200);
    await wait(500);
  }
}

$('#replay').addEventListener('click', e => {
  e.stopPropagation();
  location.hash = 'otra-vez';
  location.reload();
});

/* =====================================================
   RUN
   ===================================================== */
async function rest() {
  await worldScene();
  await battleScene();
  await f1Scene();
  await clonesScene();
  await domainScene();
  await riverScene();
  await fontScene();
  await finale();
}

if (location.hash === '#batalla') {        // atajo para probar la batalla
  hide('#pay'); show('#world'); musicWanted = true;
  sndBtn.classList.add('show');
  battleScene();
} else if (location.hash === '#otra-vez') {
  history.replaceState(null, '', location.pathname);
  hide('#pay');
  show('#start');
  $('#startBtn').addEventListener('click', () => {
    initAudio();
    hide('#start');
    rest();
  }, { once: true });
} else {
  (async () => {
    await payScene();
    await glitchScene();
    await rest();
  })();
}
}
