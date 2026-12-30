/* Geetanjali Olympiad School: home page 4 and its blog */
(function () {
  // Where the admission form is sent. Leave empty to open the visitor's email app instead.
  // Paste the address of your form handler here, for example 'https://example.com/enquiry'.
  var FORM_ENDPOINT = '';
  var SCHOOL_EMAIL = 'info@geetanjalipuppalaguda.com';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  window.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  var burger = $('.burger'), nav = $('#nav');
  function menu(open) { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  // Dialogs
  $$('dialog').forEach(function (d) {
    $('.x', d).addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  });

  // Admission form
  var apply = $('#apply'), form = $('form', apply), note = $('.note', apply);
  $$('[data-apply]').forEach(function (b) { b.addEventListener('click', function () { menu(false); apply.showModal(); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (FORM_ENDPOINT) {
      note.textContent = 'Sending…';
      fetch(FORM_ENDPOINT, { method: 'POST', body: data }).then(function (r) {
        if (!r.ok) throw 0;
        form.reset(); note.textContent = 'Thank you. The admissions office will contact you soon.';
      }).catch(function () { note.textContent = 'That did not send. Please call +91 8977756860.'; });
      return;
    }
    var lines = []; data.forEach(function (v, k) { lines.push(k + ': ' + v); });
    location.href = 'mailto:' + SCHOOL_EMAIL + '?subject=' + encodeURIComponent('Admission enquiry 2027-28') + '&body=' + encodeURIComponent(lines.join('\n'));
    note.textContent = 'Your email app should open with the enquiry ready to send. If it does not, call +91 8977756860.';
  });

  // Photo viewer
  var viewer = $('#photo'), pic = $('figure img', viewer), cap = $('figcaption', viewer), list = $$('.shot img, .th img'), cur = 0;
  function photo(i) { cur = (i + list.length) % list.length; pic.src = list[cur].src; pic.alt = list[cur].alt; cap.textContent = list[cur].alt; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-photo]');
    if (!b || b.dataset.dragged) return;
    list.forEach(function (im) { im.loading = 'eager'; });
    photo(+b.dataset.photo); viewer.showModal();
  });
  $('.pv', viewer).addEventListener('click', function () { photo(cur - 1); });
  $('.nx', viewer).addEventListener('click', function () { photo(cur + 1); });
  viewer.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') photo(cur - 1); if (e.key === 'ArrowRight') photo(cur + 1); });
})();

/* Hero slider: arrows, progress lines, drag or swipe, arrow keys, autoplay with pause */
(function () {
  var SECONDS = 6;   // how long each slide stays
  var root = document.getElementById('slider');
  if (!root) return;
  var all = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var ph = all('.ph'), tx = all('.tx'), th = all('.thumbs button'), stage = root.querySelector('.photos'), play = root.querySelector('.play');
  var n = ph.length, pos = 0, to = 0, held = 0, last = 0, paused = window.calm, over = false, grab = null;
  var wrap = function (v) { return ((v % n) + n) % n; };

  function draw() {
    ph.forEach(function (p, i) {
      var d = wrap(i - pos + n / 2) - n / 2, seen = Math.abs(d) < 1;
      p.style.visibility = seen ? 'visible' : 'hidden';
      if (seen) { p.style.transform = 'translate3d(' + d * 100 + '%,0,0)'; p.firstElementChild.style.transform = 'translate3d(' + -d * 45 + '%,0,0)'; }
      tx[i].style.visibility = Math.abs(d) < .5 ? 'visible' : 'hidden';
      tx[i].style.opacity = Math.max(0, 1 - Math.abs(d) * 2.4);
      tx[i].style.transform = 'translateX(' + d * 90 + 'px)';
    });
  }
  function mark() {
    var at = wrap(Math.round(to));
    root.dataset.at = at;
    th.forEach(function (b, i) { b.classList.toggle('on', i === at); b.style.setProperty('--t', 0); if (i === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    tx.forEach(function (t, i) { t.toggleAttribute('inert', i !== at); });
  }
  function go(v) { to = Math.round(v); held = 0; if (window.calm) { pos = to; draw(); } mark(); }
  function pause(v) { paused = v; root.classList.toggle('paused', v); play.setAttribute('aria-label', v ? 'Play slides' : 'Pause slides'); }

  function frame(t) {
    var dt = Math.min(50, t - last); last = t;
    if (!grab && Math.abs(to - pos) > .0005) { pos += (to - pos) * (1 - Math.exp(-dt / 150)); draw(); }
    else if (!grab && pos !== to) { pos = to; draw(); }
    if (!paused && !over && !grab && !document.hidden && !document.querySelector('dialog[open]')) {
      held += dt; th[wrap(to)].style.setProperty('--t', Math.min(1, held / (SECONDS * 1000)));
      if (held >= SECONDS * 1000) go(to + 1);
    }
    requestAnimationFrame(frame);
  }

  root.querySelector('.prev').addEventListener('click', function () { go(to - 1); });
  root.querySelector('.next').addEventListener('click', function () { go(to + 1); });
  play.addEventListener('click', function () { pause(!paused); });
  th.forEach(function (b, i) { b.addEventListener('click', function () { var d = wrap(i - to + n / 2) - n / 2; go(to + d); }); });
  root.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(to - 1); if (e.key === 'ArrowRight') go(to + 1); });
  root.addEventListener('focusin', function (e) { over = e.target.matches(':focus-visible'); });
  root.addEventListener('focusout', function () { over = false; });

  stage.addEventListener('pointerdown', function (e) { if (e.button) return; grab = { x: e.clientX, p: pos, t: performance.now() }; stage.setPointerCapture(e.pointerId); stage.classList.add('drag'); });
  stage.addEventListener('pointermove', function (e) { if (grab) { pos = grab.p - (e.clientX - grab.x) / stage.clientWidth; draw(); } });
  ['pointerup', 'pointercancel'].forEach(function (ev) { stage.addEventListener(ev, function (e) {
    if (!grab) return;
    var dx = e.clientX - grab.x, quick = performance.now() - grab.t < 350 && Math.abs(dx) > 30, base = Math.round(grab.p);
    stage.classList.remove('drag'); grab = null;
    if (ev === 'pointerup' && (quick || Math.abs(dx) > stage.clientWidth * .2)) go(base + (dx < 0 ? 1 : -1)); else go(base);
  }); });

  pause(paused); mark(); draw(); requestAnimationFrame(function (t) { last = t; frame(t); });

  // Learning stages: select one to see it
  var names = [].slice.call(document.querySelectorAll('.names button')), pp = [].slice.call(document.querySelectorAll('.pp'));
  var trees = [].slice.call(document.querySelectorAll('.tr'));
  function pick(k) { names.forEach(function (b, i) { b.setAttribute('aria-selected', i === k); b.tabIndex = i === k ? 0 : -1; pp[i].classList.toggle('on', i === k); if (trees[i]) trees[i].classList.toggle('on', i === k); }); }
  names.forEach(function (b, i) {
    b.addEventListener('click', function () { pick(i); });
    b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); var k = (i + d + names.length) % names.length; pick(k); names[k].focus(); } });
  });
  pick(0);
})();

/* Photo filters, counting results and the documents checklist */
(function () {
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  $$('.filters button').forEach(function (b, _, all) {
    b.addEventListener('click', function () {
      var f = b.dataset.f;
      all.forEach(function (o) { o.classList.toggle('on', o === b); o.setAttribute('aria-pressed', o === b); });
      $$('.grid .shot').forEach(function (s) { s.hidden = f !== 'all' && s.dataset.k !== f; });
      document.querySelector('.grid').classList.toggle('some', f !== 'all');
    });
  });

  var nums = $$('[data-n]');
  if (nums.length && !window.calm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var end = +e.target.dataset.n, from = performance.now();
      requestAnimationFrame(function step(t) { var p = Math.min(1, Math.max(0, t - from) / 1100); e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); });
    }); }, { threshold: .6 });
    nums.forEach(function (n) { io.observe(n); });
  }

  var docs = $$('[data-doc]'), note = document.querySelector('.dn'), KEY = 'geetanjali-documents', saved = [];
  if (!docs.length) return;
  try { saved = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  function tell() { var left = docs.filter(function (d) { return !d.checked; }).length; note.textContent = left === 0 ? 'All set. You are ready to apply.' : left < docs.length ? left + ' to go' : ''; }
  docs.forEach(function (d, i) { d.checked = !!saved[i]; d.addEventListener('change', function () { tell(); try { localStorage.setItem(KEY, JSON.stringify(docs.map(function (x) { return x.checked; }))); } catch (e) {} }); });
  tell();
})();

/* The playful parts */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var COLORS = ['#F58A1F', '#FFD04A', '#3E8EDE', '#2F9E73', '#E4572E', '#FF9A8B'];

  function confetti(x, y) {
    if (window.calm || !document.body.animate) return;
    for (var i = 0; i < 34; i++) (function () {
      var b = document.createElement('i'), a = Math.random() * 6.283, d = 90 + Math.random() * 190;
      b.className = 'bit'; b.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:' + COLORS[i % 6];
      document.body.appendChild(b);
      b.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d - 80) + 'px) rotate(' + Math.random() * 500 + 'deg)', opacity: 1, offset: .5 }, { transform: 'translate(' + Math.cos(a) * d * 1.25 + 'px,' + (Math.sin(a) * d + 240) + 'px) rotate(' + Math.random() * 1000 + 'deg)', opacity: 0 }], { duration: 1500 + Math.random() * 500, easing: 'cubic-bezier(.15,.7,.4,1)' }).onfinish = function () { b.remove(); };
    })();
  }
  function from(el) { var r = el.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2); }

  // The light at the end of every page
  var lamp = $('#lamp'), pull = $('.pull');
  pull.addEventListener('click', function () { var on = lamp.classList.toggle('lit'); pull.setAttribute('aria-pressed', on); pull.setAttribute('aria-label', on ? 'Switch the light off' : 'Switch the light on'); });
  if (!$('#slider')) return;

  // Hero: the mouse draws a line that fades away
  var chalk = $('#chalk'), hero = $('#slider'), trail = [];
  if (!window.calm && matchMedia('(hover: hover)').matches) {
    var cx = chalk.getContext('2d'), live = false;
    hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); trail.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }); if (!live) { live = true; requestAnimationFrame(ink); } });
    hero.addEventListener('pointerleave', function () { trail.push(null); });
    var ink = function (now) {
      var w = hero.clientWidth, h = hero.clientHeight; if (chalk.width !== w || chalk.height !== h) { chalk.width = w; chalk.height = h; }
      cx.clearRect(0, 0, w, h); cx.lineCap = 'round'; cx.strokeStyle = '#F58A1F';
      while (trail.length && (!trail[0] || now - trail[0].t > 1100)) trail.shift();
      for (var i = 1; i < trail.length; i++) { var a = trail[i - 1], b = trail[i]; if (!a || !b) continue; var k = 1 - (now - b.t) / 1100; cx.globalAlpha = Math.max(0, k) * .9; cx.lineWidth = 2 + 5 * k; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
      if (trail.length) requestAnimationFrame(ink); else live = false;
    };
  }

  // Clock: the time in Hyderabad
  (function tick() { var t = new Date(Date.now() + 330 * 60000), m = t.getUTCMinutes(); $('#hh').setAttribute('transform', 'rotate(' + (t.getUTCHours() % 12 * 30 + m / 2) + ' 60 60)'); $('#mh').setAttribute('transform', 'rotate(' + m * 6 + ' 60 60)'); setTimeout(tick, 20000); })();

  // Early Learning: abacus
  var rods = $$('.rod').map(function (r) { return { b: [].slice.call(r.children), n: 0 }; });
  rods.forEach(function (r) { r.b.forEach(function (b, i) { b.addEventListener('click', function () {
    r.n = i >= 5 - r.n ? 4 - i : 5 - i;
    r.b.forEach(function (o, k) { o.classList.toggle('r', k >= 5 - r.n); });
    var sum = rods.reduce(function (s, q) { return s + q.n; }, 0);
    $('#count').textContent = sum; $('#count').nextElementSibling.textContent = sum === 15 ? 'all fifteen, well done!' : sum === 1 ? 'bead' : 'beads';
    if (sum === 15) from($('.abacus'));
  }); }); });

  // Music Area: xylophone
  var audio;
  $$('.xylo button').forEach(function (b) { b.addEventListener('pointerdown', play); b.addEventListener('click', function (e) { if (e.detail === 0) play.call(b); }); });
  function play() {
    var b = this; b.classList.add('hit'); setTimeout(function () { b.classList.remove('hit'); }, 140);
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
      [[1, .3], [4, .08]].forEach(function (p) { var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime; o.frequency.value = b.dataset.hz * 2 * p[0]; g.gain.setValueAtTime(p[1], t); g.gain.exponentialRampToValueAtTime(.001, t + .9 / p[0]); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 1); });
    } catch (e) {}
  }

  // Art and Craft: drawing board
  var paper = $('#paper'), pen = paper.getContext('2d'), col = '#1E1A4F', down = null;
  function guide() { pen.clearRect(0, 0, 900, 420); pen.save(); pen.strokeStyle = 'rgba(30,26,79,.32)'; pen.lineWidth = 4; pen.setLineDash([4, 14]); pen.lineCap = 'round'; pen.beginPath(); pen.moveTo(470, 50); pen.lineTo(590, 150); pen.lineTo(450, 270); pen.lineTo(350, 130); pen.closePath(); pen.moveTo(470, 50); pen.lineTo(450, 270); pen.moveTo(350, 130); pen.lineTo(590, 150); pen.stroke(); pen.beginPath(); pen.moveTo(450, 270); pen.bezierCurveTo(400, 340, 560, 330, 620, 390); pen.stroke(); pen.restore(); }
  guide();
  function at(e) { var r = paper.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 900, (e.clientY - r.top) / r.height * 420]; }
  function line(p) { pen.strokeStyle = col; pen.lineWidth = 11; pen.lineCap = 'round'; pen.beginPath(); pen.moveTo(down[0], down[1]); pen.lineTo(p[0], p[1]); pen.stroke(); down = p; }
  paper.addEventListener('pointerdown', function (e) { paper.setPointerCapture(e.pointerId); down = at(e); line([down[0] + .1, down[1]]); });
  paper.addEventListener('pointermove', function (e) { if (down) line(at(e)); });
  ['pointerup', 'pointercancel'].forEach(function (v) { paper.addEventListener(v, function () { down = null; }); });
  $$('.swatch [data-c]').forEach(function (b, _, all) { b.addEventListener('click', function () { col = b.dataset.c; all.forEach(function (o) { o.classList.toggle('on', o === b); }); }); });
  $('.wipe').addEventListener('click', guide);

  // Hobby Clubs: colour lab
  var MIX = { r: ['#E4572E', 'red. now add another colour'], y: ['#FFD04A', 'yellow. now add another colour'], b: ['#3E8EDE', 'blue. now add another colour'], ry: ['#F58A1F', 'red + yellow = orange!'], br: ['#7B4FC9', 'red + blue = purple!'], by: ['#3DA863', 'yellow + blue = green!'], bry: ['#7A5136', 'all three = brown!'] }, got = {}, lab = $('.lab');
  function pour() { var k = Object.keys(got).sort().join(''), m = MIX[k] || ['#DCE9F7', 'mix two colours and see what you make']; $('#mix').setAttribute('fill', m[0]); $('#mix').setAttribute('y', 112 - k.length * 12); $('#made').textContent = m[1]; lab.classList.remove('boil'); void lab.offsetWidth; if (k) lab.classList.add('boil'); }
  $$('.drops [data-d]').forEach(function (b) { b.addEventListener('click', function () { got[b.dataset.d] = 1; pour(); }); });
  $('.rinse').addEventListener('click', function () { got = {}; pour(); });

  // Medals and puzzles
  $$('.medal').forEach(function (m) { m.addEventListener('click', function () { from(m.querySelector('.disc')); }); });
  var Q = [['How many squares can you find in a 2 by 2 grid?', [4, 5, 6, 8], 5, 'Four small ones, plus the big one around them.'], ['What comes next? 1, 1, 2, 3, 5, 8, …', [11, 12, 13, 16], 13, 'Each number is the sum of the two before it.'], ['Paint the outside of a 3 by 3 by 3 cube. How many of the small cubes have no paint?', [0, 1, 3, 9], 1, 'Only the one hiding right in the middle.'], ['A clock shows 3:00. What is the angle between its hands?', ['30°', '60°', '90°', '120°'], '90°', 'A quarter turn, one quarter of 360°.']], qi = 0;
  function ask() { var q = Q[qi]; $('#q').textContent = q[0]; $('#say').textContent = ''; $('#ans').innerHTML = ''; q[1].forEach(function (a) { var b = document.createElement('button'); b.type = 'button'; b.textContent = a; b.addEventListener('click', function () { var ok = a === q[2]; b.className = ok ? 'yes' : 'no'; $('#say').textContent = ok ? 'Correct! ' + q[3] : 'Not quite. Try another.'; if (ok) from(b); }); $('#ans').appendChild(b); }); }
  $('#nextq').addEventListener('click', function () { qi = (qi + 1) % Q.length; ask(); }); ask();

  // Photo table
  var table = $('#table'), pol = $$('.pola'), spot = [], z = 20, hold = null, wide = matchMedia('(min-width: 961px)');
  function put(i) { pol[i].style.transform = wide.matches ? 'translate(' + spot[i][0] + 'px,' + spot[i][1] + 'px) rotate(' + spot[i][2] + 'deg)' : ''; }
  function spread(mix) {
    var seats = pol.map(function (_, i) { return i; }); if (mix) seats.sort(function () { return Math.random() - .5; });
    var step = (table.clientWidth - 256) / 5;
    pol.forEach(function (p, i) { var s = seats[i], c = s % 6, r = s > 5 ? 1 : 0, j = mix ? Math.random() : (i * 7 % 10) / 10; spot[i] = [c * step + (j - .5) * 24 * (c % 5 ? 1 : 0), r * 318 + (c % 2 ? 26 : 0) + j * 12, (j - .5) * 14]; put(i); });
  }
  pol.forEach(function (p, i) {
    p.addEventListener('pointerdown', function (e) { if (!wide.matches || e.button) return; hold = { i: i, x: e.clientX, y: e.clientY, a: spot[i][0], b: spot[i][1], m: false }; p.style.zIndex = ++z; p.setPointerCapture(e.pointerId); });
    p.addEventListener('pointermove', function (e) { if (!hold || hold.i !== i) return; var dx = e.clientX - hold.x, dy = e.clientY - hold.y; if (Math.hypot(dx, dy) > 5) { hold.m = true; p.dataset.dragged = 1; p.classList.add('drag'); } if (hold.m) { spot[i][0] = Math.max(-60, Math.min(table.clientWidth - 190, hold.a + dx)); spot[i][1] = Math.max(-30, Math.min(400, hold.b + dy)); put(i); } });
    ['pointerup', 'pointercancel'].forEach(function (v) { p.addEventListener(v, function () { hold = null; p.classList.remove('drag'); setTimeout(function () { delete p.dataset.dragged; }, 30); }); });
  });
  $('#shuffle').addEventListener('click', function () { spread(true); });
  addEventListener('resize', function () { spread(false); }); spread(false);

  // Admission road: the bus drives between stops
  var road = $('#road'), bus = $('.bus'), stops = $$('.stop'), steps = $$('.sc li'), now = 0, go = 0, N = stops.length;
  function X(p) { return .06 + p / (N - 1) * .88; } function Y(x) { return 85 + Math.sin(x * 9.4) * (innerWidth < 600 ? 20 : 42); }
  var d = ''; for (var k = 0; k <= 60; k++) d += (k ? 'L' : 'M') + (k / 60 * 1000).toFixed(1) + ' ' + Y(k / 60).toFixed(1); $$('#road path.r1, #road path.r2').forEach(function (p) { p.setAttribute('d', d); });
  stops.forEach(function (s, i) { s.style.left = X(i) * 100 + '%'; s.style.top = 40 + Y(X(i)) + 'px'; s.addEventListener('click', function () { drive(i); }); });
  function park() { var x = X(now), w = road.clientWidth, slope = Math.atan2(Y(x + .01) - Y(x - .01), .02 * w) * 57.3; slope = Math.max(-14, Math.min(14, slope)); bus.style.left = x * 100 + '%'; bus.style.top = 40 + Y(x) + 'px'; bus.style.transform = 'rotate(' + slope + 'deg) scaleX(' + (go < now - .01 ? -1 : 1) + ')'; }
  function drive(i) {
    go = i; steps.forEach(function (s, k) { s.classList.toggle('on', k === i); }); stops.forEach(function (s, k) { s.classList.toggle('done', k <= i); if (k === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });
    $('#bprev').disabled = i === 0; $('#bnext').disabled = i === N - 1;
    if (window.calm) { now = i; park(); } else requestAnimationFrame(roll);
    if (i === N - 1) setTimeout(function () { if (go === N - 1) from(bus); }, 900);
  }
  var rolling = false;
  function roll() { if (rolling) return; rolling = true; (function f() { now += (go - now) * .075; if (Math.abs(go - now) < .004) { now = go; rolling = false; } park(); if (rolling) requestAnimationFrame(f); })(); }
  $('#bnext').addEventListener('click', function () { drive(Math.min(N - 1, go + 1)); }); $('#bprev').addEventListener('click', function () { drive(Math.max(0, go - 1)); });
  addEventListener('resize', park); drive(0); park();
})();
