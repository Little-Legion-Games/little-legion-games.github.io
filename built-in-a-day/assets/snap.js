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
    var t = 0;
    tops = secs.map(function (s) { var r = t; t += s.offsetHeight; return r; });
    pts.forEach(function (m, i) { m.style.top = tops[i] + 'px'; m.style.height = secs[i].offsetHeight + 'px'; });
  }
  function update() {
    ticking = false;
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
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', function () { measure(); update(); });
})();
