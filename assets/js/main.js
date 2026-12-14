/* Shards Of Light — site behaviour: theme, snow, reveal, scroll runner, TOC, mail form */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // theme (remembered when storage is available)
  try { var saved = localStorage.getItem('sol-theme'); if (saved) root.setAttribute('data-theme', saved); } catch (e) {}
  var btn = document.querySelector('.theme-btn');
  function syncBtn() { if (btn) btn.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙'; }
  syncBtn();
  if (btn) btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('sol-theme', next); } catch (e) {}
    syncBtn();
  });

  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var all = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  var make = function (tag, cls, parent) { var el = document.createElement(tag); if (cls) el.className = cls; if (parent) parent.appendChild(el); return el; };
  var wind = 0;

  // snowfall in three depths; the pointer makes a little wind
  var canvas = document.getElementById('snow');
  if (canvas && !reduce) {
    var ctx = canvas.getContext('2d'), flakes = [], W, H, gust = 0;
    var resize = function () { W = canvas.width = innerWidth; H = canvas.height = innerHeight; };
    resize(); addEventListener('resize', resize);
    var count = innerWidth < 700 ? 55 : 120;
    for (var i = 0; i < count; i++) {
      var z = Math.random();
      flakes.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, z: z, r: 1 + z * z * 4, d: Math.random() * 6.283 });
    }
    (function tick() {
      ctx.clearRect(0, 0, W, H); gust += (wind - gust) * .02;
      flakes.forEach(function (f) {
        f.y += .35 + f.z * 1.3; f.d += .012; f.x += Math.sin(f.d) * .45 + gust * (.3 + f.z);
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        if (f.x > W + 6) f.x = -6; else if (f.x < -6) f.x = W + 6;
        ctx.fillStyle = 'rgba(255,255,255,' + (.45 + f.z * .5) + ')';
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }

  // hero backdrop, headline and logo
  var hero = document.querySelector('.hero');
  if (hero) {
    var back = make('div', 'backdrop'); back.setAttribute('aria-hidden', 'true'); hero.insertBefore(back, hero.firstChild);
    make('div', 'aurora', back);
    for (var n = 0; n < 24; n++) {
      var star = make('span', 'star', back);
      star.style.cssText = 'left:' + Math.random() * 100 + '%;top:' + Math.random() * 45 + '%;animation-delay:' + (-Math.random() * 3) + 's';
    }
    back.insertAdjacentHTML('beforeend',
      '<svg class="peaks far" viewBox="0 0 1200 320" preserveAspectRatio="none"><path d="M0 320V210L140 90l90 80 130-150 150 170 90-70 140 120 130-160 150 140 80-60 100 90v60z"/></svg>' +
      '<svg class="peaks near" viewBox="0 0 1200 220" preserveAspectRatio="none"><path d="M0 220V140l120-70 160 90 140-110 170 120 150-80 160 90 140-100 160 90v50z"/></svg>');
    var title = hero.querySelector('h1');
    if (title && !reduce) {
      var index = 0;
      Array.prototype.slice.call(title.childNodes).forEach(function (node) {
        if (node.nodeType !== 3) return;
        var words = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { words.appendChild(document.createTextNode(' ')); return; }
          var w = make('span', 'w', words); w.textContent = part; w.style.setProperty('--i', index++);
        });
        title.replaceChild(words, node);
      });
    }
    var logo = hero.querySelector('.logo');
    if (logo) {
      var halo = make('div', 'halo'); logo.parentNode.insertBefore(halo, logo); halo.appendChild(logo);
      var orbit = make('div', 'orbit', halo); orbit.setAttribute('aria-hidden', 'true');
      for (var k = 0; k < 6; k++) {
        var shard = make('i', '', orbit), angle = k / 6 * 6.283;
        shard.style.cssText = 'left:' + (50 + Math.cos(angle) * 50) + '%;top:' + (50 + Math.sin(angle) * 50) + '%;animation-delay:' + (-k * .33) + 's';
      }
    }
  }

  // pointer: wind and parallax
  if (fine && !reduce) addEventListener('pointermove', function (e) {
    var x = e.clientX / innerWidth - .5;
    wind = x * 1.6;
    if (hero) hero.style.setProperty('--px', x.toFixed(3));
  }, { passive: true });

  // cards tilt towards the pointer
  if (fine && !reduce) all('.card.tilt, .card.character').forEach(function (card) {
    card.classList.add('tiltable');
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', ((x - .5) * 12) + 'deg'); card.style.setProperty('--rx', ((.5 - y) * 12) + 'deg');
      card.style.setProperty('--mx', (x * 100) + '%'); card.style.setProperty('--my', (y * 100) + '%');
    });
    card.addEventListener('pointerleave', function () { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });

  // crystal burst
  var colours = ['#62c8ff', '#ffc531', '#ef5350', '#7b6cff', '#4cc66a'];
  function burst(x, y, amount) {
    if (reduce || !Element.prototype.animate) return;
    for (var i = 0; i < amount; i++) {
      var s = make('i', 'spark', document.body), a = Math.random() * 6.283, d = 40 + Math.random() * 70;
      s.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:' + colours[i % colours.length];
      s.animate([{ transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 },
        { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d + 40) + 'px) scale(.2) rotate(' + (Math.random() * 540 - 270) + 'deg)', opacity: 0 }],
        { duration: 650 + Math.random() * 300, easing: 'cubic-bezier(.15,.8,.4,1)' }).onfinish = s.remove.bind(s);
    }
  }
  function hop(el) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); }
  addEventListener('animationend', function (e) { if (e.animationName === 'hop') e.target.classList.remove('hop'); });
  addEventListener('click', function (e) {
    var t = e.target.closest('.btn, .theme-btn, .logo, .character .stage');
    if (!t || !e.clientX) return;
    burst(e.clientX, e.clientY, 14);
    var toy = t.classList.contains('stage') && t.querySelector('.sprite, img');
    if (toy) hop(toy);
  });

  // the little scene: tap coins to collect them, tap anyone to make them hop, the hero jumps over enemies
  all('.scene').forEach(function (scene) {
    var coins = all('.coin-float', scene), got = 0, tally = coins.length ? make('span', 'tally', scene) : null;
    coins.forEach(function (coin) {
      coin.addEventListener('pointerdown', function (e) {
        coin.classList.add('got'); got++; burst(e.clientX, e.clientY, 9);
        tally.textContent = got + ' / ' + coins.length; tally.classList.add('on');
        if (got === coins.length) {
          tally.textContent = 'All coins! ★';
          var r = scene.getBoundingClientRect();
          for (var i = 1; i < 6; i++) burst(r.left + r.width * i / 6, r.top + r.height / 2, 14);
          setTimeout(function () { got = 0; tally.classList.remove('on'); coins.forEach(function (c) { c.classList.remove('got'); }); }, 2600);
        }
      });
    });
    all('.actor', scene).forEach(function (actor) {
      actor.addEventListener('pointerdown', function () { hop(actor.firstElementChild); });
    });
    var runner = scene.querySelector('.hero-run'), foes = all('.actor:not(.hero-run)', scene), visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      visible = es[es.length - 1].isIntersecting; scene.classList.toggle('paused', !visible);
    }).observe(scene);
    if (runner && !reduce) setInterval(function () {
      if (!visible || document.hidden) return;
      var h = runner.getBoundingClientRect();
      var near = foes.some(function (f) { var r = f.getBoundingClientRect(); return r.left - h.right < 46 && r.right > h.left; });
      runner.classList.toggle('jumping', near);
    }, 80);
  });

  // shine wrapper for level pictures
  all('img.shot').forEach(function (img) {
    var wrap = make('span', 'shot-wrap reveal'); img.parentNode.insertBefore(wrap, img); wrap.appendChild(img); img.classList.remove('reveal');
  });

  // reveal on scroll, one after another inside a row
  var items = document.querySelectorAll('.reveal');
  all('.grid').forEach(function (grid) {
    all('.reveal', grid).forEach(function (el, i) { el.style.setProperty('--d', (i % 4) * .11 + 's'); });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target; el.classList.add('in'); io.unobserve(el);
        setTimeout(function () { el.style.removeProperty('--d'); }, 1200);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });

  // scroll progress bar with the little hero running along it
  var bar = document.getElementById('progress'), runner = document.getElementById('runner');
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? scrollY / max : 0;
    if (hero) hero.style.setProperty('--sy', Math.min(scrollY, 900));
    if (bar) bar.style.width = (p * 100) + '%';
    if (runner) runner.style.left = 'calc(' + (p * 100) + '% - ' + (p * 40) + 'px)';
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // table of contents highlight
  var links = document.querySelectorAll('.toc a');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { links.forEach(function (a) { a.classList.remove('active'); }); var a = map[e.target.id]; if (a) a.classList.add('active'); }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.doc-section').forEach(function (s) { so.observe(s); });
  }

  // support form -> opens the player's mail app with the details filled in (no server needed)
  var form = document.getElementById('support-form');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = new FormData(form);
    var subject = '[Shards Of Light] ' + f.get('topic');
    var body = 'Hi VirtueNetz team,\n\n' + f.get('message') + '\n\n--\nName: ' + (f.get('name') || '-') +
      '\nDevice: ' + (f.get('device') || '-') + '\nAndroid version: ' + (f.get('android') || '-') +
      '\nGame version: ' + (f.get('version') || '-');
    location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    var ok = document.getElementById('form-ok'); if (ok) ok.hidden = false;
  });

  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
