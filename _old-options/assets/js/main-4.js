/* Geetanjali Olympiad School: home page 4 (campus passport) and its blog */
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

/* Campus passport */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  if (!$('#slider')) return;
  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ----- Stamps ----- */
  var NAMES = ['Working day', 'Programmes', 'Olympiad', 'Class X', 'Photo hunt', 'Admission'], got = load('geetanjali-passport'), toast = $('#toast'), hide;
  function show() {
    var n = got.filter(Boolean).length;
    $$('[data-s]').forEach(function (l) { l.classList.toggle('got', !!got[+l.dataset.s]); });
    $('#tn').textContent = n;
    $('#bt').textContent = n === 6 ? 'All six stamps. You know our school well now. Come and see it for real.' : n ? n + ' of 6 collected. Tap a stamp to go to it.' : 'Tap a stamp to find out where to earn it.';
  }
  function earn(i) {
    if (got[i]) return;
    got[i] = 1; save('geetanjali-passport', got); show();
    var full = got.filter(Boolean).length === 6, t = $('#tray');
    toast.textContent = full ? 'Passport complete! Well explored.' : 'New stamp: ' + NAMES[i]; toast.classList.add('up'); clearTimeout(hide); hide = setTimeout(function () { toast.classList.remove('up'); }, 3200);
    t.classList.remove('bump'); void t.offsetWidth; t.classList.add('bump'); burst(full ? 70 : 26);
  }
  function burst(n) {
    if (window.calm || !document.body.animate) return;
    var C = ['#FF8F2B', '#FFD04A', '#0B6B4F', '#6B4DE6', '#E4472E'];
    for (var i = 0; i < n; i++) (function () { var b = document.createElement('i'), x = (Math.random() - .5) * innerWidth * .8; b.className = 'bit'; b.style.cssText = 'left:50%;top:120px;background:' + C[i % 5]; document.body.appendChild(b); b.animate([{ transform: 'none' }, { transform: 'translate(' + x + 'px,' + (innerHeight * (.4 + Math.random() * .6)) + 'px) rotate(' + Math.random() * 900 + 'deg)', opacity: 0 }], { duration: 1400 + Math.random() * 1100, easing: 'cubic-bezier(.2,.6,.5,1)' }).onfinish = function () { b.remove(); }; })();
  }
  var book = $('#book');
  $('#tray').addEventListener('click', function () { book.showModal(); });
  $$('a', book).forEach(function (a) { a.addEventListener('click', function () { book.close(); }); });
  $('#bap').addEventListener('click', function () { book.close(); $('#apply').showModal(); });
  $('#brs').addEventListener('click', function () { got = []; save('geetanjali-passport', got); show(); });
  show();

  /* ----- Hero: stack of stamps ----- */
  var SECONDS = 6, root = $('#slider'), deck = $('#deck'), st = $$('.stamp', deck), tx = $$('.tx'), n = st.length, at = 0, busy = false, paused = window.calm, focus = false, held = null, timer = 0;
  function lay() { st.forEach(function (s, i) { s.dataset.d = (i - at + n) % n; s.setAttribute('aria-hidden', i !== at); }); tx.forEach(function (t, i) { t.classList.toggle('on', i === at); t.toggleAttribute('inert', i !== at); }); $('#hn').textContent = at + 1; timer = 0; }
  function next(way) {
    if (busy) return; var top = st[at]; top.style.transform = '';
    if (window.calm) { at = (at + 1) % n; lay(); return; }
    busy = true; top.style.setProperty('--way', way || -1); top.classList.add('off');
    setTimeout(function () { at = (at + 1) % n; lay(); top.style.transition = 'none'; top.classList.remove('off'); void top.offsetWidth; top.style.transition = ''; busy = false; }, 340);
  }
  function prev() {
    if (busy) return; at = (at + n - 1) % n; var s = st[at];
    if (!window.calm) { s.style.transition = 'none'; s.style.setProperty('--way', -1); s.classList.add('off'); void s.offsetWidth; s.style.transition = ''; s.classList.remove('off'); } lay();
  }
  function pause(v) { paused = v; root.classList.toggle('paused', v); $('.play').setAttribute('aria-label', v ? 'Play slides' : 'Pause slides'); }
  $('.next').addEventListener('click', function () { next(-1); }); $('.prev').addEventListener('click', prev); $('.play').addEventListener('click', function () { pause(!paused); });
  root.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') next(-1); if (e.key === 'ArrowLeft') prev(); });
  root.addEventListener('focusin', function (e) { focus = e.target.matches(':focus-visible'); }); root.addEventListener('focusout', function () { focus = false; });
  st.forEach(function (s, i) {
    s.addEventListener('pointerdown', function (e) { if (i !== at || busy || e.button) return; held = { x: e.clientX, y: e.clientY, d: 0 }; s.setPointerCapture(e.pointerId); s.classList.add('hold'); });
    s.addEventListener('pointermove', function (e) { if (!held || i !== at) return; held.d = e.clientX - held.x; s.style.transform = 'translate(' + held.d + 'px,' + (e.clientY - held.y) * .35 + 'px) rotate(' + (held.d / 22 - 2) + 'deg)'; });
    ['pointerup', 'pointercancel'].forEach(function (v) { s.addEventListener(v, function () { if (!held) return; var d = held.d; held = null; s.classList.remove('hold'); if (Math.abs(d) > 70) next(d > 0 ? 1 : -1); else s.style.transform = ''; }); });
  });
  setInterval(function () { if (!paused && !focus && !held && !document.hidden && !$('dialog[open]') && ++timer >= SECONDS * 4) next(-1); }, 250);
  pause(paused); lay();

  /* ----- The working day ----- */
  var clock = $('#clock'), day = $('#day'), sun = $('.sun');
  function mix(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }) + ')'; }
  function time() {
    var m = +clock.value, p = m / 540, h = 8 + Math.floor(m / 60), mm = m % 60, w = innerWidth < 600;
    $('#now').textContent = (h > 12 ? h - 12 : h) + ':' + (mm < 10 ? '0' : '') + mm + (h < 12 ? ' AM' : ' PM'); clock.setAttribute('aria-valuetext', $('#now').textContent);
    sun.style.left = 8 + p * 84 + '%'; sun.style.top = (w ? 190 : 215) - Math.sin(p * Math.PI) * (w ? 70 : 120) + 'px';
    day.style.background = p < .4 ? mix([255, 197, 155], [150, 214, 255], p / .4) : p < .65 ? 'rgb(150,214,255)' : mix([150, 214, 255], [255, 150, 110], (p - .65) / .35);
    if (m === 540) earn(0);
  }
  clock.addEventListener('input', time); time();

  /* ----- Match the pairs ----- */
  var cards = $$('.mc'), open = [], pairs = 0, box = $('#cards'), LABEL = ['Early Learning', 'Music Area', 'Art and Craft', 'Hobby Clubs'];
  function deal() { open = []; pairs = 0; cards.forEach(function (c) { c.classList.remove('up', 'ok'); c.setAttribute('aria-label', 'Hidden card'); }); $$('.plist .hit').forEach(function (a) { a.classList.remove('hit'); }); $('#mt').textContent = 'Turn over two cards to find a pair.'; cards.slice().sort(function () { return Math.random() - .5; }).forEach(function (c) { box.appendChild(c); }); }
  cards.forEach(function (c) { c.addEventListener('click', function () {
    if (open.length === 2 || c.classList.contains('up')) return;
    c.classList.add('up'); c.setAttribute('aria-label', LABEL[c.dataset.k]); open.push(c);
    if (open.length < 2) return;
    if (open[0].dataset.k === c.dataset.k) { open.forEach(function (o) { o.classList.add('ok'); }); open = []; pairs++; $('[data-p="' + c.dataset.k + '"]').classList.add('hit'); $('#mt').textContent = pairs === 4 ? 'All four pairs found!' : LABEL[c.dataset.k] + ' found.'; if (pairs === 4) earn(1); }
    else { $('#mt').textContent = 'Not a pair. Remember where they are.'; setTimeout(function () { open.forEach(function (o) { o.classList.remove('up'); o.setAttribute('aria-label', 'Hidden card'); }); open = []; }, 850); }
  }); });
  $('#again').addEventListener('click', deal); deal();

  /* ----- Speed sums ----- */
  var sb = $('.sbox'), sa = $('#sa'), left, from;
  function sum() {
    var k = Math.floor(Math.random() * 3), a = 3 + Math.floor(Math.random() * 9), b = 2 + Math.floor(Math.random() * 8), r = k === 0 ? a + b : k === 1 ? a : a * b, q = k === 0 ? a + ' + ' + b : k === 1 ? (a + b) + ' − ' + b : a + ' × ' + b, set = [r];
    while (set.length < 4) { var w = r + Math.floor(Math.random() * 9) - 4; if (w > 0 && set.indexOf(w) < 0) set.push(w); }
    $('#sq').textContent = q + ' = ?'; $('#sinfo').textContent = 'Sum ' + (6 - left) + ' of 5'; sa.innerHTML = '';
    set.sort(function () { return Math.random() - .5; }).forEach(function (v) { var x = document.createElement('button'); x.type = 'button'; x.textContent = v; x.addEventListener('click', function () { if (v !== r) { x.classList.remove('no'); void x.offsetWidth; x.classList.add('no'); return; } if (--left) { sum(); } else done(); }); sa.appendChild(x); });
  }
  function done() { var s = ((performance.now() - from) / 1000).toFixed(1); sb.classList.remove('run'); $('#sq').textContent = s + ' sec'; $('#sinfo').textContent = 'Five out of five. Now pass it to your child.'; $('#sgo').textContent = 'Play again'; earn(2); }
  $('#sgo').addEventListener('click', function () { left = 5; from = performance.now(); sb.classList.add('run'); sum(); });

  /* ----- Rocket ----- */
  var CL = ['Pre-primary', 'Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X'], gr = $('#grade'), fly = $('#fly');
  function climb() { var g = +gr.value; fly.style.setProperty('--p', g / 10); fly.classList.toggle('hi', g > 4); $('#cls').textContent = CL[g]; gr.setAttribute('aria-valuetext', CL[g]); $$('.stg article').forEach(function (a, i) { a.classList.toggle('now', i === 0 ? g < 6 : g > 5); }); if (g === 10) earn(3); }
  gr.addEventListener('input', climb); climb();

  /* ----- Photo hunt ----- */
  var FIND = [['the two green frogs', 0], ['green balloons', 1], ['a paintbrush at work', 9], ['a yellow door', 4], ['a basketball hoop', 3], ['colourful wristbands', 5], ['blue chairs around a table', 2]], hunt = $('.hunt'), grid = $('#grid'), shots = $$('.shot', grid), list = [], cur;
  function ask() { cur = list.shift(); $('#hq').textContent = 'Find ' + cur[0] + '. ' + (list.length ? list.length + ' more after this.' : 'Last one!'); }
  function stop(msg) { hunt.classList.remove('live'); grid.classList.remove('seek'); $('#hgo').textContent = 'Start the hunt'; $('#hq').textContent = msg; cur = null; setTimeout(function () { shots.forEach(function (s) { delete s.dataset.dragged; }); }, 50); setTimeout(function () { if (!cur) shots.forEach(function (s) { s.classList.remove('yes'); }); }, 2500); }
  $('#hgo').addEventListener('click', function () {
    if (cur) { stop('Play the photo hunt: we name something, you find the photo.'); return; }
    list = FIND.slice().sort(function () { return Math.random() - .5; }).slice(0, 5); shots.forEach(function (s) { s.classList.remove('yes'); s.dataset.dragged = 1; }); hunt.classList.add('live'); grid.classList.add('seek'); $('#hgo').textContent = 'Stop'; ask();
  });
  shots.forEach(function (s, i) { s.addEventListener('click', function () {
    if (!cur || s.classList.contains('yes')) return;
    if (i === cur[1]) { s.classList.add('yes'); if (list.length) ask(); else { stop('You found all five. Tap any photo to see it big.'); earn(4); } }
    else { s.classList.remove('nope'); void s.offsetWidth; s.classList.add('nope'); }
  }); });

  /* ----- Admission tickets ----- */
  var tix = $('#tix'), li = $$('li', tix);
  function slide(d) { tix.scrollBy({ left: d * (li[0].offsetWidth + 18), behavior: window.calm ? 'auto' : 'smooth' }); }
  $('#ap').addEventListener('click', function () { slide(-1); }); $('#anx').addEventListener('click', function () { slide(1); });
  tix.addEventListener('scroll', function () { if (tix.scrollLeft + tix.clientWidth >= tix.scrollWidth - 30) earn(5); }, { passive: true });

  /* ----- Documents checklist ----- */
  var docs = $$('[data-doc]'), was = load('geetanjali-documents'), note = $('.dn');
  function tell() { var l = docs.filter(function (d) { return !d.checked; }).length; note.textContent = l === 0 ? 'All set. You are ready to apply.' : l < docs.length ? l + ' to go' : ''; }
  docs.forEach(function (d, i) { d.checked = !!was[i]; d.addEventListener('change', function () { tell(); save('geetanjali-documents', docs.map(function (x) { return x.checked; })); }); }); tell();
})();
