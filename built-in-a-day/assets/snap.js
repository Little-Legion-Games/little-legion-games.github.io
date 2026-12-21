// Seitenweises Scrollen: jeder Abschnitt (.snap) füllt den Bildschirm, der nächste schiebt sich darüber,
// der vorige wird dunkler und kleiner. Navigation mit römischen Ziffern rechts.
(function () {
  var secs = [].slice.call(document.querySelectorAll('.snap'));
  if (!secs.length) return;
  // Fuß der Seite in den letzten Abschnitt holen, damit er dort erreichbar ist
  var lastSec = secs[secs.length - 1], foot = document.querySelector('body > footer');
  if (foot && !lastSec.contains(foot)) lastSec.appendChild(foot);
  lastSec.classList.add('last');
  var root = document.documentElement, R = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  root.classList.add('snapping');
  var nav = document.createElement('nav'); nav.className = 'dots'; nav.setAttribute('aria-label', root.lang === 'de' ? 'Abschnitte' : 'Sections');
  var dots = secs.map(function (s, i) {
    if (!s.id) s.id = 's' + (i + 1);
    var a = document.createElement('a'); a.href = '#' + s.id; a.textContent = R[i];
    if (s.dataset.label) a.setAttribute('aria-label', s.dataset.label);
    a.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: tops[i], behavior: 'smooth' }); });
    nav.appendChild(a); return a;
  });
  document.body.appendChild(nav);
  var tops = [], act = -1, ticking = false;
  // Rastpunkte als eigene, unbewegte Elemente: die Abschnitte selbst werden beim Scrollen verschoben
  var pts = secs.slice().reverse().map(function () { var m = document.createElement('div'); m.className = 'snap-pt'; m.setAttribute('aria-hidden', 'true'); document.body.insertBefore(m, document.body.firstChild); return m; }).reverse();
  function measure() {
    tops = secs.map(function (s) { return s.offsetTop; });
    // Rastpunkte in CSS-Einheiten (dvh), damit sie beim Ein-/Ausblenden der Browserleisten sofort mitwandern
    pts.forEach(function (m, i) {
      var last = i === secs.length - 1;
      m.style.top = 'calc(' + i + ' * var(--vh, 1vh) * 100)';
      m.style.height = last ? secs[i].offsetHeight + 'px' : 'calc(var(--vh, 1vh) * 100)';
    });
  }
  function update() {
    ticking = false;
    tops = secs.map(function (s) { return s.offsetTop; });
    var y = window.scrollY, vh = window.innerHeight, cur = 0;
    secs.forEach(function (s, i) {
      var h = s.offsetHeight, p = Math.max(0, Math.min(1, (y - tops[i]) / h));
      if (i === secs.length - 1) p = 0;
      s.style.setProperty('--p', p.toFixed(3));
      if (y + vh * 0.5 >= tops[i]) cur = i;
    });
    if (cur !== act) {
      act = cur;
      secs.forEach(function (s, i) {
        s.classList.toggle('act', i === cur);
        // Inhalt beim Betreten jedes Mal neu einblenden
        if (i !== cur && i !== cur - 1) s.querySelectorAll('.reveal').forEach(function (el) { el.classList.remove('in'); });
        if (i === cur) s.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
      });
      dots.forEach(function (d, i) { d.classList.toggle('on', i === cur); });
    }
  }
  // Mausrad: ein Schritt = ein Abschnitt (Trackpads senden viele kleine Ereignisse, daher kurz sperren)
  var lock = 0;
  function go(i) { i = Math.max(0, Math.min(secs.length - 1, i)); lock = Date.now() + 900; window.scrollTo({ top: tops[i], behavior: 'smooth' }); }
  window.addEventListener('wheel', function (e) {
    if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
    var y = window.scrollY, last = secs.length - 1, down = e.deltaY > 0;
    // im letzten Abschnitt (mit Fuß) normal scrollen
    if (y >= tops[last] - 2 && (down || y > tops[last] + 2)) return;
    e.preventDefault();
    if (Date.now() < lock || Math.abs(e.deltaY) < 4) return;
    var i = 0; tops.forEach(function (t, k) { if (y >= t - 2) i = k; });
    go(down ? i + 1 : (y > tops[i] + 2 ? i : i - 1));
  }, { passive: false });
  measure(); update();
  // Touch (Handy): Wischen selbst steuern statt CSS-Snap. Die Seite folgt dem Finger, beim Loslassen gleitet sie
  // zum nächsten Abschnitt. Da der Browser dabei nicht selbst scrollt, bleiben seine Leisten stehen (keine Höhensprünge).
  var touchMode = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var anim = 0, gliding = false;
  function to(y) { window.scrollTo({ top: y, behavior: 'instant' }); }
  function glide(target) {
    cancelAnimationFrame(anim);
    var from = window.scrollY, d = target - from, t0 = performance.now(), dur = Math.min(520, 260 + Math.abs(d) * 0.35);
    if (Math.abs(d) < 1) return;
    gliding = true;
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      to(from + d * e);
      if (k < 1) anim = requestAnimationFrame(step); else gliding = false;
    })(t0);
  }
  if (touchMode) {
    root.classList.add('touchpaging');
    var sy = 0, sx = 0, y0 = 0, t0 = 0, mode = '', lastY = 0, lastT = 0, vel = 0;
    window.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { mode = 'native'; return; }
      cancelAnimationFrame(anim); gliding = false;
      sy = lastY = e.touches[0].clientY; sx = e.touches[0].clientX; y0 = window.scrollY; t0 = lastT = Date.now(); vel = 0; mode = '';
    }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (mode === 'native' || e.touches.length !== 1) return;
      var cy = e.touches[0].clientY, dy = cy - sy, dx = e.touches[0].clientX - sx;
      if (!mode) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; // Tippen mit leichtem Zittern bleibt ein Tippen
        if (Math.abs(dx) > Math.abs(dy)) { mode = 'native'; return; } // z. B. Epochen-Leiste seitlich wischen
        var last = secs.length - 1;
        // im letzten Abschnitt (mit Fuß) normal scrollen, außer ganz oben nach unten ziehen
        mode = (y0 >= tops[last] - 2 && (dy < 0 || y0 > tops[last] + 2)) ? 'native' : 'page';
        if (mode === 'native') return;
      }
      e.preventDefault();
      var now = Date.now(); if (now > lastT) vel = 0.7 * vel + 0.3 * ((cy - lastY) / (now - lastT)); lastY = cy; lastT = now;
      to(Math.max(0, Math.min(tops[secs.length - 1], y0 - dy)));
    }, { passive: false });
    // Nach normalem Scrollen im letzten Abschnitt (mit Schwung) nie zwischen zwei Abschnitten stehen bleiben
    var touching = false, idle = 0;
    window.addEventListener('touchstart', function () { touching = true; clearTimeout(idle); }, { passive: true });
    window.addEventListener('scroll', function () {
      clearTimeout(idle);
      idle = setTimeout(function () {
        if (touching || gliding) return;
        var y = window.scrollY, last = secs.length - 1;
        if (y >= tops[last] - 2) return;
        var best = 0; tops.forEach(function (t, k) { if (Math.abs(t - y) < Math.abs(tops[best] - y)) best = k; });
        if (Math.abs(tops[best] - y) > 2) glide(tops[best]);
      }, 140);
    }, { passive: true });
    function end() {
      touching = false;
      if (mode !== 'page') { mode = ''; return; }
      mode = '';
      var dy = lastY - sy, i = 0;
      tops.forEach(function (t, k) { if (y0 >= t - 2) i = k; });
      var h = window.innerHeight, target = i;
      if (dy < -h * 0.12 || vel < -0.35) target = i + 1;
      else if (dy > h * 0.12 || vel > 0.35) target = y0 > tops[i] + 2 ? i : i - 1;
      target = Math.max(0, Math.min(secs.length - 1, target));
      glide(tops[target]);
    }
    window.addEventListener('touchend', end, { passive: true });
    window.addEventListener('touchcancel', end, { passive: true });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', function () { measure(); update(); });
})();
