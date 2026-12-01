'use strict';
{
const $ = (s, r = document) => r.querySelector(s);
const wait = ms => new Promise(r => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const stage = $('#stage');

/* =====================================================
   PERSONAJES (SVG originales, estilo chibi)
   ===================================================== */
let uid = 0;
function minionSVG(holding = true) {
  const id = 'mclip' + (uid++);
  const armR = holding
    ? '<path d="M51 55 L66 66" stroke="#FFD93B" stroke-width="5.5" stroke-linecap="round"/><circle cx="66" cy="66" r="3.8" fill="#2a2a2a"/>'
    : '<path d="M51 55 L58 70" stroke="#FFD93B" stroke-width="5.5" stroke-linecap="round"/><circle cx="58.5" cy="71" r="3.8" fill="#2a2a2a"/>';
  return `<svg viewBox="0 0 60 100" overflow="visible">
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
function mikuSVG() {
  return `<svg viewBox="0 0 80 130" overflow="visible">
  <path class="tail tl" d="M18 28 C2 40 0 80 8 118 C10 124 18 122 17 112 C14 84 18 56 24 34 Z" fill="#39C5BB"/>
  <path class="tail tr2" d="M62 28 C78 40 80 80 72 118 C70 124 62 122 63 112 C66 84 62 56 56 34 Z" fill="#39C5BB"/>
  <rect x="31" y="100" width="6" height="10" fill="#FFE3D3"/><rect x="43" y="100" width="6" height="10" fill="#FFE3D3"/>
  <rect x="29.5" y="106" width="9" height="20" rx="2" fill="#2a2a2a"/><rect x="41.5" y="106" width="9" height="20" rx="2" fill="#2a2a2a"/>
  <rect x="29.5" y="106" width="9" height="2" fill="#39C5BB"/><rect x="41.5" y="106" width="9" height="2" fill="#39C5BB"/>
  <path d="M26 86 L54 86 L59 101 L21 101 Z" fill="#2a2a2a"/><path d="M21.5 100 L58.5 100" stroke="#39C5BB" stroke-width="1.6"/>
  <g class="arm-hold"><path d="M29 68 L14 96" stroke="#FFE3D3" stroke-width="5" stroke-linecap="round"/><path d="M23 79 L16 92" stroke="#2a2a2a" stroke-width="6.5" stroke-linecap="round"/><circle cx="14" cy="96" r="3.3" fill="#FFE3D3"/></g>
  <path d="M29 64 L51 64 L53 88 L27 88 Z" fill="#d5dadc"/>
  <path d="M36 64 L44 64 L40 70 Z" fill="#a9b3b6"/>
  <path d="M38.4 66 L41.6 66 L42.6 80 L40 84 L37.4 80 Z" fill="#39C5BB"/>
  <rect x="37" y="57" width="6" height="8" fill="#FFE3D3"/>
  <g class="arm-leek">
    <path d="M51 68 L63 80" stroke="#FFE3D3" stroke-width="5" stroke-linecap="round"/>
    <path d="M57 74 L62 79" stroke="#2a2a2a" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M60 92 L67 66" stroke="#f4f7ec" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M67 66 L72 46 M67 66 L76 50 M67 66 L69 44" stroke="#4caf50" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="63" cy="80" r="3.3" fill="#FFE3D3"/>
  </g>
  <circle cx="40" cy="38" r="22" fill="#FFE3D3"/>
  <path d="M17 30 L14 58 L21 47 Z" fill="#39C5BB"/><path d="M63 30 L66 58 L59 47 Z" fill="#39C5BB"/>
  <path d="M17 38 C15 10 65 10 63 38 L58 30 L53 37 L49 26 L44 34 L40 24 L36 34 L31 26 L27 37 L22 30 Z" fill="#39C5BB"/>
  <rect x="12.5" y="23" width="7" height="8" rx="1.5" fill="#2a2a2a" stroke="#e0457b" stroke-width="1.2"/>
  <rect x="60.5" y="23" width="7" height="8" rx="1.5" fill="#2a2a2a" stroke="#e0457b" stroke-width="1.2"/>
  <g class="m-eyes blink">
    <ellipse cx="32" cy="43" rx="3.6" ry="5" fill="#138f87"/><ellipse cx="48" cy="43" rx="3.6" ry="5" fill="#138f87"/>
    <circle cx="33" cy="41" r="1.4" fill="#fff"/><circle cx="49" cy="41" r="1.4" fill="#fff"/>
    <path d="M27.8 38.6 Q32 36.5 36.2 38.6 M43.8 38.6 Q48 36.5 52.2 38.6" stroke="#1d3b3a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  </g>
  <ellipse cx="27" cy="50" rx="3.2" ry="1.8" fill="#ff8fa8" opacity=".55"/><ellipse cx="53" cy="50" rx="3.2" ry="1.8" fill="#ff8fa8" opacity=".55"/>
  <path d="M37 51 Q40 55.5 43 51 Z" fill="#c0504d"/>
  </svg>`;
}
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
   AUDIO (todo sintetizado, melodía original)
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
    // desbloqueo iOS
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

// chiptune: I–V–vi–IV en Do, 132 bpm
const E8 = 60 / 132 / 2;
const LEAD = [
  [76,79,84,79,76,79,81,79],[74,79,83,79,74,71,74,79],[72,76,81,76,72,76,79,76],[77,76,74,72,74,76,77,79],
  [84,0,84,83,84,0,79,0],[83,0,83,81,79,0,74,0],[81,0,81,79,76,0,72,74],[77,79,81,77,79,0,0,0]];
const ROOTS = [36, 43, 45, 41];
const CHORDS = [[60,64,67],[59,62,67],[57,60,64],[57,60,65]];
function playStep(s, t) {
  const bar = Math.floor(s / 8) % 8, i = s % 8, c = bar % 4;
  const n = LEAD[bar][i];
  if (n) tone(mf(n), t, E8 * 0.9, 'square', 0.085, musicBus);
  tone(mf(ROOTS[c] + (i % 2 ? 12 : 0)), t, E8 * 0.85, 'triangle', 0.3, musicBus);
  tone(mf(CHORDS[c][i % 3] + 12), t, E8 * 0.5, 'triangle', 0.06, musicBus);
  if (i % 2 === 0) tone(150, t, 0.13, 'sine', 0.55, musicBus, 40);
  else noise(t, 0.04, 0.07, musicBus, 7000, 'highpass');
  if (i === 2 || i === 6) noise(t, 0.12, 0.16, musicBus, 2200, 'bandpass');
}
function schedule() {
  if (!actx) return;
  while (nextT < actx.currentTime + 0.15) { playStep(step, nextT); nextT += E8; step++; }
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
  pop() { tone(380, now(), 0.15, 'sine', 0.3, sfxBus, 1300); },
  sparkle() { const t = now(); [0,1,2,3,4].forEach(k => tone(mf(84 + k * 3), t + k * 0.05, 0.18, 'triangle', 0.14)); },
  glitch() { const t = now(); for (let k = 0; k < 9; k++) noise(t + k * 0.05, 0.045, 0.3, sfxBus, rand(400, 6000), 'bandpass'); tone(60, t, 0.45, 'sawtooth', 0.15); },
  beep(hi) { tone(hi ? 1046 : 523, now(), hi ? 0.6 : 0.25, 'square', 0.14); },
  zoom() { const t = now(); tone(90, t, 1.1, 'sawtooth', 0.22, sfxBus, 760); tone(96, t, 1.1, 'sawtooth', 0.18, sfxBus, 790); noise(t, 1, 0.18, sfxBus, 1400); },
  puff() { noise(now(), 0.22, 0.3, sfxBus, 1300); },
  boom() { const t = now(); noise(t, 0.7, 0.4, sfxBus, 600); tone(80, t, 0.5, 'sine', 0.35, sfxBus, 30); },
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
    a: rand(0, 6), va: rand(-.15, .15), w: rand(6, 11), h: rand(4, 7), c: pick(colors), ph: rand(0, 6), life: 1 });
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

// 3. El mundo: Miku + minion plantan la semilla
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
  await say('minion', '¡Bello! 👋', 1300);
  await say('miku', '¿Te enteraste? ♪', 1400);
  await say('minion', '¿¿Bananas gratis?? 🍌', 1600);
  await say('miku', '¡Nooo! ¡MARÍA LUZ SE RECIBIÓ! 🎓', 2100);
  $('#cMinion').classList.add('jump'); sfx.sparkle();
  await say('minion', '¡¡LICENCIADAAAA!!', 1500);
  $('#cMinion').classList.remove('jump');
  await say('miku', 'Plantemos algo para festejar 🌱', 1800);

  const seed = $('#seed');
  seed.classList.add('throw'); sfx.whoosh();
  await wait(1050);
  seed.classList.remove('throw'); seed.classList.add('glow'); sfx.sparkle();
  await say('minion', '¿Es una banana? 🤔', 1400);
  await say('miku', 'Es una semilla de diseño ✨ ¡A cantarle!', 1900);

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
  const fr = [...document.querySelectorAll('.fruit')];
  for (const f of fr) { f.classList.add('on'); sfx.pop(); await wait(140); }
  await wait(500);
  clearInterval(nt);
  $('#cMiku').classList.remove('sing');
  tree.classList.add('sway');
  await say('minion', 'Ooooooh 🤩', 1300);
  await say('miku', '¡Es un árbol LICENCIADO! Y todavía hay más... ♪', 2300);
}

// 4. Evolución estilo RPG de bolsillo
async function rpgScene() {
  show('#ov-rpg'); sfx.whoosh();
  const tb = $('#rpgText'), sp = $('#rpgSprite');
  await wait(800);
  await type(tb, '¡Una ESTUDIANTE DE DISEÑO salvaje apareció!');
  await wait(1100);
  await type(tb, '¿Qué? ¡MARIA LUZ está evolucionando!');
  sp.classList.add('evo');
  const speeds = [.5, .4, .32, .24, .18, .12, .09, .07];
  for (const s of speeds) { sp.style.setProperty('--sp', s + 's'); sfx.evolve(); await wait(420); }
  sp.classList.remove('evo');
  flash(); sfx.fanfare();
  sp.textContent = '👩‍🎓'; sp.classList.add('reveal');
  $('.rpg-rays').classList.add('on');
  $('#rpgName').textContent = 'LIC. MARIA LUZ'; $('#rpgLv').textContent = 'Nv.100';
  confetti(40, ['#ffd93b', '#fff', '#ff5fa2']);
  await type(tb, '¡Felicitaciones! ¡MARIA LUZ evolucionó a LICENCIADA EN DISEÑO!');
  await wait(1400);
  await type(tb, 'LIC. MARIA LUZ aprendió KERNING.');
  await wait(900);
  await type(tb, 'LIC. MARIA LUZ usó ENTREGA PERFECTA...');
  shake(); sfx.boom();
  await type(tb, '¡Es súper efectivo!');
  await wait(1500);
  hide('#ov-rpg');
  await wait(400);
}

// 5. Largada de F1 con el 43
async function f1Scene() {
  show('#ov-f1');
  await wait(900);
  const cols = [...document.querySelectorAll('#lights .col')];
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
  const lines = ['¡BANANA!', '¡LICENCIADA!', '¡De veras!', 'Bello!', '¡Kampai!', '¡Dattebayo!', '¡Lic. Luz!', '¡Papoy!'];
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

// 8. River + Paco
async function riverScene() {
  show('#ov-river'); sfx.whoosh();
  await wait(700);
  $('#dale').classList.add('on'); sfx.boom();
  confetti(160, ['#e30613', '#ffffff', '#e30613', '#111111']);
  await wait(1300);
  $('#madrid').classList.add('on'); sfx.pop();
  await wait(1600);
  $('#paco').classList.add('on'); sfx.pop();
  await wait(3400);
  hide('#ov-river');
  await wait(400);
}

// 9. Chiste de diseñadora: Comic Sans -> ⌘Z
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
  const world = $('#world');
  world.classList.add('finale');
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
  const bm = $('#b-minion'), bk = $('#b-miku');
  const loop = [['miku', '¡Felicidades, Lic! ♪'], ['minion', 'Tulaliloo ti amo! 💛'], ['miku', '¡A festejar! 🎉'], ['minion', '¡BANANA! 🍌']];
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
  await rpgScene();
  await f1Scene();
  await clonesScene();
  await domainScene();
  await riverScene();
  await fontScene();
  await finale();
}

if (location.hash === '#otra-vez') {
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
