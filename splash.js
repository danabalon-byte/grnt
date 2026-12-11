/* Pantalla de carga con curvas de nivel. Solo se muestra si el navegador tiene la marca grnt_splash=1
   (se activa abriendo la app con ?splash=1 y se quita con ?splash=0). Nunca dentro de Camino (?embed=1). */
(function () {
  var d = document.documentElement, q = location.search, ls;
  try { ls = window.localStorage; } catch (e) { return; }
  try {
    if (/[?&]splash=1(&|$)/.test(q)) ls.setItem('grnt_splash', '1');
    if (/[?&]splash=0(&|$)/.test(q)) ls.removeItem('grnt_splash');
    if (ls.getItem('grnt_splash') !== '1' || /[?&]embed=1(&|$)/.test(q)) return;
    var t = ls.getItem('grnt_theme');
    var dark = t === 'dark' || (t !== 'light' && window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches);
    d.className += ' spl' + (dark ? ' spl-d' : '');
  } catch (e) { return; }
  var t0 = Date.now(), done = false;
  function quitar() {
    if (done) return; done = true;
    var s = document.getElementById('spl');
    if (s) s.className += ' out';
    setTimeout(function () {
      if (s && s.parentNode) s.parentNode.removeChild(s);
      d.className = d.className.replace(/\s*\bspl(-d)?\b/g, '');
    }, 400);
  }
  function listo() { setTimeout(quitar, Math.max(0, 2300 - (Date.now() - t0))); }
  if (document.readyState === 'complete') listo(); else window.addEventListener('load', listo);
  setTimeout(quitar, 8000); /* seguro: nunca queda tapando la app */
})();
