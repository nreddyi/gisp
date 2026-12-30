/* Geetanjali Olympiad School: home page 3 and blog */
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
  function pick(k) { names.forEach(function (b, i) { b.setAttribute('aria-selected', i === k); b.tabIndex = i === k ? 0 : -1; pp[i].classList.toggle('on', i === k); }); }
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
