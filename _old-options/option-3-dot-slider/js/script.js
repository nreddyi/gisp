/* Geetanjali Olympiad School: option 3 */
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

  // Class picker: the ball rolls to the chosen class
  var classes = all('[data-class]'),
    stages = all('.stage'),
    roll = one('.roll');
  function rollTo(b) {
    if (roll) {
      roll.style.left =
        b.offsetLeft + (innerWidth < 761 && b.dataset.class === '0' ? 34 : b.offsetWidth / 2) + 'px';
      roll.style.top = b.offsetTop + b.offsetHeight + 'px';
    }
  }
  classes.forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.dataset.class,
        name = n === '0' ? 'Pre-primary' : 'Class ' + n;
      chosen = +n;
      classes.forEach(function (c) {
        c.setAttribute('aria-pressed', c === b);
      });
      rollTo(b);
      stages.forEach(function (s) {
        var on = s.dataset.for.split(' ').indexOf(n) > -1;
        s.classList.toggle('on', on);
        if (on) {
          one('.who', s).textContent = name;
          one('.btn b', s).textContent = name;
        }
      });
    });
  });
  function settle() {
    var c = one('[data-class][aria-pressed="true"]');
    if (c) rollTo(c);
  }
  settle();
  window.addEventListener('resize', settle);
  if (document.fonts) document.fonts.ready.then(settle);

  // Campus photo strip
  var strip = one('.strip');
  all('[data-move]').forEach(function (b) {
    b.addEventListener('click', function () {
      strip.scrollBy({ left: b.dataset.move * strip.clientWidth * 0.7, behavior: 'smooth' });
    });
  });

  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The path: a thin line drawn down the page as you scroll, led by the orange ball.
  // Each section lists its points in data-path as "x,y" in percent of that section.
  var main = one('#main'),
    dot = one('.dot');
  if (dot && document.createElementNS) {
    var NS = 'http://www.w3.org/2000/svg',
      svg = document.createElementNS(NS, 'svg'),
      line = document.createElementNS(NS, 'path'),
      lead = document.createElementNS(NS, 'circle');
    svg.setAttribute('class', 'trail');
    svg.setAttribute('aria-hidden', 'true');
    lead.setAttribute('r', 9);
    svg.appendChild(line);
    svg.appendChild(lead);
    main.appendChild(svg);
    var table = [],
      total = 0,
      shown = 0,
      wanted = 0,
      moving = false;
    var spot = function (el) {
      var m = main.getBoundingClientRect(),
        r = el.getBoundingClientRect();
      return [r.left - m.left + r.width / 2, r.top - m.top + r.height / 2];
    };
    var draw = function () {
      var w = main.clientWidth,
        h = main.scrollHeight,
        p = [spot(dot)];
      all('[data-path]', main).forEach(function (s) {
        s.dataset.path.split(' ').forEach(function (q) {
          q = q.split(',');
          p.push([(w * q[0]) / 100, s.offsetTop + (s.offsetHeight * q[1]) / 100]);
        });
      });
      p.push(spot(one('.ball', main)));
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.style.height = h + 'px';
      var d = 'M' + p[0];
      for (var i = 1; i < p.length; i++) {
        var a = p[i - 1],
          b = p[i],
          y = (a[1] + b[1]) / 2;
        d += 'C' + a[0] + ' ' + y + ' ' + b[0] + ' ' + y + ' ' + b;
      }
      line.setAttribute('d', d);
      total = line.getTotalLength();
      table = [];
      for (var k = 0; k <= 400; k++) table.push(line.getPointAtLength((total * k) / 400).y);
      line.style.strokeDasharray = total;
      aim();
      if (calm) {
        shown = wanted = total;
      }
      paint();
    };
    var aim = function () {
      var y = window.scrollY - main.offsetTop + innerHeight * 0.62,
        k = 0;
      if (innerHeight + window.scrollY > document.documentElement.scrollHeight - 40) y = 1e9;
      while (k < 400 && table[k + 1] <= y) k++;
      var part = k < 400 ? Math.max(0, Math.min(1, (y - table[k]) / (table[k + 1] - table[k] || 1))) : 0;
      if (!calm) wanted = (total * (k + part)) / 400;
    };
    var paint = function () {
      line.style.strokeDashoffset = total - shown;
      var q = line.getPointAtLength(shown);
      lead.setAttribute('cx', q.x);
      lead.setAttribute('cy', q.y);
    };
    var step = function () {
      shown += (wanted - shown) * 0.14;
      if (Math.abs(wanted - shown) < 0.5) {
        shown = wanted;
        moving = false;
      }
      paint();
      if (moving) requestAnimationFrame(step);
    };
    window.addEventListener(
      'scroll',
      function () {
        aim();
        if (!moving) {
          moving = true;
          requestAnimationFrame(step);
        }
      },
      { passive: true },
    );
    draw();
    window.addEventListener('load', draw);
    if (window.ResizeObserver) {
      var last = 0;
      new ResizeObserver(function () {
        var n = main.scrollHeight + main.clientWidth * 7;
        if (n !== last) {
          last = n;
          draw();
        }
      }).observe(main);
    }
  }

  // Hero slider: each photo opens out of the orange dot
  var hero = one('.hero');
  if (!hero) return;
  var slides = all('.slide', hero),
    words = all('.word', hero),
    hold = one('.hold', hero),
    count = one('.count b', hero),
    ring = one('.ring', hero),
    box = one('.stage-photo', hero);
  var now = 0,
    timer = null,
    stopped = calm,
    TIME = 6500;
  function go(i) {
    var old = now;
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
    if (calm || !box.animate) return;
    var b = box.getBoundingClientRect(),
      d = dot.getBoundingClientRect(),
      x = d.left + d.width / 2 - b.left,
      y = d.top + d.height / 2 - b.top;
    var far = Math.hypot(Math.max(x, b.width - x), Math.max(y, b.height - y)) + 10,
      at = 'px at ' + x + 'px ' + y + 'px)';
    slides[now].animate([{ clipPath: 'circle(0' + at }, { clipPath: 'circle(' + far + at }], {
      duration: 1150,
      easing: 'cubic-bezier(0.65, 0, 0.2, 1)',
    });
    words[now].animate(
      [
        { opacity: 0, transform: 'translateY(16px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 600, delay: 150, fill: 'backwards', easing: 'ease-out' },
    );
  }
  function run() {
    clearInterval(timer);
    if (!stopped)
      timer = setInterval(function () {
        if (!document.hidden) {
          go(now + 1);
          spin();
        }
      }, TIME);
    hold.textContent = stopped ? 'Play' : 'Pause';
    hold.setAttribute('aria-label', stopped ? 'Play slides' : 'Pause slides');
    spin();
  }
  function spin() {
    ring.classList.remove('go');
    if (!stopped) {
      void ring.getBoundingClientRect();
      ring.classList.add('go');
    }
  }
  dot.addEventListener('click', function () {
    go(now + 1);
    run();
  });
  hold.addEventListener('click', function () {
    stopped = !stopped;
    run();
  });
  var startX = null;
  box.addEventListener('pointerdown', function (e) {
    startX = e.clientX;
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
})();
