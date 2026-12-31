/* Geetanjali Olympiad School: option 4 */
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

  var root = document.documentElement,
    calm = !root.classList.contains('anim');
  root.dataset.on = 1;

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
  var doors = all('.door'),
    stages = all('.stage'),
    chips = all('[data-class]'),
    slab = one('.slab');
  function choose(n) {
    chosen = n === '' ? null : +n;
    chips.forEach(function (c) {
      c.setAttribute('aria-pressed', c.dataset.class === n);
    });
    stages.forEach(function (s) {
      var b = one('.btn b', s);
      b.textContent = +n > 1 && one('[data-class="' + n + '"]', s) ? 'Class ' + n : b.dataset.name;
    });
  }
  function slide(d) {
    if (slab && d) {
      slab.style.width = d.offsetWidth + 'px';
      slab.style.height = d.offsetHeight + 'px';
      slab.style.transform = 'translate(' + d.offsetLeft + 'px,' + d.offsetTop + 'px)';
    }
  }
  doors.forEach(function (d, i) {
    d.addEventListener('click', function () {
      if (d.getAttribute('aria-pressed') === 'true') return;
      doors.forEach(function (o) {
        o.setAttribute('aria-pressed', o === d);
      });
      stages.forEach(function (s, k) {
        s.classList.toggle('on', k === i);
      });
      slide(d);
      choose(stages[i].dataset.first);
      if (calm) return;
      one('.shape', stages[i]).animate(
        [{ clipPath: 'circle(8% at 50% 100%)' }, { clipPath: 'circle(142% at 50% 100%)' }],
        { duration: 950, easing: 'cubic-bezier(0.6, 0, 0.15, 1)' },
      );
      one('img', stages[i]).animate([{ transform: 'scale(1.35)' }, { transform: 'none' }], {
        duration: 1200,
        easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      });
      all('.info > *, .tk li', stages[i]).forEach(function (e, n) {
        e.animate(
          [
            { opacity: 0, transform: 'translateX(44px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 560, delay: 120 + n * 55, fill: 'backwards', easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
        );
      });
    });
  });
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      choose(c.dataset.class);
    });
  });
  function settle() {
    slide(one('.door[aria-pressed="true"]'));
  }
  settle();
  window.addEventListener('resize', settle);
  if (document.fonts) document.fonts.ready.then(settle);

  // Animation switch in the footer
  var sw = one('.motion');
  if (sw) {
    sw.textContent = calm ? 'Turn animations on' : 'Turn animations off';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) sw.hidden = true;
    sw.addEventListener('click', function () {
      try {
        localStorage.setItem('still', calm ? '0' : '1');
      } catch (e) {}
      location.reload();
    });
  }

  // Splits a heading or paragraph into words so that each can move
  function split(el, cls) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 1) return walk(c);
        if (c.nodeType !== 3) return;
        var bits = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) {
            bits.appendChild(document.createTextNode(' '));
            return;
          }
          var w = document.createElement('span'),
            i = document.createElement('span');
          w.className = cls;
          i.textContent = t;
          i.style.setProperty('--i', n++);
          w.appendChild(i);
          bits.appendChild(w);
        });
        node.replaceChild(bits, c);
      });
    })(el);
    return n;
  }

  // The school video in the first slide: plays without sound until the visitor turns it on
  function reel(v) {
    var seen = true,
      wish = false,
      wait = null,
      sound = one('.sound', hero),
      me = { failed: false };
    function apply() {
      if (wish && seen) {
        var p = v.play();
        if (p)
          p.catch(function (e) {
            if (e.name !== 'AbortError') {
              me.failed = true;
              me.onfail();
            }
          });
      } else v.pause();
    }
    me.set = function (play, here, delay) {
      clearTimeout(wait);
      hero.classList.toggle('filming', here);
      wish = play && here;
      if (here) wait = setTimeout(apply, delay || 0);
      else {
        v.pause();
        wait = setTimeout(function () {
          v.currentTime = 0;
          hero.style.setProperty('--done', 0);
        }, 1500);
      }
    };
    v.addEventListener('timeupdate', function () {
      if (v.duration) hero.style.setProperty('--done', v.currentTime / v.duration);
    });
    v.addEventListener('ended', function () {
      me.onend();
    });
    one('source:last-of-type', v).addEventListener('error', function () {
      me.failed = true;
      me.onfail();
    });
    sound.addEventListener('click', function () {
      v.muted = !v.muted;
      sound.classList.toggle('loud', !v.muted);
      sound.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
      if (one('span', sound)) one('span', sound).textContent = v.muted ? 'Sound on' : 'Sound off';
    });
    if (window.IntersectionObserver)
      new IntersectionObserver(
        function (e) {
          seen = e[e.length - 1].isIntersecting;
          apply();
        },
        { threshold: 0.12 },
      ).observe(v.parentNode);
    return me;
  }

  // Hero slider: zoom through one photo into the next
  var hero = one('.hero'),
    frame = one('.frame');
  if (hero) {
    var slides = all('.slide', hero),
      words = all('.word', hero),
      hold = one('.hold', hero),
      count = one('.ctl b', hero);
    var now = 0,
      timer = null,
      stopped = calm,
      TIME = 6500;
    var film = one('video.film', hero) && reel(one('video.film', hero));
    if (!calm)
      all('.big', hero).forEach(function (h) {
        split(h, 'w');
      });
    var go = function (i) {
      var old = now,
        back = i < now;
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
      if (calm) return;
      var ease = 'cubic-bezier(0.65, 0, 0.15, 1)';
      slides[old].animate(
        [
          { transform: 'none', opacity: 1, zIndex: back ? 1 : 3 },
          { transform: back ? 'scale(0.7)' : 'scale(2.1)', opacity: 0, zIndex: back ? 1 : 3 },
        ],
        { duration: 1050, easing: ease },
      );
      slides[now].animate(
        [
          { transform: back ? 'scale(1.9)' : 'scale(0.62)', opacity: back ? 0 : 1, borderRadius: '60px' },
          { transform: 'none', opacity: 1, borderRadius: '0' },
        ],
        { duration: 1150, easing: ease },
      );
    };
    var run = function () {
      clearInterval(timer);
      var here = film && now === 0;
      if (film) film.set(!stopped, here);
      if (!stopped && !(here && !film.failed))
        timer = setInterval(function () {
          if (!document.hidden) {
            go(now + 1);
            run();
          }
        }, TIME);
      hold.classList.toggle('off', stopped);
      hold.setAttribute('aria-label', stopped ? 'Play slides' : 'Pause slides');
      spin();
    };
    var spin = function () {
      hold.classList.remove('go');
      if (!stopped) {
        void hold.offsetWidth;
        hold.classList.add('go');
      }
    };
    one('.prev', hero).addEventListener('click', function () {
      go(now - 1);
      run();
    });
    one('.next', hero).addEventListener('click', function () {
      go(now + 1);
      run();
    });
    hold.addEventListener('click', function () {
      stopped = !stopped;
      run();
    });
    if (film) {
      film.onend = function () {
        go(now + 1);
        run();
      };
      film.onfail = run;
    }
    var startX = null;
    frame.addEventListener('pointerdown', function (e) {
      if (!e.target.closest('button')) startX = e.clientX;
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
    run();
  }

  // Questions open and close smoothly
  all('details').forEach(function (d) {
    one('summary', d).addEventListener('click', function (e) {
      if (calm || !d.animate) return;
      e.preventDefault();
      var from = d.offsetHeight,
        closing = d.open && !d.dataset.closing;
      if (closing) d.dataset.closing = 1;
      else {
        delete d.dataset.closing;
        d.open = true;
      }
      var to = closing ? one('summary', d).offsetHeight + 1 : d.scrollHeight;
      if (!closing) {
        d.style.height = 'auto';
        to = d.offsetHeight;
        d.style.height = '';
      }
      d.animate([{ height: from + 'px' }, { height: to + 'px' }], {
        duration: 340,
        easing: 'ease-in-out',
      }).onfinish = function () {
        if (d.dataset.closing) {
          d.open = false;
          delete d.dataset.closing;
        }
      };
    });
  });

  if (calm) return;
  /* ---------- Everything below only runs with animations on ---------- */
  requestAnimationFrame(function () {
    root.classList.add('ready');
  });

  // Things that appear when they scroll into view
  var eye = new IntersectionObserver(
    function (list) {
      list.forEach(function (e) {
        if (!e.isIntersecting) return;
        eye.unobserve(e.target);
        e.target.classList.add('seen');
        if (e.target.dataset.count) tick(e.target);
      });
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  function reveal(sel, kind) {
    all(sel).forEach(function (el) {
      if (el.dataset.r || el.closest('.stage')) return;
      var peers = Array.prototype.filter.call(el.parentNode.children, function (c) {
        return c.tagName === el.tagName;
      });
      el.dataset.r = kind;
      el.style.setProperty('--d', Math.min(peers.indexOf(el), 5) * 90 + 'ms');
      eye.observe(el);
    });
  }
  all('main h1, main h2').forEach(function (h) {
    if (h.closest('.word, .legal, .prose')) return;
    split(h, 'w');
    h.classList.add('rise');
    eye.observe(h);
  });
  reveal(
    '.split > div > img, .g3 img, .fc > img, .msgr > img, .ach img, .duo img, .people img, .posts img, .vgal .vt, .cover',
    'open',
  );
  reveal(
    '.pgal .shot, .nums > div, .side .note-item, .tk li, .rows > div, .ex > div, .stp > li, .ct > div, .faq details, .three > *, .lead-in p, .more',
    'up',
  );
  reveal(
    '.split p, .split h3, .fc p, .msgr p, .g3 p, .in, .nw > p, .title-text nav, .people h3, .people p, .posts article > div, .message p, .cf > *, .adg aside, .say + p, .how .acts',
    'fade',
  );

  // Numbers count up
  function tick(el) {
    var end = +el.dataset.count,
      t0 = performance.now();
    (function f(t) {
      var p = Math.min(1, (t - t0) / 1500);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  all('[data-count]').forEach(function (e) {
    e.textContent = '0';
    eye.observe(e);
  });

  // Things that follow the scroll
  var jobs = [],
    H = innerHeight,
    W = innerWidth;
  function clamp(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }
  function rect(e) {
    return e.getBoundingClientRect();
  }
  function job(el, fn) {
    if (el)
      jobs.push(function () {
        fn(rect(el), el);
      });
  }

  var stick = one('.stick');
  job(stick, function () {
    var top = Math.max(0, stick.offsetTop + hero.offsetTop - scrollY);
    frame.style.setProperty('--p', clamp(1 - top / (H * 0.55)));
    frame.style.setProperty('--v', Math.max(150, H - top) + 'px');
  });
  job(hero, function (r) {
    hero.style.setProperty('--y', -Math.min(0, r.top) + 'px');
  });
  var say = one('.say');
  if (say) {
    split(say, 'lit');
    var lit = all('.lit', say);
    job(say, function (r) {
      var p = clamp((H * 0.82 - r.top) / (r.height + H * 0.3)) * lit.length;
      lit.forEach(function (w, i) {
        w.classList.toggle('on', i < p);
      });
    });
  }
  var rail = one('.rail'),
    track = one('.track');
  function sizeRail() {
    if (rail) rail.style.height = W > 900 ? H + Math.max(0, track.scrollWidth - W) + 'px' : '';
  }
  job(rail, function (r) {
    if (W <= 900) {
      track.style.transform = '';
      return;
    }
    var far = track.scrollWidth - W,
      p = clamp(-r.top / (r.height - H || 1));
    track.style.transform = 'translate3d(' + -far * p + 'px,0,0)';
    all('.win img', rail).forEach(function (m) {
      var b = rect(m.parentNode);
      m.style.transform = 'translateX(' + ((b.left + b.width / 2 - W / 2) / W) * -9 + '%) scale(1.2)';
    });
  });
  var piles = all('.pile');
  piles.forEach(function (c, i) {
    var next = piles[i + 1];
    if (next)
      job(next, function (r) {
        var p = clamp((H - r.top) / (H * 0.8));
        c.firstElementChild.style.transform = 'scale(' + (1 - p * 0.07) + ')';
        c.firstElementChild.style.filter = 'brightness(' + (1 - p * 0.22) + ')';
      });
  });
  job(one('.grow'), function (r, e) {
    e.style.setProperty('--p', clamp((H - r.top) / (H * 0.8)));
  });
  job(one('.tall'), function (r, e) {
    e.style.setProperty('--p', clamp((H - r.top) / (H * 0.75)));
  });
  var path = one('.path');
  job(path, function (r) {
    var p = clamp((H * 0.8 - r.top) / (H * 0.45 + (W > 900 ? 0 : r.height * 0.6))),
      li = all('li', path);
    path.style.setProperty('--p', p);
    li.forEach(function (l, i) {
      l.classList.toggle('on', p >= i / li.length + 0.02);
    });
  });
  job(one('.finale'), function (r, e) {
    e.style.setProperty('--p', clamp((-r.top / (r.height - H)) * 1.25));
    e.style.setProperty('--q', clamp((H - r.top) / H));
  });
  job(one('.pic'), function (r, e) {
    e.style.setProperty('--p', clamp((H - r.top) / (H + r.height)));
  });

  // The menu bar steps aside while scrolling down and returns while scrolling up
  var bar = one('.head'),
    was = scrollY,
    asked = false;
  function frameUpdate() {
    asked = false;
    jobs.forEach(function (j) {
      j();
    });
    var y = scrollY;
    if (Math.abs(y - was) > 6) {
      bar.classList.toggle('away', y > was && y > 240 && !menu.classList.contains('open'));
      was = y;
    }
  }
  function ask() {
    if (!asked) {
      asked = true;
      requestAnimationFrame(frameUpdate);
    }
  }
  function measure() {
    H = innerHeight;
    W = innerWidth;
    sizeRail();
    ask();
  }
  bar.addEventListener('focusin', function () {
    bar.classList.remove('away');
  });
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  measure();
})();
