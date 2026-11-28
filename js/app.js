/* =====================================================================
   ILB — Inclusive Learning Book  |  Frontend ilova (vanilla JS)
   Ma'lumotlar brauzerda (localStorage) saqlanadi — bu demo/skelet.
   Haqiqiy loyihada Flask/Django backend + to'lov API ulanadi (README.md).
   ===================================================================== */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const DAY = 864e5;

/* ---------- Saqlash ---------- */
const mem = {};
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch { return k in mem ? mem[k] : d; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch {} }
};
let users = LS.get('ilb_users', {});
let session = LS.get('ilb_session', null);
const saveUsers = () => LS.set('ilb_users', users);
const me = () => (session && users[session]) || null;
const hash = s => { let h = 5381; for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return h.toString(36); };
const track = () => (me() && me().track) || 'en';
const T = () => TRACKS[track()];
const planOf = u => (u && u.sub && u.sub.end > Date.now()) ? u.sub.plan : 'free';
const plan = () => planOf(me());
const PLAN_NAME = { free: 'Bepul', monthly: 'Oylik', yearly: 'Yillik' };

/* ---------- Toast ---------- */
function toast(msg, warn) {
  const t = document.createElement('div');
  t.className = 'toast' + (warn ? ' warn' : ''); t.textContent = msg;
  $('#toasts').appendChild(t); setTimeout(() => t.remove(), 4500);
}

/* ---------- Qulaylik (Accessibility) ---------- */
let a11y = Object.assign({ scale: 1, contrast: false, dys: false, motion: false, big: false, read: false }, LS.get('ilb_a11y', {}));
function applyA11y() {
  const r = document.documentElement;
  r.style.setProperty('--scale', a11y.scale);
  a11y.contrast ? r.setAttribute('data-contrast', 'high') : r.removeAttribute('data-contrast');
  a11y.dys ? r.setAttribute('data-font', 'dys') : r.removeAttribute('data-font');
  a11y.motion ? r.setAttribute('data-motion', 'off') : r.removeAttribute('data-motion');
  a11y.big ? r.setAttribute('data-big', 'on') : r.removeAttribute('data-big');
  LS.set('ilb_a11y', a11y); fxRestart();
}
function speak(text, lang) {
  if (!('speechSynthesis' in window)) return toast('Brauzer ovozli o‘qishni qo‘llab-quvvatlamaydi', true);
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).slice(0, 1200));
  u.lang = lang || (me() ? T().lang : 'uz-UZ'); u.rate = .95; speechSynthesis.speak(u);
}
document.addEventListener('click', e => {
  if (!a11y.read || e.target.closest('#panel')) return;
  const el = e.target.closest('h1,h2,h3,h4,p,li,.opt,.card,.book,.lead');
  if (el) speak(el.innerText);
});
function openA11y() {
  const p = $('#panel'); p.hidden = false;
  p.innerHTML = `<aside class="side" role="dialog" aria-modal="true" aria-label="Qulaylik sozlamalari">
    <div class="dlg-h"><h2>♿ Qulaylik sozlamalari</h2><button class="x" data-act="close-panel" aria-label="Yopish">✕</button></div>
    <p class="lead" style="font-size:1rem">Platformani o'zingizga moslang. Sozlamalar saqlanadi.</p>
    <div class="toggle"><label for="a-sc" style="margin:0">Matn o'lchami</label>
      <div class="rng"><span aria-hidden="true">A</span><input id="a-sc" type="range" min="1" max="1.5" step=".05" value="${a11y.scale}"><span aria-hidden="true" style="font-size:1.4rem">A</span></div></div>
    ${[['contrast','Yuqori kontrast (ko‘rish qiyin bo‘lganlar uchun)'],['dys','O‘qishga qulay shrift va oraliqlar'],['big','Katta tugmalar (harakat cheklovi)'],['motion','Animatsiyalarni o‘chirish'],['read','Ovozli o‘qish: matnga bosing — o‘qib beradi']].map(([k, l]) =>
      `<div class="toggle"><label for="a-${k}" style="margin:0">${l}</label><input id="a-${k}" type="checkbox" role="switch" ${a11y[k] ? 'checked' : ''}></div>`).join('')}
    <div class="stack" style="margin-top:20px">
      <button class="btn ghost" data-act="read-page">🔊 Sahifani o‘qib ber</button>
      <button class="btn ghost" data-act="stop-read">⏹ Ovozni to‘xtat</button>
      <button class="btn ghost" data-act="a11y-reset">↺ Standart holatga qaytarish</button>
      <div class="note">⌨️ Klaviatura: <b>Tab</b> — keyingi element, <b>Enter</b> — tanlash, <b>Esc</b> — oynani yopish. 🎙️ tugmasi orqali "darslar", "kutubxona", "filmlar" kabi ovozli buyruqlar beriladi.</div>
    </div></aside>`;
  $('#a-sc').oninput = e => { a11y.scale = +e.target.value; applyA11y(); };
  ['contrast','dys','big','motion','read'].forEach(k => $('#a-' + k).onchange = e => { a11y[k] = e.target.checked; applyA11y(); });
}

/* ---------- Vizual effektlar (tarifga qarab: Bepul < Oylik < Yillik) ---------- */
const cv = $('#fx'), cx = cv.getContext('2d');
let parts = [], raf = 0, shoots = [];
const rootEl = document.documentElement;
const motionOff = () => a11y.motion || a11y.contrast;
function fxSize() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; }
addEventListener('resize', fxSize); fxSize();
function buildSyms() {
  const box = $('#syms'); box.innerHTML = '';
  if (motionOff()) return;
  const p = rootEl.dataset.plan, n = { free: 10, monthly: 16, yearly: 24 }[p] || 10, o = { free: .22, monthly: .3, yearly: .36 }[p] || .2;
  const set = ['♿', '🤟', '🦻', '👁️', '⠿', '📚', '💡', '🗣️', '⭐', '💻', '🎧', '🌈', '✨', '🧠'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'sym'; s.textContent = set[i % set.length];
    s.style.cssText = `left:${Math.random() * 96}%;font-size:${20 + Math.random() * 30}px;animation-duration:${18 + Math.random() * 24}s;animation-delay:${-Math.random() * 30}s;--o:${o};--rot:${(Math.random() - .5) * 120}deg`;
    box.appendChild(s);
  }
}
function fxRestart() {
  cancelAnimationFrame(raf); cx.clearRect(0, 0, cv.width, cv.height); parts = []; shoots = [];
  buildSyms();
  if (motionOff()) return;
  const p = rootEl.dataset.plan, W = cv.width, H = cv.height, d = devicePixelRatio;
  if (p === 'yearly') {
    for (let i = 0; i < 130; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.6 + .4) * d, t: Math.random() * 6, s: Math.random() * .02 + .005, k: 'star' });
  } else if (p === 'monthly') {
    for (let i = 0; i < 42; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 6 + 2) * d, v: (Math.random() * .5 + .2) * d, t: Math.random() * 6, k: 'bub' });
  } else return;
  const loop = () => {
    cx.clearRect(0, 0, cv.width, cv.height);
    for (const q of parts) {
      q.t += q.s || .02;
      if (q.k === 'star') {
        const a = .35 + Math.sin(q.t * 3) * .35;
        cx.fillStyle = `rgba(255,${210 + Math.sin(q.t) * 30 | 0},120,${a})`;
        cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 7); cx.fill();
        if (q.r > 1.5 * d) { cx.strokeStyle = `rgba(255,230,150,${a * .6})`; cx.beginPath(); cx.moveTo(q.x - q.r * 3, q.y); cx.lineTo(q.x + q.r * 3, q.y); cx.moveTo(q.x, q.y - q.r * 3); cx.lineTo(q.x, q.y + q.r * 3); cx.stroke(); }
      } else {
        q.y -= q.v; q.x += Math.sin(q.t) * .4 * d; if (q.y < -20) { q.y = cv.height + 20; q.x = Math.random() * cv.width; }
        const g = cx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r * 3);
        g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(q.x, q.y, q.r * 3, 0, 7); cx.fill();
      }
    }
    if (p === 'yearly') { /* uchuvchi yulduzlar */
      if (Math.random() < .012) shoots.push({ x: Math.random() * W, y: Math.random() * H * .5, vx: (6 + Math.random() * 6) * d, vy: (3 + Math.random() * 3) * d, l: 1 });
      shoots = shoots.filter(s => s.l > 0);
      for (const s of shoots) {
        s.x += s.vx; s.y += s.vy; s.l -= .018;
        const g = cx.createLinearGradient(s.x, s.y, s.x - s.vx * 9, s.y - s.vy * 9);
        g.addColorStop(0, `rgba(255,240,180,${s.l})`); g.addColorStop(1, 'rgba(255,200,80,0)');
        cx.strokeStyle = g; cx.lineWidth = 2 * d; cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9); cx.stroke();
      }
    }
    raf = requestAnimationFrame(loop);
  };
  loop();
}
let lastSpk = 0;
function spark(x, y) {
  const e = document.createElement('span'); e.className = 'spk'; e.textContent = ['✦', '✧', '★', '✨'][Math.random() * 4 | 0];
  e.style.cssText = `left:${x}px;top:${y}px;font-size:${10 + Math.random() * 12}px;--dx:${(Math.random() - .5) * 60}px;--dy:${20 + Math.random() * 40}px`;
  document.body.appendChild(e); setTimeout(() => e.remove(), 900);
}
addEventListener('mousemove', e => {
  const p = rootEl.dataset.plan; if (p === 'free' || motionOff()) return;
  rootEl.style.setProperty('--mx', e.clientX + 'px'); rootEl.style.setProperty('--my', e.clientY + 'px');
  if (p === 'yearly') { const t = performance.now(); if (t - lastSpk > 55) { lastSpk = t; spark(e.clientX, e.clientY); } }
  const c = e.target.closest && e.target.closest('.card');
  if (c) { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-4px)`; c._t = 1; }
});
document.addEventListener('mouseout', e => { const c = e.target.closest && e.target.closest('.card'); if (c && c._t && !c.contains(e.relatedTarget)) { c.style.transform = ''; c._t = 0; } });
addEventListener('scroll', () => { const h = document.documentElement, m = h.scrollHeight - innerHeight; $('#sp').style.width = (m > 0 ? scrollY / m * 100 : 0) + '%'; $('#totop').hidden = scrollY < 500; }, { passive: true });
$('#totop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
document.addEventListener('click', e => {
  const b = e.target.closest('.btn'); if (!b || motionOff()) return;
  const r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height);
  s.className = 'rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(s); setTimeout(() => s.remove(), 650);
});
function confetti() {
  if (a11y.motion) return;
  const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:300';
  c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
  const x = c.getContext('2d'), cols = ['#ffcf5a', '#ff5876', '#4d83ff', '#18d1b0', '#8f66ff', '#fff'];
  const ps = Array.from({ length: 160 }, () => ({ x: c.width / 2, y: c.height / 3, vx: (Math.random() - .5) * 16, vy: Math.random() * -14 - 3, s: Math.random() * 9 + 4, c: cols[Math.random() * cols.length | 0], r: Math.random() * 6 }));
  let n = 0;
  (function f() {
    x.clearRect(0, 0, c.width, c.height);
    ps.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.r += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); x.restore(); });
    if (++n < 190) requestAnimationFrame(f); else c.remove();
  })();
}
function wipe() {
  if (a11y.motion) return;
  const w = document.createElement('div');
  w.style.cssText = 'position:fixed;inset:0;z-index:250;pointer-events:none;background:radial-gradient(circle at 50% 40%,#fff 0,var(--a) 30%,var(--b) 60%,transparent 70%)';
  document.body.appendChild(w);
  w.animate([{ clipPath: 'circle(0% at 50% 40%)', opacity: .95 }, { clipPath: 'circle(75% at 50% 40%)', opacity: .8 }, { clipPath: 'circle(75% at 50% 40%)', opacity: 0 }], { duration: 1300, easing: 'ease-out' }).onfinish = () => w.remove();
}

/* ---------- Tema ---------- */
function applyTheme(animate) {
  const r = document.documentElement, u = me();
  const before = r.dataset.plan;
  r.dataset.plan = planOf(u); r.dataset.track = u ? u.track : (pending && pending.track) || 'en';
  if (animate && before !== r.dataset.plan) wipe();
  fxRestart();
}
function checkExpiry() {
  const u = me(); if (!u || !u.sub) return;
  if (u.sub.end <= Date.now()) {
    const was = u.sub.plan; u.sub = null; saveUsers();
    applyTheme(true); toast(`“${PLAN_NAME[was]}” obuna muddati tugadi. Dizayn standart holatga qaytdi.`, true);
    if (!$('#app').hidden) { renderNav(); renderMe(); route(); }
  }
}
setInterval(checkExpiry, 4000);

/* ---------- Modal ---------- */
function modal(html, cls = '') {
  const m = $('#modal'); m.hidden = false;
  m.innerHTML = `<div class="dlg ${cls}" role="dialog" aria-modal="true">${html}</div>`;
  const first = $('button,input,select,textarea,a', m); first && first.focus();
  return m.firstElementChild;
}
let dirty = false;
const closeModal = () => { $('#modal').hidden = true; $('#modal').innerHTML = ''; speechSynthesis && speechSynthesis.cancel(); if (dirty) { dirty = false; const y = scrollY; route(); scrollTo(0, y); } };
const closePanel = () => { $('#panel').hidden = true; $('#panel').innerHTML = ''; };
addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closePanel(); } });
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
$('#panel').addEventListener('click', e => { if (e.target.id === 'panel') closePanel(); });

/* =====================================================================
   KIRISH TEKSHIRUVI (gate): login yoki yo'nalish -> test -> ro'yxat
   ===================================================================== */
let pending = null;
const gate = $('#gate');
function gateShell(inner) {
  gate.hidden = false; $('#app').hidden = true;
  gate.innerHTML = `<div class="box"><div style="display:flex;justify-content:space-between;align-items:start"><div class="logo" aria-hidden="true">ILB</div>
    <button class="icon-btn" data-act="a11y" aria-label="Qulaylik sozlamalari">♿</button></div>${inner}</div>`;
  gate.querySelector('h1,h2') && gate.querySelector('h1,h2').setAttribute('tabindex', '-1');
}
function gWelcome() {
  pending = null; applyTheme();
  gateShell(`<h1 class="h2">Inclusive <span class="grad-t">Learning Book</span></h1>
    <p class="lead">Nogironligi bor va imkoniyati cheklangan insonlar uchun ingliz tili, rus tili va IT bo'yicha to'siqsiz onlayn ta'lim.</p>
    <div class="stack" style="margin-top:26px">
      <button class="btn" data-act="g-login">🔑 Men oldin ro'yxatdan o'tganman</button>
      <button class="btn ghost" data-act="g-new">🚀 Yangiman — o'qishni boshlash</button>
    </div><p class="note" style="margin-top:20px">Yangi foydalanuvchilar uchun: yo'nalish tanlanadi va qisqa daraja testi o'tkaziladi (3–4 daqiqa).</p>`);
}
function gLogin(err = '') {
  gateShell(`<h2 class="h2">Tizimga kirish</h2>
    <form id="fLogin" class="stack" style="margin-top:18px" novalidate>
      <div class="field"><label for="le">Email</label><input id="le" type="email" autocomplete="email" required></div>
      <div class="field"><label for="lp">Parol</label><input id="lp" type="password" autocomplete="current-password" required></div>
      <p id="lerr" role="alert" style="color:#e5484d;font-weight:700;margin:0">${err}</p>
      <button class="btn" type="submit">Kirish →</button>
      <button class="link" type="button" data-act="g-welcome">← Orqaga</button>
    </form>`);
  $('#fLogin').onsubmit = e => {
    e.preventDefault();
    const em = $('#le').value.trim().toLowerCase(), u = users[em];
    if (!u || u.pass !== hash($('#lp').value)) return gLogin('Email yoki parol noto‘g‘ri. Yangi bo‘lsangiz, “Yangiman” tugmasini bosing.');
    enter(em);
  };
}
function gTrack() {
  gateShell(`<div class="step">1-qadam / 3</div><h2 class="h2">Nimani o'rganmoqchisiz?</h2>
    <p class="lead" style="font-size:1rem">Tanlagan yo'nalishingiz bo'yicha daraja testi o'tkaziladi.</p>
    <div class="tcards">${Object.entries(TRACKS).map(([k, t]) => `<button class="tcard" data-act="g-pick" data-t="${k}" data-track-preview="${k}"><span class="e">${t.icon}</span><b>${t.name}</b><small>${t.tag}</small></button>`).join('')}</div>
    <button class="link" data-act="g-welcome">← Orqaga</button>`);
}
function testUI(box, tr, done) {
  const qs = PLACEMENT[tr], n = qs.length; let i = 0, score = 0, wrong = 0;
  const diff = k => k < 4 ? ['Oson', 'var(--b)'] : k < 8 ? ["O'rta", '#e0a21a'] : ['Qiyin', '#e5484d'];
  const finish = () => done(score, n, i);
  const draw = () => {
    const [q, opts] = qs[i], [dn, dc] = diff(i);
    box.innerHTML = `<div class="step">Savol ${i + 1} / ${n} · Qiyinlik: <b style="color:${dc}">${dn}</b></div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${i / n * 100}%"></i></div>
      <div style="display:flex;gap:4px;margin-top:8px" aria-hidden="true">${qs.map((_, k) => `<span style="flex:1;height:5px;border-radius:9px;background:${k < i ? diff(k)[1] : 'var(--line)'}"></span>`).join('')}</div>
      <h2 style="margin:24px 0 18px;font-size:1.4rem" tabindex="-1" id="qq">${esc(q)}</h2>
      <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><b style="opacity:.55;margin-right:10px">${'ABCD'[k]}</b>${esc(o)}</button>`).join('')}</div>`;
    $('#qq', box).focus();
    $$('.opt', box).forEach(b => b.onclick = () => {
      $$('.opt', box).forEach(x => x.disabled = true); b.classList.add('sel');
      if (+b.dataset.k === qs[i][2]) { score++; wrong = 0; } else wrong++;
      setTimeout(() => { i++; (i >= n || (wrong >= 3 && i >= 4)) ? finish() : draw(); }, 350);
    });
  };
  draw();
}
function gTest(tr) {
  pending = { track: tr }; applyTheme();
  gateShell('<div id="tbox"></div>');
  testUI($('#tbox'), tr, (score, tot, asked) => { pending.score = score; pending.level = levelOf(tr, score); pending.asked = asked; gResult(tot); });
}
function gResult(tot) {
  const t = TRACKS[pending.track], li = levelIdx(pending.track, pending.level), sl = START_LESSON[li];
  gateShell(`<div class="step">2-qadam / 3</div><h2 class="h2">Natija: ${pending.score} / ${tot}</h2>
    <p class="lead" style="font-size:1.1rem">Sizning darajangiz: <b class="grad-t">${pending.level}</b>.</p>
    <div class="progress" style="margin:14px 0"><i style="width:${(li + 1) * 20}%"></i></div>
    <div class="result" style="margin:20px 0">🎯 ${t.name} bo'yicha tavsiya: <b>${sl}-darsdan</b> boshlang. Xohlasangiz, istalgan darsni ochishingiz mumkin.${pending.asked < tot ? `<br><small>Test ${pending.asked}-savoldan keyin to'xtatildi (ketma-ket xatolar).</small>` : ''}</div>
    <button class="btn" data-act="g-reg">Hisob yaratish →</button>`);
}

function gReg(err = '') {
  gateShell(`<div class="step">3-qadam / 3</div><h2 class="h2">Hisob yaratish</h2>
    <form id="fReg" class="stack" style="margin-top:16px" novalidate>
      <div class="field"><label for="rn">Ismingiz</label><input id="rn" type="text" autocomplete="name" required></div>
      <div class="field"><label for="re">Email</label><input id="re" type="email" autocomplete="email" required></div>
      <div class="field"><label for="rp">Parol (kamida 4 belgi)</label><input id="rp" type="password" autocomplete="new-password" required></div>
      <div class="field"><label for="rd">Sizga qaysi qulaylik kerak? <small>(ixtiyoriy — interfeys moslashadi)</small></label>
        <select id="rd"><option value="">Ko'rsatmayman</option><option value="vision">Ko'rish imkoniyati cheklangan</option><option value="hearing">Eshitish imkoniyati cheklangan</option><option value="motor">Harakat imkoniyati cheklangan</option><option value="cog">O'qish / diqqat qiyinchiligi</option><option value="other">Boshqa</option></select></div>
      <p role="alert" style="color:#e5484d;font-weight:700;margin:0">${err}</p>
      <button class="btn" type="submit">Boshlash 🚀</button>
    </form>`);
  $('#fReg').onsubmit = e => {
    e.preventDefault();
    const n = $('#rn').value.trim(), em = $('#re').value.trim().toLowerCase(), p = $('#rp').value, d = $('#rd').value;
    if (!n) return gReg('Ismingizni yozing.');
    if (!/^\S+@\S+\.\S+$/.test(em)) return gReg('Email manzilni to‘g‘ri kiriting.');
    if (p.length < 4) return gReg('Parol kamida 4 belgidan iborat bo‘lsin.');
    if (users[em]) return gReg('Bu email ro‘yxatdan o‘tgan. “Orqaga” → “Men oldin ro‘yxatdan o‘tganman”.');
    users[em] = { name: n, email: em, pass: hash(p), track: pending.track, disability: d, created: Date.now(), sub: null, payments: [],
      tests: { [pending.track]: { score: pending.score, level: pending.level } }, prog: {}, watched: {}, films: {}, xp: 0 };
    saveUsers();
    if (d === 'vision') Object.assign(a11y, { scale: 1.25, read: true });
    if (d === 'motor') a11y.big = true;
    if (d === 'cog') Object.assign(a11y, { dys: true, motion: true });
    if (d) { applyA11y(); toast('Qulaylik sozlamalari sizga moslandi. “♿” tugmasi orqali o‘zgartirishingiz mumkin.'); }
    enter(em, true);
  };
}
function enter(email, first) {
  session = email; LS.set('ilb_session', email);
  gate.hidden = true; $('#app').hidden = false; applyTheme();
  renderNav(); renderMe(); renderFooter(); ux(me()); touchStreak(me()); renderChip(); checkBadges();
  if (!location.hash || first) location.hash = '#/home';
  route(); checkExpiry();
  if (first) toast(`Xush kelibsiz, ${me().name}! 🎉`);
}
function logout() {
  session = null; LS.del('ilb_session'); closePanel(); closeModal(); location.hash = '';
  applyTheme(); gWelcome();
}

/* =====================================================================
   NAVIGATSIYA va ROUTER
   ===================================================================== */
const ROUTES = {
  home: ['Menyu', '🏠'], lessons: ['Darslar', '🎬'], library: ['Kutubxona', '📚'],
  films: ['Filmlar', '🎞️'], today: ['Bugungi darslar', '📅'], practice: ['Mashq', '🧠'], plans: ['Tariflar', '💎']
};
function renderNav() {
  $('#nav').innerHTML = Object.entries(ROUTES).map(([k, [n]]) => `<a href="#/${k}" data-r="${k}" class="${k === 'plans' ? 'cta' : ''}">${n}</a>`).join('');
}
function renderMe() {
  const u = me(); if (!u) return;
  const p = plan();
  $('#btnMe').innerHTML = `<span class="av">${esc(u.name[0].toUpperCase())}</span><span>${esc(u.name.split(' ')[0])} ${p !== 'free' ? `<span class="badge ${p}">${p === 'yearly' ? '👑' : '✨'} ${PLAN_NAME[p]}</span>` : ''}</span>`;
}
function route() {
  if (!me()) return; clearTimers();
  const r = (location.hash.replace('#/', '') || 'home').split('?')[0];
  const key = ROUTES[r] ? r : 'home';
  $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === key));
  $('#nav').classList.remove('open'); $('#btnBurger').setAttribute('aria-expanded', 'false');
  const v = $('#view');
  v.innerHTML = VIEWS[key]();
  document.title = `${ROUTES[key][0]} — Inclusive Learning Book`;
  scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  observe(v); bindView(key);
}
addEventListener('hashchange', route);
function observe(root) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target.dataset.count) {
      const to = +e.target.dataset.count, suf = e.target.dataset.suf || ''; let n = 0;
      const step = () => { n += Math.max(1, to / 50); if (n >= to) { e.target.textContent = to + suf; } else { e.target.textContent = Math.floor(n) + suf; requestAnimationFrame(step); } };
      step();
    }
  }), { threshold: .15 });
  $$('.rv,[data-count]', root).forEach(el => io.observe(el));
}
const trackTabs = () => `<div class="tabs" role="tablist" aria-label="Yo'nalish">${Object.entries(TRACKS).map(([k, t]) =>
  `<button class="tab ${k === track() ? 'on' : ''}" role="tab" aria-selected="${k === track()}" data-act="switch-track" data-t="${k}">${t.icon} ${t.name}</button>`).join('')}</div>`;
const PAL = ['#2457e6,#6d3df0', '#0e9f8a,#2457e6', '#d6344f,#e0551f', '#6d3df0,#d63fa5', '#1f7ae0,#0e9f8a', '#e0551f,#d6a21f', '#0b8f6d,#6bbf2a', '#c2335a,#6d3df0'];

/* =====================================================================
   SAHIFALAR
   ===================================================================== */
const VIEWS = {};

/* ---- 1. MENYU (bosh sahifa) ---- */
const dailyWord = tr => VOCAB[tr][Math.floor(Date.now() / DAY) % VOCAB[tr].length];
const speakLang = () => track() === 'it' ? 'en-US' : T().lang;
VIEWS.home = () => {
  const u = me(), t = T(), lvl = (u.tests[u.track] || {}).level || '', li = levelIdx(u.track, lvl), sl = START_LESSON[li];
  const orbs = [['♿', '4%', '12%', '0s'], ['🤟', '78%', '2%', '.6s'], ['🦻', '88%', '46%', '1.1s'], ['👁️', '70%', '82%', '1.6s'], ['📚', '8%', '70%', '2.1s'], ['💻', '38%', '90%', '2.6s'], ['🗣️', '-2%', '42%', '.9s']];
  const done = Array.from({ length: 30 }, (_, i) => isDayDone(u, u.track, i + 1)).filter(Boolean).length;
  const dw = dailyWord(u.track);
  return `
  <section class="hero"><div class="wrap">
    <div class="rv">
      <div class="hello">👋 Salom, <b>${esc(u.name)}</b> · ${t.icon} ${t.name}${lvl ? ' · ' + lvl : ''}</div>
      <h1 class="h1">Ta'lim — <span class="grad-t">to'siqlarsiz.</span><br>Orzularingiz — <span class="grad-t">sizniki.</span></h1>
      <p class="lead">ILB — Markaziy Osiyodagi nogironligi bor insonlar uchun yaratilgan birinchi inklyuziv ta'lim platformasi. Ingliz tili, rus tili va IT — o'zingiz uchun qulay yo'l bilan.</p>
      <p style="font:700 1.1rem var(--font);margin:0 0 6px">Biz sizga yordam beramiz: <span id="rw" class="grad-t"></span><i class="caret"></i></p>
      <div class="hero-cta"><a class="btn" href="#/today">📅 Bugungi darsni boshlash</a><a class="btn ghost" href="#/lessons">🎬 Barcha darslar</a></div>
      <div class="quick" role="group" aria-label="Tezkor qulaylik">
        <button class="tab" data-act="q-contrast">🌗 Kontrast</button><button class="tab" data-act="q-font">🔠 Matn kattaligi</button><button class="tab" data-act="read-page">🔊 Sahifani o'qib ber</button><button class="tab" data-act="voice">🎙️ Ovozli buyruq</button></div>
      ${lvl ? `<p style="margin-top:18px">🎯 Daraja testi bo'yicha tavsiya: <b>${sl}-darsdan</b> boshlang. <button class="link" data-act="open-lesson" data-i="${sl - 1}">Ochish →</button></p>` : ''}
      ${done ? `<p style="margin-top:6px;font-weight:700">🔥 ${done} kunlik dars bajarildi — davom eting!</p>` : ''}
    </div>
    <div class="art rv d2" aria-hidden="true"><div class="ring"></div><div class="ring r2"></div><div class="core">${t.icon}</div>
      ${orbs.map(o => `<div class="orb" style="left:${o[1]};top:${o[2]};animation-delay:${o[3]}">${o[0]}</div>`).join('')}</div>
  </div>
  <svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path class="w3" d="M0 50 C240 90 480 0 720 40 C960 80 1200 10 1440 50 V90 H0Z"/><path class="w2" d="M0 60 C260 10 520 90 760 50 C1000 10 1220 80 1440 40 V90 H0Z"/><path d="M0 70 C300 40 600 95 900 65 C1150 40 1300 70 1440 60 V90 H0Z"/></svg>
  </section>

  <div class="marquee" aria-label="Ilhomlantiruvchi so'zlar"><div class="tr">${[...QUOTES, ...QUOTES].map(q => `<q>${q[0]}<small>— ${q[1]}</small></q>`).join('')}</div></div>

  <section class="blk" style="padding-bottom:20px"><div class="wrap">
    <div class="grid g4">${[['150', 'ta dars joyi', '🎬'], ['150', 'ta mashhur kitob', '📚'], ['3', 'yo\'nalish', '🧭'], ['30', 'kunlik reja', '📅']].map((s, i) => `
      <div class="card stat rv z d${i}"><div style="font-size:2rem">${s[2]}</div><b data-count="${s[0]}">0</b><p style="margin:0;font-weight:700">${s[1]}</p></div>`).join('')}</div>
  </div></section>

  <section class="blk" style="padding-top:30px"><div class="wrap"><div class="daily rv z">
    <div><small>✦ Kunlik so'z · ${t.name}</small><div class="w">${esc(dw[0])}</div><p style="margin:6px 0 0;font-size:1.2rem;font-weight:700">${esc(dw[1])}</p></div>
    <div style="display:grid;gap:10px"><button class="btn gold" data-act="speak" data-s="${esc(dw[0])}" data-l="${speakLang()}">🔊 Eshiting</button><a class="btn ghost" style="color:#10203f" href="#/practice">🧠 Mashq qilish</a></div></div></div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Muammo</span><h2 class="h2 rv">Millionlab inson ortda qolmoqda</h2>
    <p class="lead rv">Mavjud raqamli ta'lim platformalari qulaylik standartlarisiz yaratilgan: imo-ishora tili yo'q, ovozli boshqaruv cheklangan, ekran o'quvchi bilan mos emas.</p>
    <div class="grid g3" style="margin-top:34px">
      <div class="card stat rv"><b data-count="80" data-suf="M+">0</b><h3>Nogironligi bor insonlar</h3><p>Markaziy Osiyo va qo'shni mintaqalarda sifatli raqamli ta'limga kirish imkoni cheklangan.</p></div>
      <div class="card stat rv d1"><b data-count="0">0</b><h3>Qulay platformalar</h3><p>Ko'rish, eshitish yoki harakat cheklovlarini hisobga oladigan EdTech yechimlar deyarli yo'q.</p></div>
      <div class="card stat rv d2"><b data-count="100" data-suf="%">0</b><h3>Boy berilgan salohiyat</h3><p>Mos vositalarsiz iqtidorli insonlar IT, til va zamonaviy kasblardan chetda qoladi.</p></div>
    </div></div></section>

  <section class="blk"><div class="wrap split">
    <div><span class="eyebrow rv">Bizning yechim</span><h2 class="h2 rv">Hamma uchun <span class="grad-t">yagona platforma</span></h2>
      <p class="lead rv">Ko'rish, eshitish va harakat cheklovi bor insonlar uchun maxsus ishlab chiqilgan yagona, tushunarli dizayn va zamonaviy texnologiyalar.</p></div>
    <ul class="checks rv r d1">
      <li><span>🤟</span><div>Imo-ishora avatarlari — vizual muloqot uchun <span class="chip soon">Tez orada</span></div></li>
      <li><span>🎙️</span><div>Ovozli navigatsiya — qo'lsiz boshqarish <span class="chip">Mavjud (beta)</span></div></li>
      <li><span>🌗</span><div>Yuqori kontrast va katta matn — ♿ tugmasidan yoqing <span class="chip">Mavjud</span></div></li>
      <li><span>🧩</span><div>Har bir inson ehtiyojiga moslashuvchan interfeys <span class="chip">Mavjud</span></div></li>
    </ul></div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Qanday ishlaydi</span><h2 class="h2 rv">3 qadamda <span class="grad-t">boshlang</span></h2>
    <div class="steps" style="margin-top:44px">${[['🧭', 'Yo\'nalishni tanlang', 'Ingliz tili, rus tili yoki IT. Daraja testi sizga mos boshlanish nuqtasini topadi.'], ['📅', 'Har kuni 1 dars', '30 kunlik reja: video, kitob, vazifa va uy vazifasi — bosqichma-bosqich.'], ['🏆', 'XP, yutuq va sertifikat', 'Ball to\'plang, ketma-ketlikni saqlang, yutuqlar va sertifikat oling.']].map((s, i) => `
      <div class="card st rv d${i}"><div style="font-size:3rem;animation:bob 4s ease-in-out infinite">${s[0]}</div><h3>${s[1]}</h3><p style="color:var(--muted);margin:0">${s[2]}</p></div>`).join('')}</div></div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Imkoniyatlar</span><h2 class="h2 rv">O'rganishni o'zgartiradigan <span class="grad-t">kuchlar</span></h2>
    <div class="grid g4" style="margin-top:30px">
      ${[['🤖', 'ILB yordamchi', 'Savollarga javob beradi va so\'z tarjima qiladi (🤖 tugmasi).', 'Demo'],
         ['🤟', 'O\'zbek imo-ishora tili', 'Real vaqtda tarjima qiluvchi avatarlar — kar o\'quvchilar uchun.', 'Tez orada'],
         ['🔊', 'Ekran o\'quvchi bilan mosligi', 'Semantik HTML, ARIA va to\'liq klaviatura navigatsiyasi.', 'Mavjud'],
         ['📥', 'Oflayn rejim (PWA)', 'Sayt ilova sifatida o\'rnatiladi va internetsiz ham ochiladi.', 'Beta']].map((f, i) => `
      <div class="card rv z d${i % 4}"><div class="ico">${f[0]}</div><h3>${f[1]}</h3><p style="color:var(--muted)">${f[2]}</p><span class="chip ${f[3] === 'Tez orada' ? 'soon' : ''}">${f[3]}</span></div>`).join('')}
    </div></div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Ilhom hikoyalari</span><h2 class="h2 rv">Cheklov — <span class="grad-t">to'siq emas</span></h2>
    <p class="lead rv">Kartani bosing yoki ustiga olib boring.</p>
    <div class="people" style="margin-top:30px">${PEOPLE.map((p, i) => `<button class="flip rv z d${i % 4}" data-act="flip" aria-label="${p[1]}"><div><span class="f"><span class="em">${p[0]}</span><h3 style="margin-top:12px">${p[1]}</h3><small style="color:var(--muted)">Kartani aylantiring ↻</small></span><span class="b"><b>${p[1]}</b><span>${p[2]}</span><q>${p[3]}</q></span></div></button>`).join('')}</div>
  </div></section>

  <section class="blk"><div class="wrap">
    <span class="eyebrow rv">Nega ILB?</span><h2 class="h2 rv">Qulaylikda <span class="grad-t">birinchi</span></h2>
    <div class="grid g2" style="margin-top:30px">
      ${[['01', 'Ona tilida qo\'llab-quvvatlash', 'O\'zbek imo-ishora tilini birlashtirgan dunyodagi birinchi platforma.'],
         ['02', 'Shaxsiylashtirish', 'Kontent sizning darajangiz, uslubingiz va imkoniyatingizga moslashadi.'],
         ['03', 'Markaziy Osiyo pioneri', 'Mintaqa ta\'lim muhiti uchun maxsus ishlab chiqilgan birinchi keng qamrovli platforma.'],
         ['04', 'Yagona yechim', 'Turli nogironlik turlari uchun alohida vositalar kerak emas.']].map((f, i) => `
      <div class="card rv ${i % 2 ? 'r' : 'l'}" style="display:flex;gap:20px"><div class="grad-t" style="font:800 3rem var(--font)">${f[0]}</div><div><h3>${f[1]}</h3><p style="color:var(--muted);margin:0">${f[2]}</p></div></div>`).join('')}
    </div></div></section>

  <section class="blk"><div class="wrap split">
    <div><span class="eyebrow rv">Texnologiya</span><h2 class="h2 rv">Qulaylik — <span class="grad-t">poydevorda</span></h2>
      <p class="lead rv">Biz qulaylikni keyinchalik emas, boshidanoq o'ylab yaratamiz va nogironligi bor foydalanuvchilar bilan muntazam sinov o'tkazamiz.</p></div>
    <div class="grid g2 rv d1">${[['🐍', 'Python backend', 'Flask va Django'], ['🧠', 'AI dvigatel', 'Imo-ishora, nutq → matn'], ['♿', 'WCAG UI/UX', 'Ekran o\'quvchi, klaviatura'], ['☁️', 'Bulut', 'Tez va xavfsiz']].map(x =>
      `<div class="card" style="padding:18px"><div style="font-size:2rem">${x[0]}</div><b>${x[1]}</b><br><small style="color:var(--muted)">${x[2]}</small></div>`).join('')}</div>
  </div></section>

  <section class="blk"><div class="wrap" style="max-width:860px"><span class="eyebrow rv">Savol-javob</span><h2 class="h2 rv">Ko'p so'raladigan <span class="grad-t">savollar</span></h2>
    <div class="faq" style="margin-top:24px">${FAQ.map(f => `<details class="rv"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div></div></section>

  <section class="blk"><div class="wrap"><div class="band rv z">
    <h2 class="h2" style="color:#fff">Birgalikda ta'limni haqiqatan ham <br>hamma uchun ochamiz</h2>
    <p class="lead">Biz investorlar, ta'lim hamkorlari va ijtimoiy tashabbus egalarini qidirmoqdamiz: seed-investitsiya, NGO/universitet/davlat hamkorligi, texnologik co-development va advokatsiya.</p>
    <div class="hero-cta"><a class="btn gold" href="#/plans">💎 Tariflarni ko'rish</a><a class="btn ghost" style="color:#10203f" href="mailto:${CONTACT.email}">✉️ Hamkor bo'lish</a></div>
  </div></div></section>`;
};

/* ---- 2. DARSLAR ---- */
const lessonData = (tr, i) => ({ title: LESSON_TOPICS[tr][i], url: (LESSON_LINKS[tr] || [])[i] || '' });
const lockedFree = (i, kind) => plan() === 'free' && i >= FREE_LIMITS[kind];
VIEWS.lessons = () => {
  const u = me(), tr = u.track, w = (u.watched[tr] || []), seen = w.filter(Boolean).length;
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Videodarslar</span><h1 class="h2">${T().icon} ${T().name} — <span class="grad-t">50 ta dars</span></h1>
    <p class="lead" style="margin:0">${seen} / 50 ko'rildi. ${plan() === 'free' ? `Bepul tarifda dastlabki ${FREE_LIMITS.lessons} ta dars ochiq.` : 'Barcha darslar ochiq.'}</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap"><div class="progress" style="margin-bottom:26px"><i style="width:${seen * 2}%"></i></div>
  <div class="grid g3">${Array.from({ length: 50 }, (_, i) => {
    const l = lessonData(tr, i), lk = lockedFree(i, 'lessons');
    return `<article class="card lesson rv ${lk ? 'locked' : ''}" tabindex="0" role="button" data-act="${lk ? 'paywall' : 'open-lesson'}" data-i="${i}" aria-label="Dars ${i + 1}: ${esc(l.title)}${lk ? ' (qulflangan)' : ''}">
      <div class="thumb"><span class="num">Dars ${i + 1}</span><span class="st">${w[i] ? '✓ Ko\'rildi' : l.url ? 'Video' : 'Tez orada'}</span><div class="play" aria-hidden="true">▶</div>${lk ? '<div class="lock" aria-hidden="true">🔒</div>' : ''}</div>
      <div class="body"><h3>${esc(l.title)}</h3><span class="chip">${i < 17 ? 'Boshlang\'ich' : i < 34 ? 'O\'rta' : 'Yuqori'}</span></div></article>`;
  }).join('')}</div></div></section>`;
};
function embed(url) {
  if (!url) return `<div class="vid-empty"><div><div style="font-size:3.4rem">🎬</div><h3 style="color:#fff">Video tez orada qo'shiladi</h3><p>Bu dars uchun hali silka qo'yilmagan.<br><small>(js/config.js → LESSON_LINKS)</small></p></div></div>`;
  let m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  if (m) return `<iframe class="vid" src="https://www.youtube-nocookie.com/embed/${m[1]}" title="Videodars" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  m = url.match(/vimeo\.com\/(\d+)/); if (m) return `<iframe class="vid" src="https://player.vimeo.com/video/${m[1]}" title="Videodars" allowfullscreen loading="lazy"></iframe>`;
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(url) && /^(https?:|\/|\.)/.test(url)) return `<video class="vid" controls preload="metadata" src="${esc(url)}"></video>`;
  if (/^https?:/.test(url)) return `<div class="vid-empty"><a class="btn gold" href="${esc(url)}" target="_blank" rel="noopener">▶ Videoni ochish</a></div>`;
  return embed('');
}
function openLesson(i, tr = track()) {
  const l = lessonData(tr, i), u = me(), seen = (u.watched[tr] || [])[i], fv = isFav('l', i, tr), note = u.notes[tr + ':' + i] || '';
  modal(`<div class="dlg-h"><div><span class="eyebrow">${TRACKS[tr].name} · Dars ${i + 1}</span><h2 style="margin:0">${esc(l.title)}</h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    ${embed(l.url)}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin:18px 0"><span class="chip soon">🤟 Imo-ishora avatari — tez orada</span><span class="chip soon">📝 Transkript — tez orada</span></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-act="watched" data-i="${i}">${seen ? '✓ Ko\'rilgan (bekor qilish)' : '✔ Ko\'rdim (+15 XP)'}</button>
    <button class="btn ghost" data-act="fav" data-k="l" data-i="${i}">${fv ? '❤️ Saralangan' : '🤍 Saralash'}</button>
    <button class="btn ghost" data-act="speak" data-s="${esc(l.title)}">🔊 O'qib ber</button></div>
    <div class="field" style="margin-top:20px"><label for="note">📝 Shaxsiy yozuvlarim (avtomatik saqlanadi)</label><textarea id="note" placeholder="Bu dars bo'yicha eslatmalar…">${esc(note)}</textarea></div>`);
  $('#note').oninput = e => { u.notes[tr + ':' + i] = e.target.value; saveUsers(); };
}

/* ---- 3. KUTUBXONA ---- */
VIEWS.library = () => {
  const tr = track(), bk = BOOKS[tr], u = me();
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Kutubxona</span><h1 class="h2">${T().icon} <span class="grad-t">50 ta mashhur kitob</span> · ${T().name}</h1>
    <p class="lead" style="margin:0">Dunyoga mashhur asarlar va darsliklar. Kitobni bosing — qonuniy bepul manbada o'qing yoki kutubxonadan toping.</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:30px"><div class="wrap"><div class="shelf">${bk.map((b, i) => {
    const lk = lockedFree(i, 'books'), [c1, c2] = PAL[i % PAL.length].split(',');
    return `<button class="book rv z" style="background:linear-gradient(150deg,${c1},${c2})" data-act="${lk ? 'paywall' : 'open-book'}" data-i="${i}" aria-label="Kitob ${i + 1}: ${esc(b[0])}, ${esc(b[1])}${lk ? ' (qulflangan)' : ''}">
      <span class="no">№${String(i + 1).padStart(2, '0')}</span>${isFav('b', i) ? '<span class="fav">❤️</span>' : ''}<span class="big" aria-hidden="true">${b[2]}</span>
      <span><h3>${esc(b[0])}</h3><small>${esc(b[1])}</small></span>${lk ? '<span class="lk" aria-hidden="true">🔒</span>' : ''}</button>`;
  }).join('')}</div></div></section>`;
};
function openBook(i) {
  const tr = track(), b = BOOKS[tr][i], u = me(), own = (BOOK_LINKS[tr] || [])[i] || '', [url, lab] = own ? [own, 'Kitobni ochish'] : bookLink(b), [c1, c2] = PAL[i % PAL.length].split(','), fv = isFav('b', i);
  const first = !((u.reads[tr] ||= [])[i]); u.reads[tr][i] = true; saveUsers(); if (first) award(5);
  modal(`<div class="dlg-h"><span class="eyebrow">Kitob №${i + 1}</span><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <div style="display:grid;grid-template-columns:150px 1fr;gap:22px;align-items:center"><div class="book" style="min-height:210px;padding:14px;align-items:center;justify-content:center;cursor:default;background:linear-gradient(150deg,${c1},${c2})"><span class="big" style="font-size:4rem">${b[2]}</span></div>
    <div><h2 style="margin-bottom:4px">${esc(b[0])}</h2><p style="color:var(--muted);margin-bottom:6px"><b>${esc(b[1])}</b></p><p style="color:var(--muted)">${T().name} · ${i < 17 ? 'Boshlang\'ich' : i < 34 ? 'O\'rta' : 'Yuqori'} daraja</p>
    <div class="stack"><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">📖 ${lab}</a>
    <button class="btn ghost" data-act="fav" data-k="b" data-i="${i}">${fv ? '❤️ Saralangan' : '🤍 Saralash'}</button>
    <button class="btn ghost" data-act="speak" data-s="${esc(b[0] + '. ' + b[1])}">🔊 Nomini o'qib ber</button></div></div></div>
    <p class="note" style="margin-top:16px">ℹ️ Mualliflik huquqi himoyasidagi kitoblar to'liq matni saytda joylanmaydi — qonuniy manba/kutubxonaga yo'naltiriladi. O'zingizning faylingiz bo'lsa: <code>js/config.js → BOOK_LINKS</code>.</p>`);
}

/* ---- 4. FILMLAR ---- */
VIEWS.films = () => {
  const u = me(), tr = u.track, fl = FILMS[tr];
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Filmlar</span><h1 class="h2">${T().icon} Ilhom va <span class="grad-t">o'rganish</span> uchun filmlar</h1>
    <p class="lead" style="margin:0">${T().name} yo'nalishi bo'yicha tanlangan filmlar. Subtitrni yoqib ko'ring — til tez o'rganiladi.</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:30px"><div class="wrap grid g2">${fl.map((f, i) => {
    const [c1, c2] = PAL[(i + 2) % PAL.length].split(','), seen = (u.films[tr] || [])[i];
    return `<article class="card film rv d${i % 2}"><div class="poster" style="background:linear-gradient(160deg,${c1},${c2})"><span><em aria-hidden="true">🎬</em>${f[1]}</span></div>
      <div class="body"><h3>${esc(f[0])}</h3><div class="row"><span class="chip">${f[3]}</span>${seen ? '<span class="chip">✓ Ko\'rilgan</span>' : ''}</div>
      <p style="color:var(--muted)">${esc(f[2])}</p>
      <a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(f[0] + ' ' + f[1] + ' trailer')}">▶ Treyler</a>
      <button class="btn sm" data-act="film-seen" data-i="${i}">${seen ? 'Bekor qilish' : '✔ Ko\'rdim'}</button></div></article>`;
  }).join('')}</div></section>`;
};

/* ---- 5. BUGUNGI DARSLAR (30 kunlik reja) ---- */
const HW = {
  en: ['Shu mavzu bo\'yicha 5 ta gap yozing va tekshiruvga yuboring.', 'Mavzuga oid 3 ta savol-javobdan iborat qisqa dialog tuzing.', 'Yangi 8 ta so\'zni yozing va har biri bilan gap tuzing.', 'Shu mavzu haqida 4–5 gapli kichik paragraf yozing.'],
  ru: ['Mavzu bo\'yicha 5 ta gap yozing (rus tilida).', 'Mavzuga oid qisqa dialog tuzing (3 ta savol-javob).', 'Yangi 8 ta so\'zni yozing, har biri bilan gap tuzing.', 'Mavzu haqida 4–5 gapli kichik matn yozing.'],
  it: ['Darsdagi kodni o\'zingiz qaytadan yozing va natijani (kod yoki skrinshot) yuboring.', 'Mavzuga doir mini-masala o\'ylab toping va yeching; yechimni yuboring.', 'Darsdagi misolni biroz o\'zgartiring: nima o\'zgardi, nima uchun? Yozib bering.', 'Shu mavzuni o\'z so\'zlaringiz bilan 5 gapda tushuntiring.']
};
function dayPlan(tr, n) {
  const topic = LESSON_TOPICS[tr][n - 1], book = BOOKS[tr][(n - 1) % 50][0];
  const review = n % 7 === 0, fin = n === 30;
  return {
    n, topic, review, fin,
    title: fin ? 'Yakuniy imtihon — 30 kun natijasi' : review ? `Haftalik takrorlash: ${topic}` : topic,
    tasks: [`📺 ${n}-videodarsni ko'ring: «${topic}»`, `📖 Kutubxonadan «${book}» kitobidan 10 daqiqa o'qing`, review || fin ? '🔁 O\'tgan 6 kunlik mavzularni qisqa takrorlang' : (tr === 'it' ? '⌨️ Darsdagi misolni o\'zingiz bajarib ko\'ring' : '🗣️ Yangi so\'zlarni ovoz chiqarib 3 marta ayting')],
    hw: fin ? 'Butun oy davomida nimalarni o\'rganganingiz haqida qisqa xulosa yozing va eng yaxshi ishingizni yuklang.' : `Mavzu: «${topic}». ${HW[tr][(n - 1) % 4]}`
  };
}
function progOf(u, tr) { return (u.prog[tr] ||= { start: Date.now(), offset: 0, done: {}, hw: {} }); }
function curDay(u, tr) { const p = progOf(u, tr); return Math.min(30, Math.floor((Date.now() - p.start) / DAY) + 1 + p.offset); }
let selDay = null;
const ring = pct => `<svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="62" fill="none" stroke="var(--line)" stroke-width="14"/><circle cx="75" cy="75" r="62" fill="none" stroke="url(#rg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${389.6 * pct / 100} 389.6" transform="rotate(-90 75 75)"/><defs><linearGradient id="rg"><stop offset="0" stop-color="var(--a)"/><stop offset="1" stop-color="var(--b)"/></linearGradient></defs></svg>`;
VIEWS.today = () => {
  const u = me(), tr = u.track, p = progOf(u, tr), cd = curDay(u, tr), free = plan() === 'free';
  if (selDay === null || selDay > cd) selDay = cd;
  const isDone = n => (p.done[n] || []).length === 3 && p.done[n].every(Boolean) && (p.hw[n] || {}).status === 'checked';
  const total = Array.from({ length: 30 }, (_, i) => isDone(i + 1)).filter(Boolean).length;
  const dp = dayPlan(tr, selDay), lk = free && selDay > FREE_LIMITS.days, d = p.done[selDay] || [false, false, false], hw = p.hw[selDay];
  const url = lessonData(tr, selDay - 1).url;
  let streak = 0; for (let n = cd; n >= 1; n--) { if (isDone(n) || (n === cd && !isDone(n))) { if (isDone(n)) streak++; } else break; }
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">30 kunlik reja</span><h1 class="h2">📅 <span class="grad-t">Bugungi darslar</span> · ${T().name}</h1>
    <p class="lead" style="margin:0">Har kuni — bitta dars, kichik topshiriqlar va uy vazifasi. Bugun: <b>${cd}-kun</b>.</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap today">
    <aside class="card"><div class="ring-w">${ring(total / 30 * 100)}<b>${total}/30</b></div>
      <p style="text-align:center;color:var(--muted);margin:0 0 4px">Bajarilgan kunlar</p><p style="text-align:center;font-weight:800;margin-bottom:18px">🔥 ${streak} kunlik ketma-ketlik</p>
      <div class="days" role="list">${Array.from({ length: 30 }, (_, i) => { const n = i + 1, lock = n > cd || (free && n > FREE_LIMITS.days);
        return `<button class="day ${isDone(n) ? 'done' : ''} ${n === cd ? 'cur' : ''} ${n === selDay ? 'sel' : ''} ${lock ? 'lk' : ''}" data-act="${n > cd ? 'noday' : 'pick-day'}" data-n="${n}" aria-label="${n}-kun${isDone(n) ? ', bajarilgan' : ''}${lock ? ', yopiq' : ''}">${lock ? '🔒' : n}${n % 7 === 0 ? '<small>★</small>' : ''}</button>`; }).join('')}</div>
      <button class="btn ghost sm" style="margin-top:18px;width:100%" data-act="next-day">⏭ Ertangi kunni hozir ochish (demo)</button></aside>
    <div class="card">${lk ? `<div style="text-align:center;padding:30px 10px"><div style="font-size:4rem">🔒</div><h2>${selDay}-kun obunachilar uchun</h2><p class="lead" style="margin:10px auto 22px">Bepul tarifda dastlabki ${FREE_LIMITS.days} kunlik reja ochiq. To'liq 30 kunlik rejani ochish uchun obuna bo'ling.</p><button class="btn" data-act="goto-plans">💎 Tariflarni ko'rish</button></div>` : `
      <span class="eyebrow">${selDay}-kun ${dp.review ? '· ★ Takrorlash' : ''}${dp.fin ? '· 🏁 Imtihon' : ''}</span><h2>${esc(dp.title)}</h2>
      ${embed(url)}
      <h3 style="margin-top:22px">✅ Bugungi vazifalar</h3>
      ${dp.tasks.map((t, i) => `<label class="todo ${d[i] ? 'ok' : ''}" style="font-weight:600"><input type="checkbox" data-act="task" data-i="${i}" ${d[i] ? 'checked' : ''}> <span>${esc(t)}</span></label>`).join('')}
      <h3 style="margin-top:22px">📝 Uy vazifasi</h3><p>${esc(dp.hw)}</p>
      ${hw && hw.status === 'checking' ? `<div class="result"><b>⏳ Tekshirilmoqda…</b><p style="margin:6px 0 0;color:var(--muted)">Vazifangiz tahlil qilinmoqda.</p></div>`
      : hw && hw.status === 'checked' ? `<div class="result"><div class="score grad-t">${hw.score}/100</div><p style="margin:4px 0 8px"><b>${esc(hw.fb)}</b></p><p style="color:var(--muted);margin:0;font-size:.88rem">Yuborilgan: ${new Date(hw.at).toLocaleString('uz-UZ')}${hw.file ? ' · 📎 ' + esc(hw.file) : ''}</p><button class="btn ghost sm" style="margin-top:12px" data-act="hw-redo">↺ Qayta yuborish</button></div>`
      : `<form id="fHw"><div class="field"><label for="hwt">Javobingiz</label><textarea id="hwt" placeholder="Javobni shu yerga yozing…"></textarea></div>
        <div class="field"><label class="drop" for="hwf" id="dropl">📎 Fayl yuklash (rasm, audio, hujjat, kod) <input id="hwf" type="file" class="sr"></label></div>
        <button class="btn" type="submit">📤 Tekshirishga yuborish</button></form>`}
      <p class="note" style="margin-top:18px">ℹ️ Hozirgi avto-tekshiruv — demo (skelet). Haqiqiy loyihada AI + o'qituvchi tekshiruvi backend orqali ulanadi.</p>`}
    </div></div></section>`;
};
function checkHw(text, file) {
  const len = text.trim().length; let score = Math.min(100, 45 + Math.floor(len / 3) + (file ? 18 : 0));
  if (len < 5 && !file) score = 20;
  const fb = score >= 85 ? 'Ajoyib ish! Mavzuni yaxshi o\'zlashtirgansiz. Davom eting! 🌟' : score >= 65 ? 'Yaxshi! Yana bir oz batafsilroq yozsangiz, natija yanada yaxshi bo\'ladi.' : score >= 40 ? 'Boshlanishi yaxshi. Videoni yana bir bor ko\'rib, javobni to\'ldiring.' : 'Javob juda qisqa. Iltimos, to\'liqroq yozing va qayta yuboring.';
  return { score, fb };
}
function resolveHw(u, tr, n) {
  const h = progOf(u, tr).hw[n]; if (!h || h.status !== 'checking') return;
  setTimeout(() => {
    Object.assign(h, checkHw(h.text, h.file), { status: 'checked' }); saveUsers(); award(30);
    if (location.hash.startsWith('#/today') && selDay === n && track() === tr) route();
    toast(`${n}-kun uy vazifasi tekshirildi: ${h.score}/100`);
  }, 2400);
}

/* ---- 6. TARIFLAR ---- */
VIEWS.plans = () => {
  const u = me(), cur = plan(), mp = PRICES.monthly, yp = PRICES.yearly, save = Math.round((1 - yp / (mp * 12)) * 100);
  const sub = u.sub && cur !== 'free' ? Math.ceil((u.sub.end - Date.now()) / DAY) : 0;
  const L = (t, ok = true) => `<li class="${ok ? '' : 'no'}">${t}</li>`;
  const pv = p => `<button class="btn ghost sm" style="margin-bottom:10px" data-act="preview" data-p="${p}">👁 Dizaynni 12 soniya ko'rish</button>`;
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Tariflar</span><h1 class="h2">Sizga mos <span class="grad-t">tarifni tanlang</span></h1>
    <p class="lead" style="margin:0">Tarif kuchaygan sari <b>dizayn ham kuchayadi</b>: Bepul → Aurora → Shoh. Obuna tugasa — avvalgi holatga qaytadi.</p></div></div></div>
  <section class="blk" style="padding-top:30px"><div class="wrap">
    ${cur !== 'free' ? `<div class="sub-info ${cur}" style="margin-bottom:26px">✨ Joriy tarif: <b>${PLAN_NAME[cur]}</b> · tugashiga <b>${sub} kun</b> (${new Date(u.sub.end).toLocaleDateString('uz-UZ')})</div>` : ''}
    <div class="plans">
      <div class="card plan rv"><h3>🌱 Bepul</h3><div class="price">0 <small>so'm</small></div><p style="color:var(--muted)">Boshlash uchun: jonli, rangli dizayn, braille nuqtalar va suzuvchi belgilar.</p>
        <ul>${L(`Dastlabki ${FREE_LIMITS.lessons} ta dars va ${FREE_LIMITS.books} ta kitob`)}${L(`${FREE_LIMITS.days} kunlik reja`)}${L('Lug\'at kartalari (10 so\'z), xotira o\'yini, Pomodoro')}${L('XP va yutuqlar (×1)')}${L('Barcha qulaylik sozlamalari')}${L('To\'liq 50 dars va 50 kitob', false)}${L('Sertifikat', false)}${L('Premium dizayn effektlari', false)}</ul>
        ${pv('free')}<button class="btn ghost" disabled>${cur === 'free' ? '✓ Joriy tarif' : 'Obuna tugagach avtomatik'}</button></div>
      <div class="card plan pop rv d1"><span class="ribbon">✨ Mashhur</span><h3>✨ Oylik</h3><div class="price">${money(mp)} <small>so'm / oy</small></div><p style="color:var(--muted)">“Aurora”: tungi gradient, jonli zarrachalar, kursor nuri, 3D kartalar.</p>
        <ul>${L('Barcha 50 dars va 50 kitob')}${L('To\'liq 30 kunlik reja + uy vazifasi tekshiruvi')}${L('To\'liq lug\'at kartalari')}${L('XP ×1.5')}${L('<b>Sertifikat</b> (binafsha)')}${L('<b>Aurora</b> dizayni: zarrachalar, nur, 3D, animatsion gradient')}${L('Shoh dizayni, oflayn va mentor', false)}</ul>
        ${pv('monthly')}<button class="btn" data-act="pay" data-p="monthly">${cur === 'monthly' ? '🔁 Uzaytirish' : 'Oylik obuna →'}</button></div>
      <div class="card plan best rv d2"><span class="ribbon">👑 Eng foydali −${save}%</span><h3>👑 Yillik</h3><div class="price">${money(yp)} <small>so'm / yil</small></div><p style="color:var(--muted)">“Shoh”: yulduzli osmon, uchar yulduzlar, oltin kursor izi va ramkalar — eng kuchli dizayn.</p>
        <ul>${L('Oylik tarifdagi hamma narsa')}${L('XP ×2')}${L('<b>Oltin sertifikat</b>')}${L('<b>Shoh</b> dizayni: yulduzlar, uchar yulduzlar, oltin nur, 👑')}${L('Oflayn kurslarni yuklab olish <span class="chip soon">tez orada</span>')}${L('Imo-ishora avatari <span class="chip soon">tez orada</span>')}${L('Shaxsiy mentor <span class="chip soon">tez orada</span>')}</ul>
        ${pv('yearly')}<button class="btn gold" data-act="pay" data-p="yearly">${cur === 'yearly' ? '🔁 Uzaytirish' : '👑 Yillik obuna →'}</button></div>
    </div>
    <div class="grid g3" style="margin-top:34px">
      <div class="card"><div class="ico">🤝</div><h3>Moliyaviy yordam</h3><p style="color:var(--muted)">Kam ta'minlangan foydalanuvchilar uchun grant va chegirmalar.</p><a class="btn sm ghost" href="mailto:${CONTACT.email}?subject=Moliyaviy yordam">So'rov yuborish</a></div>
      <div class="card"><div class="ico">🏫</div><h3>Tashkilotlar uchun (B2B)</h3><p style="color:var(--muted)">NGO, maktab va universitetlar: litsenziya, analitika, maxsus kurslar.</p><a class="btn sm ghost" href="mailto:${CONTACT.email}?subject=B2B">Bog'lanish</a></div>
      <div class="card"><div class="ico">🏛️</div><h3>Davlat va korporativ</h3><p style="color:var(--muted)">Milliy dasturlar va inklyuziv ish o'rinlari uchun tayyorlov.</p><a class="btn sm ghost" href="mailto:${CONTACT.email}?subject=B2G">Bog'lanish</a></div>
    </div></div></section>`;
};

/* =====================================================================
   TO'LOV (skelet): Uzcard / Humo / Payme / Click
   ===================================================================== */
const METHODS = { uzcard: ['💳', 'Uzcard', '8600'], humo: ['💠', 'Humo', '9860'], payme: ['🟦', 'Payme', ''], click: ['🟩', 'Click', ''] };
function payFlow(p) {
  const price = PRICES[p], days = p === 'yearly' ? 365 : 30; let method = 'uzcard';
  const d = modal('', 'sm');
  const step1 = (err = '') => {
    d.innerHTML = `<div class="dlg-h"><div><span class="eyebrow">To'lov</span><h2 style="margin:0">${PLAN_NAME[p]} tarif — ${money(price)} so'm</h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
      <p style="margin-bottom:8px;font-weight:700">To'lov usulini tanlang</p>
      <div class="pay-methods" role="radiogroup">${Object.entries(METHODS).map(([k, m]) => `<button type="button" class="pm ${k === method ? 'on' : ''}" role="radio" aria-checked="${k === method}" data-m="${k}"><b>${m[0]}</b>${m[1]}</button>`).join('')}</div>
      <form id="fPay" novalidate>
        <div class="cardviz" aria-hidden="true"><div class="r"><span>${METHODS[method][1]}</span><span>${PLAN_NAME[p]}</span></div><div class="n" id="cvn">•••• •••• •••• ••••</div><div class="r"><span>${esc(me().name.toUpperCase())}</span><span id="cve">MM/YY</span></div></div>
        ${method === 'payme' || method === 'click' ? `<div class="note" style="margin-bottom:14px">${METHODS[method][1]} orqali to'lash: telefon raqamingizni kiriting, ${METHODS[method][1]} ilovasida tasdiqlaysiz.</div>
          <div class="field"><label for="ph">Telefon raqam</label><input id="ph" type="tel" placeholder="+998 90 123 45 67" value="+998 "></div>` :
        `<div class="field"><label for="cn">Karta raqami (${METHODS[method][1]}: ${METHODS[method][2]} …)</label><input id="cn" inputmode="numeric" autocomplete="cc-number" placeholder="${METHODS[method][2]} 0000 0000 0000" maxlength="19"></div>
         <div class="field"><label for="ce">Amal qilish muddati</label><input id="ce" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5"></div>
         <div class="field"><label for="ph">SMS uchun telefon</label><input id="ph" type="tel" placeholder="+998 90 123 45 67" value="+998 "></div>`}
        <p role="alert" style="color:#e5484d;font-weight:700;margin:0 0 10px">${err}</p>
        <button class="btn" type="submit" style="width:100%;justify-content:center">🔒 ${money(price)} so'm to'lash</button>
      </form><p class="note" style="margin-top:14px">🧪 <b>Demo rejim:</b> haqiqiy pul yechilmaydi. Karta: ${METHODS.uzcard[2]} yoki ${METHODS.humo[2]} bilan boshlansin. SMS kod: <b>123456</b>.</p>`;
    $$('.pm', d).forEach(b => b.onclick = () => { method = b.dataset.m; step1(); });
    const cn = $('#cn', d), ce = $('#ce', d);
    cn && (cn.oninput = () => { cn.value = cn.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim(); $('#cvn', d).textContent = cn.value || '•••• •••• •••• ••••'; });
    ce && (ce.oninput = () => { let v = ce.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); ce.value = v; $('#cve', d).textContent = v || 'MM/YY'; });
    $('#fPay', d).onsubmit = e => {
      e.preventDefault();
      const ph = $('#ph', d).value.replace(/\D/g, '');
      if (ph.length < 12) return step1('Telefon raqamni to‘liq kiriting (+998…).');
      if (cn) {
        const num = cn.value.replace(/\s/g, ''), pre = METHODS[method][2];
        if (num.length !== 16 || !num.startsWith(pre)) return step1(`${METHODS[method][1]} kartasi ${pre} bilan boshlanuvchi 16 xonali raqam bo‘lishi kerak.`);
        const m = ce.value.match(/^(\d\d)\/(\d\d)$/); if (!m || +m[1] < 1 || +m[1] > 12) return step1('Amal qilish muddatini MM/YY ko‘rinishida kiriting.');
      }
      step2(ph);
    };
  };
  const step2 = ph => {
    d.innerHTML = `<div class="dlg-h"><h2 style="margin:0">${method === 'payme' || method === 'click' ? METHODS[method][1] + ' tasdig\'i' : 'SMS tasdiqlash'}</h2><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
      <p>+${ph.slice(0, 5)}•••${ph.slice(-2)} raqamiga tasdiqlash kodi yuborildi. <small>(demo: <b>123456</b>)</small></p>
      <form id="fSms"><div class="field"><label for="sms">Tasdiqlash kodi</label><input id="sms" inputmode="numeric" maxlength="6" autocomplete="one-time-code" style="font-size:1.6rem;letter-spacing:.4em;text-align:center"></div>
      <p id="serr" role="alert" style="color:#e5484d;font-weight:700"></p><button class="btn" style="width:100%;justify-content:center" type="submit">✅ Tasdiqlash</button></form>`;
    $('#sms', d).focus();
    $('#fSms', d).onsubmit = e => {
      e.preventDefault();
      if ($('#sms', d).value !== '123456') return ($('#serr', d).textContent = 'Kod noto‘g‘ri. Demo kod: 123456');
      const u = me(), base = (u.sub && u.sub.end > Date.now() && u.sub.plan === p) ? u.sub.end : Date.now();
      u.sub = { plan: p, start: Date.now(), end: base + days * DAY, method };
      (u.payments ||= []).unshift({ at: Date.now(), plan: p, amount: price, method });
      saveUsers(); closeModal(); applyTheme(true); renderMe(); route(); confetti(); checkBadges();
      toast(p === 'yearly' ? '👑 Yillik obuna faollashdi! “Shoh” dizayni yoqildi.' : '✨ Oylik obuna faollashdi! “Aurora” dizayni yoqildi.');
    };
  };
  step1();
}
function paywall(msg) {
  modal(`<div class="dlg-h"><span class="eyebrow">Obunachilar uchun</span><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <div style="text-align:center"><div style="font-size:4rem">🔒</div><h2>${msg || 'Bu kontent obuna bilan ochiladi'}</h2><p class="lead" style="margin:0 auto 22px">Barcha 50 dars, 50 kitob va 30 kunlik reja — Oylik yoki Yillik tarifda. Dizayn ham yangilanadi!</p>
    <button class="btn" data-act="goto-plans">💎 Tariflarni ko'rish</button></div>`, 'sm');
}

/* ---- Profil paneli ---- */
function openProfile() {
  const u = me(); ux(u); const p = plan(), left = p !== 'free' ? Math.ceil((u.sub.end - Date.now()) / DAY) : 0, lv = lvlOf(u.xp), nx = 60 * lv * lv, pv = 60 * (lv - 1) * (lv - 1);
  const pn = $('#panel'); pn.hidden = false;
  pn.innerHTML = `<aside class="side" role="dialog" aria-modal="true" aria-label="Profil"><div class="dlg-h"><h2>👤 ${esc(u.name)}</h2><button class="x" data-act="close-panel" aria-label="Yopish">✕</button></div>
    <p style="color:var(--muted);margin-top:-6px">${esc(u.email)}</p>
    <div class="result" style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-weight:800"><span>⭐ ${lv}-daraja</span><span>${u.xp} XP</span></div>
      <div class="xpbar" style="margin:8px 0"><i style="width:${Math.min(100, (u.xp - pv) / (nx - pv) * 100)}%"></i></div><small>🔥 ${u.streak.count} kunlik ketma-ketlik · XP ko'paytirgich ×${XPM[p]}</small></div>
    <div class="sub-info ${p}"><b>${p === 'yearly' ? '👑' : p === 'monthly' ? '✨' : '🌱'} ${PLAN_NAME[p]} tarif</b><br>${p === 'free' ? 'Standart dizayn. Kuchliroq dizaynni ochish uchun obuna bo\'ling.' : `Tugashiga ${left} kun · ${new Date(u.sub.end).toLocaleDateString('uz-UZ')}`}</div>
    <div class="stack"><a class="btn" href="#/plans" data-act="close-panel">💎 Tariflar</a>
      <button class="btn ghost" data-act="cert">🎓 Sertifikat</button>
      <div class="field"><label for="trs">Yo'nalish</label><select id="trs">${Object.entries(TRACKS).map(([k, t]) => `<option value="${k}" ${k === u.track ? 'selected' : ''}>${t.icon} ${t.name}${u.tests[k] ? ' · ' + u.tests[k].level : ''}</option>`).join('')}</select></div>
      <button class="btn ghost" data-act="a11y">♿ Qulaylik sozlamalari</button></div>
    <h3 style="margin-top:22px">🏅 Yutuqlar</h3><div class="badges">${BADGES.map(b => `<div class="bdg ${u.badges[b[1]] ? '' : 'off'}"><b>${b[0]}</b>${b[1]}</div>`).join('')}</div>
    ${(u.payments || []).length ? `<h3 style="margin-top:22px">🧾 To'lovlar</h3>${u.payments.slice(0, 5).map(x => `<div class="note" style="margin-bottom:8px">${new Date(x.at).toLocaleDateString('uz-UZ')} · ${PLAN_NAME[x.plan]} · ${money(x.amount)} so'm · ${METHODS[x.method][1]}</div>`).join('')}` : ''}
    <h3 style="margin-top:22px">🧪 Demo asboblari</h3>
    <div class="stack"><button class="btn ghost sm" data-act="demo-expire" ${p === 'free' ? 'disabled' : ''}>⏱ Obunani 8 soniyada tugatish</button>
      <button class="btn ghost sm" data-act="demo-reset">♻ Bepul tarifga qaytarish</button>
      <button class="btn ghost sm" data-act="logout">🚪 Chiqish</button></div></aside>`;
  $('#trs').onchange = e => switchTrack(e.target.value);
}
function switchTrack(t) {
  const u = me(); closePanel();
  if (u.tests[t]) { u.track = t; saveUsers(); applyTheme(); renderMe(); route(); return; }
  const d = modal('<div id="tb2"></div>');
  testUI($('#tb2', d), t, (score, tot) => {
    u.tests[t] = { score, level: levelOf(t, score) }; u.track = t; saveUsers(); closeModal(); applyTheme(); route();
    toast(`${TRACKS[t].name}: ${score}/${tot} — daraja: ${levelOf(t, score)}`);
  });
}

/* ---- Footer ---- */
function renderFooter() {
  $('#footer').innerHTML = `<div class="wrap"><div style="display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap">
    <div style="max-width:380px"><div class="brand" style="margin-bottom:12px"><span class="logo">ILB</span><span class="brand-t"><b>Inclusive Learning Book</b><small>Education Without Barriers</small></span></div>
      <p style="color:var(--muted)">Nogironligi bor va imkoniyati cheklangan insonlar uchun ingliz tili, rus tili va IT bo'yicha to'siqsiz onlayn ta'lim.</p></div>
    <div><h4>Sahifalar</h4><div class="foot-links" style="flex-direction:column;gap:2px">${Object.entries(ROUTES).map(([k, [n]]) => `<a href="#/${k}">${n}</a>`).join('')}</div></div>
    <div><h4>Loyiha</h4><div class="foot-links" style="flex-direction:column;gap:2px"><button data-act="team">👥 Loyiha yaratuvchilari</button><button data-act="a11y">♿ Qulaylik</button><button data-act="search">🔍 Qidiruv</button><button data-act="bot">🤖 Yordamchi</button></div></div>
    <div><h4>Aloqa</h4><p style="color:var(--muted);line-height:2">✉️ ${esc(CONTACT.email)}<br>📞 ${esc(CONTACT.phone)}<br>✈️ ${esc(CONTACT.telegram)}<br>📍 ${esc(CONTACT.address)}</p></div></div>
    <div class="foot-b"><div>© ${new Date().getFullYear()} Inclusive Learning Book. Barcha huquqlar himoyalangan.</div><div>WCAG ruhida yaratilgan · Hamma uchun ♿</div></div></div>`;
}
function openTeam() {
  modal(`<div class="dlg-h"><div><span class="eyebrow">Jamoa</span><h2 style="margin:0">Loyiha <span class="grad-t">yaratuvchilari</span></h2></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <p class="lead" style="font-size:1rem">ILB — qulaylik va texnologiyani birlashtirgan, ta'limni hamma uchun ochishni maqsad qilgan jamoa.</p>
    <div class="grid g2">${TEAM.map(m => `<div class="card team"><div class="av" aria-hidden="true">${m.emoji}</div><h4>${esc(m.name)}</h4><small>${esc(m.role)}</small><p>${esc(m.bio)}</p></div>`).join('')}</div>`);
}

/* ---- Ovozli buyruqlar ---- */
function voice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast('Bu brauzer ovozli buyruqni qo‘llab-quvvatlamaydi (Chrome tavsiya etiladi).', true);
  const r = new SR(), b = $('#btnMic'); r.lang = 'uz-UZ'; r.interimResults = false;
  b.classList.add('live'); toast('🎙️ Tinglayapman: “darslar”, “kutubxona”, “filmlar”, “bugun”, “tariflar”, “menyu”');
  r.onresult = e => {
    const s = e.results[0][0].transcript.toLowerCase(); toast('Eshitildi: ' + s);
    const map = [[/dars|урок|lesson/, 'lessons'], [/kitob|kutub|книг|library/, 'library'], [/film|kino|фильм/, 'films'], [/bugun|kun|сегодня|today/, 'today'], [/mashq|o'yin|lug'at|practice/, 'practice'], [/tarif|narx|obuna|plan/, 'plans'], [/menyu|bosh|asosiy|home|меню/, 'home']];
    const m = map.find(x => x[0].test(s)); m ? (location.hash = '#/' + m[1]) : toast('Buyruq tushunilmadi', true);
  };
  r.onend = () => b.classList.remove('live'); r.onerror = () => { b.classList.remove('live'); toast('Mikrofon xatosi yoki ruxsat berilmagan', true); };
  try { r.start(); } catch { b.classList.remove('live'); }
}

/* =====================================================================
   v2 QO'SHIMCHA FUNKSIYALAR: XP/yutuqlar, Mashq markazi, qidiruv,
   yordamchi, sertifikat, saralash, dizayn namunasi
   ===================================================================== */
const XPM = { free: 1, monthly: 1.5, yearly: 2 };
const lvlOf = xp => Math.floor(Math.sqrt(xp / 60)) + 1;
const sumArr = o => Object.values(o || {}).reduce((a, x) => a + (Array.isArray(x) ? x.filter(Boolean).length : 0), 0);
function ux(u) { u.xp ||= 0; u.streak ||= { last: '', count: 0 }; u.badges ||= {}; u.favs ||= {}; u.notes ||= {}; u.reads ||= {}; u.flags ||= {}; u.films ||= {}; u.watched ||= {}; u.prog ||= {}; u.payments ||= []; u.tests ||= {}; }
function isDayDone(u, tr, n) { const p = (u.prog && u.prog[tr]) || {}, d = (p.done || {})[n] || []; return d.length === 3 && d.every(Boolean) && ((p.hw || {})[n] || {}).status === 'checked'; }
const doneCount = (u, tr) => Array.from({ length: 30 }, (_, i) => isDayDone(u, tr, i + 1)).filter(Boolean).length;
const favSet = (tr, k) => { const u = me(); return ((u.favs[tr] ||= { l: [], b: [] }))[k]; };
const isFav = (k, i, tr = track()) => !!favSet(tr, k)[i];
function toggleFav(k, i) { const a = favSet(track(), k); a[i] = !a[i]; saveUsers(); checkBadges(); return a[i]; }
const BADGES = [
  ['🌱', 'Boshlovchi', u => true],
  ['🎬', 'Tomoshabin', u => sumArr(u.watched) >= 5],
  ['📚', 'Kitobxon', u => sumArr(u.reads) >= 3],
  ['✅', 'Intizomli', u => Object.keys(u.prog).reduce((a, tr) => a + doneCount(u, tr), 0) >= 3],
  ['🧠', 'Xotira ustasi', u => !!u.flags.mem],
  ['🔥', 'Faol', u => u.xp >= 300],
  ['❤️', 'Saralovchi', u => Object.values(u.favs).reduce((a, f) => a + f.l.filter(Boolean).length + f.b.filter(Boolean).length, 0) >= 3],
  ['👑', "Premium a'zo", u => planOf(u) !== 'free']
];
function checkBadges() {
  const u = me(); if (!u) return; ux(u);
  BADGES.forEach(b => { if (!u.badges[b[1]] && b[2](u)) { u.badges[b[1]] = Date.now(); if (b[1] !== 'Boshlovchi') toast(`🏅 Yangi yutuq: ${b[0]} ${b[1]}!`); } });
  saveUsers(); renderChip();
}
function award(n) {
  const u = me(); if (!u) return; ux(u);
  const m = XPM[plan()], x = Math.round(n * m), before = lvlOf(u.xp); u.xp += x; saveUsers();
  toast(`+${x} XP${m > 1 ? ' (×' + m + ')' : ''}`);
  if (lvlOf(u.xp) > before) { toast(`⭐ Yangi daraja: ${lvlOf(u.xp)}!`); confetti(); }
  checkBadges();
}
function renderChip() { const u = me(); if (!u) return; $('#btnXp').textContent = `🔥 ${u.streak.count} · ⭐ ${lvlOf(u.xp)}`; }
function touchStreak(u) {
  const day = d => d.toISOString().slice(0, 10), t = day(new Date()), y = day(new Date(Date.now() - DAY));
  if (u.streak.last === t) return; u.streak.count = u.streak.last === y ? u.streak.count + 1 : 1; u.streak.last = t; saveUsers();
}

/* ---- 7. MASHQ MARKAZI ---- */
VIEWS.practice = () => {
  const tr = track(), u = me(), p = plan(), lim = p === 'free' ? 10 : VOCAB[tr].length, lv = lvlOf(u.xp), nx = 60 * lv * lv, pv = 60 * (lv - 1) * (lv - 1);
  return `<div class="phead"><div class="wrap"><div><span class="eyebrow">Mashq markazi</span><h1 class="h2">🧠 O'ynab <span class="grad-t">o'rganing</span> · ${T().name}</h1>
    <p class="lead" style="margin:0">Lug'at kartalari, xotira o'yini, diqqat taymeri va yutuqlar. Har bir mashq XP beradi!</p></div>${trackTabs()}</div></div>
  <section class="blk" style="padding-top:26px"><div class="wrap lab">
    <div class="card rv z"><h3>🔤 Lug'at kartalari <span class="chip">${lim} so'z</span></h3><div id="fcBox"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;align-items:center"><button class="btn sm ghost" data-act="fc-prev" aria-label="Oldingi">←</button><b id="fcN"></b><button class="btn sm ghost" data-act="fc-next" aria-label="Keyingi">→</button><button class="btn sm ghost" data-act="fc-say" aria-label="Eshitish">🔊</button><button class="btn sm ghost" data-act="fc-shuf" aria-label="Aralashtirish">🔀</button><button class="btn sm" data-act="fc-know">✔ Bilaman (+3 XP)</button></div>
      ${lim < VOCAB[tr].length ? `<p class="note" style="margin-top:12px">🔒 Qolgan ${VOCAB[tr].length - lim} ta so'z obunachilar uchun.</p>` : ''}</div>
    <div class="card rv z d1"><h3>🧩 Xotira o'yini</h3><p style="color:var(--muted)">So'z va uning tarjimasini toping. G'alaba — +40 XP.</p><div id="memBox"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><b id="memInfo"></b><button class="btn sm" data-act="mem-new">🔄 Yangi o'yin</button></div></div>
    <div class="card pomo rv z"><h3>⏱ Diqqat taymeri</h3><div class="t" id="pt">25:00</div><div style="display:flex;gap:10px;justify-content:center"><button class="btn" id="pgo" data-act="pomo-go">▶ Boshlash</button><button class="btn ghost" data-act="pomo-reset" aria-label="Qayta o'rnatish">↺</button></div>
      <p class="note" style="margin-top:14px">25 daqiqa diqqat bilan o'qing — tugasa +20 XP. Diqqat yoki charchoq muammosi bo'lganlar uchun qisqa seanslar foydali.</p></div>
    <div class="card rv z d1"><h3>🏆 Yutuqlarim</h3><div style="display:flex;justify-content:space-between;font-weight:800"><span>⭐ ${lv}-daraja</span><span>${u.xp} XP</span></div>
      <div class="xpbar" style="margin:8px 0 16px"><i style="width:${Math.min(100, (u.xp - pv) / (nx - pv) * 100)}%"></i></div>
      <div class="badges">${BADGES.map(b => `<div class="bdg ${u.badges[b[1]] ? '' : 'off'}"><b>${b[0]}</b>${b[1]}</div>`).join('')}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button class="btn sm ghost" data-act="retest">📝 Daraja testini qayta topshirish</button><button class="btn sm ghost" data-act="cert">🎓 Sertifikat</button></div></div>
  </div></section>`;
};
let fc = { i: 0, flip: false, order: [] };
function fcInit() { const tr = track(), lim = plan() === 'free' ? 10 : VOCAB[tr].length; fc = { i: 0, flip: false, order: Array.from({ length: lim }, (_, k) => k) }; drawFc(); }
const fcCur = () => VOCAB[track()][fc.order[fc.i]];
function drawFc() { const [a, b] = fcCur(); $('#fcBox').innerHTML = `<button class="fc" data-act="fc-flip" aria-label="Kartani aylantirish: ${esc(a)}"><div><span class="f">${esc(a)}</span><span class="b">${esc(b)}</span></div></button>`; $('#fcN').textContent = `${fc.i + 1}/${fc.order.length}`; }
let mg = null;
function startMem() {
  const pick = VOCAB[track()].slice().sort(() => Math.random() - .5).slice(0, 6);
  const cards = pick.flatMap((p, id) => [{ id, t: p[0] }, { id, t: p[1] }]).sort(() => Math.random() - .5);
  mg = { cards, open: [], ok: new Set(), moves: 0, lock: false, t0: Date.now() };
  $('#memBox').innerHTML = `<div class="mem">${cards.map((c, i) => `<button class="mc" data-act="mem" data-i="${i}" aria-label="Karta ${i + 1}"><div><span class="f">?</span><span class="b">${esc(c.t)}</span></div></button>`).join('')}</div>`;
  $('#memInfo').textContent = 'Yurishlar: 0';
}
function memPick(i) {
  if (!mg || mg.lock || mg.ok.has(i) || mg.open.includes(i)) return;
  const els = $$('.mc'); mg.open.push(i); els[i].classList.add('on');
  if (mg.open.length < 2) return;
  mg.moves++; $('#memInfo').textContent = 'Yurishlar: ' + mg.moves;
  const [a, b] = mg.open;
  if (mg.cards[a].id === mg.cards[b].id) {
    mg.ok.add(a); mg.ok.add(b); els[a].classList.add('ok'); els[b].classList.add('ok'); mg.open = [];
    if (mg.ok.size === mg.cards.length) { toast(`🎉 G'alaba! ${mg.moves} yurish, ${Math.round((Date.now() - mg.t0) / 1000)} soniya`); me().flags.mem = true; saveUsers(); award(40); confetti(); }
  } else { mg.lock = true; setTimeout(() => { els[a].classList.remove('on'); els[b].classList.remove('on'); if (mg) { mg.open = []; mg.lock = false; } }, 800); }
}
let pomo = { left: 1500, run: false, id: 0 };
function pomoDraw() { const t = $('#pt'); if (t) t.textContent = String(Math.floor(pomo.left / 60)).padStart(2, '0') + ':' + String(pomo.left % 60).padStart(2, '0'); const b = $('#pgo'); if (b) b.textContent = pomo.run ? '⏸ Pauza' : '▶ Boshlash'; }
function pomoGo() {
  if (pomo.run) { clearInterval(pomo.id); pomo.run = false; }
  else { pomo.run = true; pomo.id = setInterval(() => { pomo.left--; if (pomo.left <= 0) { clearInterval(pomo.id); pomo.run = false; pomo.left = 1500; toast('⏱ Ajoyib! 25 daqiqa tugadi. Dam oling 🌿'); award(20); } pomoDraw(); }, 1000); }
  pomoDraw();
}

/* ---- Qidiruv (Ctrl+K) ---- */
function searchIndex() {
  const tr = track(), out = [];
  LESSON_TOPICS[tr].forEach((t, i) => out.push({ k: '🎬', l: t, s: 'Dars ' + (i + 1), go: () => lockedFree(i, 'lessons') ? paywall() : openLesson(i) }));
  BOOKS[tr].forEach((b, i) => out.push({ k: b[2], l: b[0], s: b[1], go: () => lockedFree(i, 'books') ? paywall() : openBook(i) }));
  FILMS[tr].forEach(f => out.push({ k: '🎞️', l: f[0], s: 'Film · ' + f[1], go: () => location.hash = '#/films' }));
  VOCAB[tr].forEach(v => out.push({ k: '🔤', l: v[0], s: v[1], go: () => speak(v[0], speakLang()) }));
  Object.entries(ROUTES).forEach(([k, [n, e]]) => out.push({ k: e, l: n, s: 'Sahifa', go: () => location.hash = '#/' + k }));
  return out;
}
function openSearch() {
  const idx = searchIndex(); let cur = [];
  const d = modal(`<div class="dlg-h"><h2 style="margin:0">🔍 Qidiruv</h2><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <input id="sq" class="sr-in" type="text" placeholder="Dars, kitob, muallif, film, so'z yoki sahifa…" autocomplete="off"><div id="sres" style="margin-top:14px"></div>`);
  const show = q => {
    q = q.trim().toLowerCase();
    cur = q ? idx.filter(x => (x.l + ' ' + x.s).toLowerCase().includes(q)).slice(0, 30) : idx.filter(x => x.s === 'Sahifa');
    $('#sres', d).innerHTML = cur.length ? cur.map((x, i) => `<button class="res" data-i="${i}"><span style="font-size:1.6rem">${x.k}</span><span><b>${esc(x.l)}</b><small>${esc(x.s)}</small></span></button>`).join('') : '<p class="note">Hech narsa topilmadi.</p>';
    $$('.res', d).forEach(b => b.onclick = () => { const x = cur[+b.dataset.i]; closeModal(); x.go(); });
  };
  $('#sq', d).oninput = e => show(e.target.value); $('#sq', d).focus(); show('');
}
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (me()) openSearch(); } });

/* ---- ILB yordamchi (demo, qoidalar asosida) ---- */
function botReply(q) {
  const s = q.toLowerCase().trim(), m = s.match(/(?:tarjima|translate|перевод)\s+(.+)/), key = (m ? m[1] : s).trim();
  const hit = Object.values(VOCAB).flat().find(v => v[0].toLowerCase() === key || v[1].toLowerCase() === key);
  if (hit) return `📖 ${hit[0]} — ${hit[1]}`;
  if (m) return 'Bu so\'z lug\'atimda yo\'q. 🧠 Mashq bo\'limidagi kartalarni sinab ko\'ring.';
  const R = [
    [/salom|assalom|hello|привет|hi\b/, `Assalomu alaykum, ${me().name}! Qanday yordam bera olaman?`],
    [/tarif|narx|obuna|to'lov|tolov|pul|click|payme|humo|uzcard/, `Tariflar: Bepul — 0; Oylik — ${money(PRICES.monthly)} so'm; Yillik — ${money(PRICES.yearly)} so'm. To'lov: Uzcard, Humo, Payme, Click (hozir demo).`],
    [/qulay|kontrast|ko'r|kar\b|eshit|harakat|shrift|katta/, '♿ tugmasi: kontrast, katta matn, o\'qishga qulay shrift, ovozli o\'qish, animatsiyani o\'chirish. 🎙️ — ovozli buyruqlar.'],
    [/sertifikat/, 'Sertifikat Oylik/Yillik tarifda. 30 kunlik rejani tugatganingizda to\'liq beriladi; hozir namunani ko\'rishingiz mumkin.'],
    [/xp|ball|yutuq|daraja|streak/, 'Dars, vazifa, kitob va o\'yinlar XP beradi. Oylik ×1.5, Yillik ×2. Yutuqlarni profilingizda ko\'ring.'],
    [/dars|video/, 'Darslar bo\'limida 50 ta dars bor. Har kuni esa “Bugungi darslar”da reja bo\'yicha o\'qing.'],
    [/kitob|kutubxona/, 'Kutubxonada 50 ta mashhur kitob bor. Kitobni bosing — qonuniy bepul manba ochiladi.'],
    [/film|kino/, 'Filmlar bo\'limida yo\'nalishingizga mos ilhomlantiruvchi filmlar bor.'],
    [/test|daraja/, 'Daraja testini 🧠 Mashq bo\'limidan qayta topshirishingiz mumkin.'],
    [/rahmat|thanks|спасибо/, 'Marhamat! Omad tilayman 🌟']
  ];
  const r = R.find(x => x[0].test(s)); return r ? r[1] : 'Savolingizni to\'liq tushunmadim 🙈. Sinab ko\'ring: “tariflar”, “qulaylik”, “sertifikat”, “tarjima apple”.';
}
function openBot() {
  const d = modal(`<div class="dlg-h"><div><h2 style="margin:0">🤖 ILB yordamchi</h2><small style="color:var(--muted)">Demo — qoidalar asosida; AI keyingi bosqichda</small></div><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <div class="chat" id="chat" aria-live="polite"><div class="msg bot">Salom, ${esc(me().name)}! Tarif, qulaylik, dars haqida so'rang yoki “tarjima apple” deb yozing.</div></div>
    <div class="quick">${['Tariflar', 'Qulaylik', 'Sertifikat', 'XP', 'tarjima apple'].map(c => `<button class="tab" data-q="${c}">${c}</button>`).join('')}</div>
    <form id="fBot" style="display:flex;gap:8px;margin-top:12px"><input id="bq" type="text" placeholder="Savol yozing…" autocomplete="off"><button class="btn sm" type="submit" aria-label="Yuborish">➤</button></form>`, 'sm');
  const ask = q => { if (!q.trim()) return; const c = $('#chat', d); c.insertAdjacentHTML('beforeend', `<div class="msg me">${esc(q)}</div>`); const a = botReply(q); setTimeout(() => { c.insertAdjacentHTML('beforeend', `<div class="msg bot">${esc(a)}</div>`); c.scrollTop = c.scrollHeight; }, 350); c.scrollTop = c.scrollHeight; };
  $('#fBot', d).onsubmit = e => { e.preventDefault(); ask($('#bq', d).value); $('#bq', d).value = ''; };
  $$('[data-q]', d).forEach(b => b.onclick = () => ask(b.dataset.q)); $('#bq', d).focus();
}

/* ---- Sertifikat ---- */
function openCert() {
  const u = me(), p = plan(), tr = track();
  if (p === 'free') return paywall('Sertifikat Oylik va Yillik tarifda beriladi.');
  const n = doneCount(u, tr), ok = n >= 30;
  modal(`<div class="dlg-h"><span class="eyebrow">Sertifikat</span><button class="x" data-act="close" aria-label="Yopish">✕</button></div>
    <div class="cert ${p}">${ok ? '' : '<div class="wm">NAMUNA</div>'}<div style="font-size:3rem">${p === 'yearly' ? '👑' : '🎓'}</div><div style="letter-spacing:.3em;font-size:.8rem">INCLUSIVE LEARNING BOOK</div><h2>Sertifikat</h2><p>Ushbu sertifikat</p><div class="nm">${esc(u.name)}</div>
    <p>${T().name} bo'yicha 30 kunlik dasturni muvaffaqiyatli yakunlagani uchun beriladi.</p><p style="font-size:.85rem">Sana: ${new Date().toLocaleDateString('uz-UZ')} · Daraja: ${esc((u.tests[tr] || {}).level || '—')} · ${PLAN_NAME[p]} a'zo</p></div>
    <p class="note" style="margin-top:12px">${ok ? 'Tabriklaymiz!' : `Hozircha ${n}/30 kun bajarildi — sertifikat namunasi ko'rsatilmoqda.`}</p><button class="btn" data-act="print" style="margin-top:12px">🖨 Chop etish / PDF saqlash</button>`);
}

/* ---- Tarif dizayni namunasi (12 soniya) ---- */
let prevT = 0;
function previewTheme(p) {
  clearTimeout(prevT); rootEl.dataset.plan = p; wipe(); fxRestart();
  const o = $('.prevbar'); if (o) o.remove();
  const b = document.createElement('div'); b.className = 'prevbar';
  b.innerHTML = `👁 «${PLAN_NAME[p]}» dizayni namunasi <button class="btn sm gold" style="margin-left:10px" data-act="end-preview">Yopish</button>`;
  document.body.appendChild(b); prevT = setTimeout(endPreview, 12000);
}
function endPreview() { clearTimeout(prevT); const b = $('.prevbar'); if (b) b.remove(); applyTheme(); }

/* ---- Bosh sahifa yozuv animatsiyasi ---- */
let timers = [];
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
function typewriter() {
  const el = $('#rw'); if (!el) return;
  const W = ["ko'zi ojizlar", 'karlar va zaif eshituvchilar', 'harakat imkoniyati cheklanganlar', "o'rganishni istagan har bir inson"];
  if (motionOff()) { el.textContent = W[0]; return; }
  let wi = 0, ci = 0, del = false;
  const tick = () => { const w = W[wi]; ci += del ? -1 : 1; el.textContent = w.slice(0, ci); let d = del ? 30 : 65;
    if (!del && ci === w.length) { del = true; d = 1500; } else if (del && ci === 0) { del = false; wi = (wi + 1) % W.length; d = 350; }
    timers.push(setTimeout(tick, d)); };
  tick();
}


/* ---- Sahifa ichidagi forma/hodisalar ---- */
function bindView(key) {
  if (key === 'home') typewriter();
  if (key === 'practice') { fcInit(); startMem(); pomoDraw(); }
  if (key !== 'today') return;
  const u = me(), tr = u.track, n = selDay, f = $('#fHw');
  const hw = progOf(u, tr).hw[n]; if (hw && hw.status === 'checking') resolveHw(u, tr, n);
  if (!f) return;
  const inp = $('#hwf'); inp.onchange = () => { $('#dropl').firstChild.textContent = inp.files[0] ? '📎 ' + inp.files[0].name + ' ' : '📎 Fayl yuklash '; };
  f.onsubmit = e => {
    e.preventDefault();
    const text = $('#hwt').value, file = inp.files[0] ? inp.files[0].name : '';
    if (!text.trim() && !file) return toast('Avval javob yozing yoki fayl yuklang.', true);
    progOf(u, tr).hw[n] = { text, file, status: 'checking', at: Date.now() }; saveUsers(); route();
  };
}

/* ---- Global click delegatsiya ---- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, u = me(), tr = u && u.track;
  const A = {
    'close': closeModal, 'close-panel': closePanel, 'a11y': openA11y, 'paywall': paywall,
    'g-login': () => gLogin(), 'g-new': gTrack, 'g-welcome': gWelcome, 'g-pick': () => gTest(el.dataset.t), 'g-reg': () => gReg(),
    'open-lesson': () => lockedFree(+el.dataset.i, 'lessons') ? paywall() : openLesson(+el.dataset.i), 'open-book': () => openBook(+el.dataset.i),
    'speak': () => speak(el.dataset.s, el.dataset.l), 'read-page': () => speak(($('#view') || document.body).innerText), 'stop-read': () => speechSynthesis.cancel(),
    'a11y-reset': () => { a11y = { scale: 1, contrast: false, dys: false, motion: false, big: false, read: false }; applyA11y(); openA11y(); },
    'watched': () => { const w = (u.watched[tr] ||= []); w[+el.dataset.i] = !w[+el.dataset.i]; saveUsers(); if (w[+el.dataset.i]) award(15); dirty = false; closeModal(); route(); },
    'film-seen': () => { const f = (u.films[tr] ||= []); f[+el.dataset.i] = !f[+el.dataset.i]; saveUsers(); const y = scrollY; route(); scrollTo(0, y); },
    'switch-track': () => switchTrack(el.dataset.t),
    'pay': () => payFlow(el.dataset.p),
    'goto-plans': () => { closeModal(); location.hash = '#/plans'; },
    'pick-day': () => { selDay = +el.dataset.n; route(); },
    'noday': () => toast('Bu kun hali ochilmagan. Har kuni yangi dars ochiladi.', true),
    'next-day': () => { progOf(u, tr).offset++; saveUsers(); selDay = null; route(); toast('Keyingi kun ochildi (demo).'); },
    'task': () => { const d = (progOf(u, tr).done[selDay] ||= [false, false, false]); d[+el.dataset.i] = el.checked; saveUsers(); if (el.checked) award(10); const y = scrollY; route(); scrollTo(0, y); },
    'hw-redo': () => { delete progOf(u, tr).hw[selDay]; saveUsers(); route(); },
    'demo-expire': () => { u.sub.end = Date.now() + 8000; saveUsers(); closePanel(); toast('Obuna 8 soniyadan keyin tugaydi…', true); },
    'demo-reset': () => { u.sub = null; saveUsers(); closePanel(); applyTheme(true); renderMe(); route(); toast('Bepul tarifga qaytildi.'); },
    'logout': logout,
    'q-contrast': () => { a11y.contrast = !a11y.contrast; applyA11y(); },
    'q-font': () => { a11y.scale = a11y.scale >= 1.5 ? 1 : +(a11y.scale + .1).toFixed(2); applyA11y(); },
    'voice': voice, 'search': openSearch, 'bot': openBot, 'team': openTeam, 'cert': () => { closePanel(); openCert(); }, 'print': () => window.print(),
    'flip': () => el.classList.toggle('on'),
    'fav': () => { const on = toggleFav(el.dataset.k, +el.dataset.i); el.textContent = on ? '❤️ Saralangan' : '🤍 Saralash'; dirty = true; },
    'preview': () => previewTheme(el.dataset.p), 'end-preview': endPreview,
    'fc-flip': () => { fc.flip = !fc.flip; el.classList.toggle('on', fc.flip); },
    'fc-next': () => { fc.i = (fc.i + 1) % fc.order.length; fc.flip = false; drawFc(); },
    'fc-prev': () => { fc.i = (fc.i - 1 + fc.order.length) % fc.order.length; fc.flip = false; drawFc(); },
    'fc-say': () => speak(fcCur()[0], speakLang()),
    'fc-shuf': () => { fc.order.sort(() => Math.random() - .5); fc.i = 0; fc.flip = false; drawFc(); },
    'fc-know': () => { award(3); fc.i = (fc.i + 1) % fc.order.length; fc.flip = false; drawFc(); },
    'mem': () => memPick(+el.dataset.i), 'mem-new': startMem, 'pomo-go': pomoGo,
    'pomo-reset': () => { clearInterval(pomo.id); pomo.run = false; pomo.left = 1500; pomoDraw(); },
    'retest': () => { const t = track(), d = modal('<div id="tb3"></div>'); testUI($('#tb3', d), t, (score, tot) => { u.tests[t] = { score, level: levelOf(t, score) }; saveUsers(); closeModal(); award(25); toast(`Yangi daraja: ${levelOf(t, score)} (${score}/${tot})`); route(); }); }
  };
  if (A[act]) { if (el.tagName !== 'INPUT') { if (el.tagName === 'A' && act === 'close-panel') { A[act](); return; } e.preventDefault && el.tagName !== 'A' && e.preventDefault(); } A[act](); }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button][data-act]')) { e.preventDefault(); e.target.click(); }
});
$('#btnSearch').onclick = openSearch; $('#btnXp').onclick = openProfile; $('#botfab').onclick = openBot; $('#btnA11y').onclick = openA11y; $('#btnMic').onclick = voice; $('#btnMe').onclick = openProfile;
$('#btnBurger').onclick = () => { const o = $('#nav').classList.toggle('open'); $('#btnBurger').setAttribute('aria-expanded', o); };

/* ---------- Boshlash ---------- */
applyA11y();
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
if (me()) { enter(session); } else { session = null; gWelcome(); }
})();
