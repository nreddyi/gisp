/* Geetanjali Olympiad School: home page 5 (classic) and its blog */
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
  if (slides.length && !window.calm) timer = setInterval(function () { if (!document.hidden) show((at + 1) % slides.length); }, 7000);
  var hero = $('.hbox');
  if (hero) hero.addEventListener('focusin', function () { clearInterval(timer); });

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

  var pics = $$('.pics img');
  document.addEventListener('slide', function (e) { pics.forEach(function (p, i) { p.classList.toggle('on', i === e.detail); }); });
})();
