/* Pantalla de carga con el logotipo animado. Activa por defecto para todos; se desactiva con la marca grnt_splash=0
   (Perfil → Apariencia → «Simple», o abriendo con ?splash=0; ?splash=1 la reactiva). Nunca dentro de Camino (?embed=1). */
(function () {
  var d = document.documentElement, q = location.search, ls;
  try { ls = window.localStorage; } catch (e) { return; }
  try {
    if (/[?&]splash=1(&|$)/.test(q)) ls.setItem('grnt_splash', '1');
    if (/[?&]splash=0(&|$)/.test(q)) ls.setItem('grnt_splash', '0');
    if (ls.getItem('grnt_splash') === '0' || /[?&]embed=1(&|$)/.test(q)) return;
    var t = ls.getItem('grnt_theme');
    var dark = t === 'dark' || (t !== 'light' && window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches);
    d.className += ' spl' + (dark ? ' spl-d' : '');
  } catch (e) { return; }
  /* Tiempos: la coreografía dura 2,6 s (onda de curvas, logotipo, textos y perfil). Se cierra cuando pasaron al menos 2,6 s Y la app ya tiene respuesta de sus datos
     (grntSplashReady, que llama app.js); como tope máximo se cierra a los 3,6 s aunque la red esté lenta. */
  var MIN = 2600, MAX = 3600, t0 = Date.now(), done = false, listo = false;
  function quitar() {
    if (done) return; done = true;
    var s = document.getElementById('spl');
    if (s) s.className += ' out';
    setTimeout(function () {
      if (s && s.parentNode) s.parentNode.removeChild(s);
      d.className = d.className.replace(/\s*\bspl(-d)?\b/g, '');
    }, 400);
  }
  window.grntSplashReady = function () {
    if (listo) return; listo = true;
    setTimeout(quitar, Math.max(0, MIN - (Date.now() - t0)));
  };
  setTimeout(quitar, MAX); /* tope: nunca queda tapando la app */
})();
