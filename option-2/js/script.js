/* Geetanjali Olympiad School: option 2 */
(function () {
  // Where the forms are sent. Paste the address of your form handler between the quotes,
  // for example 'https://example.com/enquiry'. Empty: the visitor's email app opens instead.
  var FORM_ENDPOINT = '';
  var SCHOOL_EMAIL = 'info@geetanjalipuppalaguda.com';

  function one(s, r) {
    return (r || document).querySelector(s);
  }
  function all(s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  }

  // Phone and tablet menu
  var burger = one('.burger'),
    menu = one('#menu');
  function openMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.textContent = open ? 'Close' : 'Menu';
  }
  burger.addEventListener('click', function () {
    openMenu(!menu.classList.contains('open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') openMenu(false);
  });

  // Pop-ups
  all('dialog').forEach(function (d) {
    one('.x', d).addEventListener('click', function () {
      d.close();
    });
    d.addEventListener('click', function (e) {
      if (e.target === d || e.target.tagName === 'FIGURE') d.close();
    });
  });

  // Forms
  function handle(form, subject) {
    var note = one('.note', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form),
        lines = [];
      if (FORM_ENDPOINT) {
        note.textContent = 'Sending…';
        fetch(FORM_ENDPOINT, { method: 'POST', body: data })
          .then(function (r) {
            if (!r.ok) throw 0;
            form.reset();
            note.textContent = 'Thank you. The school office will contact you soon.';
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
        'mailto:' +
        SCHOOL_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(lines.join('\n'));
      note.textContent =
        'Your email app should open with the message ready to send. If it does not, call +91 8977756860.';
    });
  }
  var apply = one('#apply'),
    chosen = null;
  handle(one('form', apply), 'Admission enquiry 2027-28');
  all('form[data-mail]').forEach(function (f) {
    handle(f, f.dataset.mail);
  });
  all('[data-apply]').forEach(function (b) {
    b.addEventListener('click', function () {
      openMenu(false);
      if (chosen !== null) one('[name="Class"]', apply).selectedIndex = chosen;
      apply.showModal();
    });
  });

  // Photo viewer
  var viewer = one('#photo'),
    pic = one('img', viewer),
    cap = one('figcaption', viewer),
    photos = all('.shot img'),
    at = 0;
  function show(i) {
    at = (i + photos.length) % photos.length;
    pic.src = photos[at].src;
    pic.alt = cap.textContent = photos[at].alt;
  }
  all('[data-photo]').forEach(function (b) {
    b.addEventListener('click', function () {
      show(+b.dataset.photo);
      viewer.showModal();
    });
  });
  one('.pv', viewer).addEventListener('click', function () {
    show(at - 1);
  });
  one('.nx', viewer).addEventListener('click', function () {
    show(at + 1);
  });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });

  // Videos play on the page once the site is online. Opened from a folder, they open on YouTube.
  var player = one('#player'),
    box = one('div', player);
  if (location.protocol !== 'file:')
    all('[data-video]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey) return;
        e.preventDefault();
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.video + '?autoplay=1&rel=0';
        f.title = 'Video';
        f.allow = 'autoplay; encrypted-media; picture-in-picture';
        f.allowFullscreen = true;
        f.referrerPolicy = 'strict-origin-when-cross-origin';
        box.innerHTML = '';
        box.appendChild(f);
        player.showModal();
      });
    });
  player.addEventListener('close', function () {
    box.innerHTML = '';
  });

  // Class picker
  var classes = all('[data-class]'),
    stages = all('.stage');
  classes.forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.dataset.class,
        name = n === '0' ? 'Pre-primary' : 'Class ' + n;
      chosen = +n;
      classes.forEach(function (c) {
        c.setAttribute('aria-pressed', c === b);
      });
      stages.forEach(function (s) {
        var on = s.dataset.for.split(' ').indexOf(n) > -1;
        s.classList.toggle('on', on);
        if (on) {
          one('.who', s).textContent = name;
          one('.btn span', s).textContent = name;
        }
      });
    });
  });

  // Campus photo strip
  var strip = one('.strip');
  all('[data-move]').forEach(function (b) {
    b.addEventListener('click', function () {
      strip.scrollBy({ left: b.dataset.move * strip.clientWidth * 0.7, behavior: 'smooth' });
    });
  });

  // Hero slider: full width
  var hero = one('.hero');
  if (!hero) return;
  var slides = all('.slide', hero),
    words = all('.word', hero),
    hold = one('.hold', hero),
    count = one('.steer b', hero),
    peek = one('.peek', hero);
  var now = 0,
    timer = null,
    calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
    stopped = calm;
  function preview() {
    var k = (now + 1) % slides.length,
      name = one('.big', words[k]).textContent;
    one('img', peek).src = one('img', slides[k]).src;
    one('b', peek).textContent = name;
    peek.setAttribute('aria-label', 'Next slide: ' + name);
  }
  function go(i) {
    var back = i < now,
      old = now;
    now = (i + slides.length) % slides.length;
    if (now === old) return;
    slides.forEach(function (s, k) {
      s.classList.toggle('was', k === old);
      s.classList.toggle('on', k === now);
    });
    words.forEach(function (w, k) {
      w.classList.toggle('on', k === now);
    });
    count.textContent = now + 1;
    preview();
    if (calm || !slides[now].animate) return;
    // The new photo wipes in from the side, then its text appears
    var ease = { duration: 900, easing: 'cubic-bezier(0.7, 0, 0.2, 1)' };
    slides[now].animate(
      [{ clipPath: back ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0)' }],
      ease,
    );
    one('img', slides[now]).animate(
      [{ transform: 'translateX(' + (back ? -9 : 9) + '%) scale(1.08)' }, { transform: 'none' }],
      { duration: 1300, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
    );
    words[now].animate(
      [
        { opacity: 0, transform: 'translateY(24px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 600, delay: 200, fill: 'backwards', easing: 'ease-out' },
    );
  }
  function run() {
    clearInterval(timer);
    if (!stopped)
      timer = setInterval(function () {
        if (!document.hidden) go(now + 1);
      }, 6500);
    hold.classList.toggle('off', stopped);
    hold.setAttribute('aria-label', stopped ? 'Play slides' : 'Pause slides');
  }
  one('.prev', hero).addEventListener('click', function () {
    go(now - 1);
    run();
  });
  one('.next', hero).addEventListener('click', function () {
    go(now + 1);
    run();
  });
  peek.addEventListener('click', function () {
    go(now + 1);
    run();
  });
  hold.addEventListener('click', function () {
    stopped = !stopped;
    run();
  });
  // Swipe or drag
  var startX = null;
  hero.addEventListener('pointerdown', function (e) {
    if (!e.target.closest('a, button')) startX = e.clientX;
  });
  window.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var d = e.clientX - startX;
    startX = null;
    if (Math.abs(d) > 40) {
      go(now + (d < 0 ? 1 : -1));
      run();
    }
  });
  window.addEventListener('pointercancel', function () {
    startX = null;
  });
  preview();
  run();
})();
