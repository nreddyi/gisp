/* Geetanjali Olympiad School */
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

  // Hero messages
  var slides = $$('.slide'), dots = $$('.dots button'), at = 0, timer;
  function show(n) {
    at = n;
    slides.forEach(function (s, i) { s.classList.toggle('on', i === n); });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === n); });
    document.dispatchEvent(new CustomEvent('slide', { detail: n }));
  }
  dots.forEach(function (d, i) { d.addEventListener('click', function () { clearInterval(timer); show(i); }); });
  if (!window.calm) timer = setInterval(function () { if (!document.hidden) show((at + 1) % slides.length); }, 7000);
  $('.hbtns').addEventListener('focusin', function () { clearInterval(timer); });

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

/* Home page interactions */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var frame = $('#frame'), head = $('.site-head'), read = $('#read'), queued = false;

  // Words light up as you read down the page
  read.innerHTML = read.textContent.split(' ').map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
  var words = $$('#read span');

  function update() {
    queued = false;
    var vh = innerHeight;
    head.classList.toggle('stuck', scrollY > 8);
    if (window.calm) return;
    // The hero photo opens out to the full width of the screen
    var side = Math.max(20, innerWidth / 2 - 660), p = Math.max(0, Math.min(1, scrollY / (vh * .45)));
    frame.style.setProperty('--gap', side * (1 - p) + 'px');
    frame.style.setProperty('--round', 24 * (1 - p) + 'px');
    frame.style.setProperty('--zoom', 1.08 - .08 * p);
    var r = read.getBoundingClientRect(), lit = (vh * .82 - r.top) / (r.height + vh * .25) * words.length;
    words.forEach(function (w, i) { w.classList.toggle('dim', i > lit); });
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); update();

  // Hero photo wipes across with each message
  var pics = $$('#frame > img');
  document.addEventListener('slide', function (e) {
    pics.forEach(function (p, i) { p.classList.toggle('was', p.classList.contains('on') && i !== e.detail); });
    pics.forEach(function (p, i) { p.classList.toggle('on', i === e.detail); });
  });
  $('#frame .dots').addEventListener('click', function () { this.classList.add('still'); });
  $('.hbtns').addEventListener('focusin', function () { $('#frame .dots').classList.add('still'); });

  // Working hours: orange up to the time now in Hyderabad, and a ripple under the pointer
  var ruler = $('#ruler'), ticks = $$('#ruler i');
  (function clock() {
    var t = new Date(Date.now() + 330 * 60000), m = t.getUTCHours() * 60 + t.getUTCMinutes() - 480;
    ticks.forEach(function (k, i) { k.classList.toggle('past', m >= 0 && m <= 540 && i * 10 <= m); });
    setTimeout(clock, 60000);
  })();
  ruler.addEventListener('pointermove', function (e) {
    var r = ruler.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 54;
    ticks.forEach(function (k, i) { var b = k.classList.contains('h') ? .5 : .3; k.style.setProperty('--s', b + (1.4 - b) * Math.exp(-Math.pow((i - x) / 3.2, 2))); });
  });
  ruler.addEventListener('pointerleave', function () { ticks.forEach(function (k) { k.style.removeProperty('--s'); }); });

  // Campus panels open under the pointer
  var shots = $$('#panels .shot');
  function open(s) { shots.forEach(function (o) { o.classList.toggle('on', o === s); }); }
  shots.forEach(function (s) { s.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(s); }); s.addEventListener('focus', function () { open(s); }); });
  open(shots[1]);
})();
