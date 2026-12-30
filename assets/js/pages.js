/* Geetanjali Olympiad School: inner pages */
(function () {
  // Where the admission form is sent. Leave empty to open the visitor's email app instead.
  // Paste the address of your form handler here, for example 'https://example.com/enquiry'.
  var FORM_ENDPOINT = '';
  var SCHOOL_EMAIL = 'info@geetanjalipuppalaguda.com';

  var $ = function (s, r) {
    return (r || document).querySelector(s);
  };
  var $$ = function (s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  };
  window.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  var burger = $('.burger'),
    nav = $('#nav');
  function menu(open) {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  }
  burger.addEventListener('click', function () {
    menu(!nav.classList.contains('open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menu(false);
  });

  // Dialogs
  $$('dialog').forEach(function (d) {
    $('.x', d).addEventListener('click', function () {
      d.close();
    });
    d.addEventListener('click', function (e) {
      if (e.target === d) d.close();
    });
  });

  // Admission form
  var apply = $('#apply'),
    form = $('form', apply),
    note = $('.note', apply);
  $$('[data-apply]').forEach(function (b) {
    b.addEventListener('click', function () {
      menu(false);
      apply.showModal();
    });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (FORM_ENDPOINT) {
      note.textContent = 'Sending…';
      fetch(FORM_ENDPOINT, { method: 'POST', body: data })
        .then(function (r) {
          if (!r.ok) throw 0;
          form.reset();
          note.textContent = 'Thank you. The admissions office will contact you soon.';
        })
        .catch(function () {
          note.textContent = 'That did not send. Please call +91 8977756860.';
        });
      return;
    }
    var lines = [];
    data.forEach(function (v, k) {
      lines.push(k + ': ' + v);
    });
    location.href =
      'mailto:' +
      SCHOOL_EMAIL +
      '?subject=' +
      encodeURIComponent('Admission enquiry 2027-28') +
      '&body=' +
      encodeURIComponent(lines.join('\n'));
    note.textContent =
      'Your email app should open with the enquiry ready to send. If it does not, call +91 8977756860.';
  });

  // Photo viewer
  var viewer = $('#photo'),
    pic = $('figure img', viewer),
    cap = $('figcaption', viewer),
    list = $$('.shot img, .th img'),
    cur = 0;
  function photo(i) {
    cur = (i + list.length) % list.length;
    pic.src = list[cur].src;
    pic.alt = list[cur].alt;
    cap.textContent = list[cur].alt;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-photo]');
    if (!b || b.dataset.dragged) return;
    list.forEach(function (im) {
      im.loading = 'eager';
    });
    photo(+b.dataset.photo);
    viewer.showModal();
  });
  $('.pv', viewer).addEventListener('click', function () {
    photo(cur - 1);
  });
  $('.nx', viewer).addEventListener('click', function () {
    photo(cur + 1);
  });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') photo(cur - 1);
    if (e.key === 'ArrowRight') photo(cur + 1);
  });
})();

/* Contact form and video player */
(function () {
  // Paste your form handler's address here to receive messages directly; empty opens the visitor's email app.
  var CONTACT_ENDPOINT = '';
  [].forEach.call(document.querySelectorAll('form[data-mail]'), function (f) {
    var note = f.querySelector('.note');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(f),
        lines = [];
      if (CONTACT_ENDPOINT) {
        note.textContent = 'Sending…';
        fetch(CONTACT_ENDPOINT, { method: 'POST', body: data })
          .then(function (r) {
            if (!r.ok) throw 0;
            f.reset();
            note.textContent = 'Thank you. We will reply soon.';
          })
          .catch(function () {
            note.textContent = 'That did not send. Please call +91 8977756860.';
          });
        return;
      }
      data.forEach(function (v, k) {
        lines.push(k + ': ' + v);
      });
      location.href =
        'mailto:info@geetanjalipuppalaguda.com?subject=' +
        encodeURIComponent(f.dataset.mail) +
        '&body=' +
        encodeURIComponent(lines.join('\n'));
      note.textContent =
        'Your email app should open with the message ready to send. If it does not, call +91 8977756860.';
    });
  });
  // On the live website videos play here; opened from a folder, YouTube only allows them in a new tab.
  var player = document.getElementById('player');
  if (!player || location.protocol === 'file:') return;
  var box = player.querySelector('div');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-video]');
    if (!a || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    box.innerHTML = '';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.video + '?autoplay=1&rel=0';
    f.title = a.textContent.trim();
    f.allow = 'autoplay; encrypted-media; picture-in-picture';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.appendChild(f);
    player.showModal();
  });
  player.addEventListener('close', function () {
    box.innerHTML = '';
  });
})();
