/* GRNT · Recorrido interactivo, novedades por versión y aviso de actualización.
   Todo se guarda solo en este dispositivo (localStorage). No escribe nada en la base de datos. */
(function () {
  "use strict";
  var APP_VER = 6;
  var NEWS = [
    { v: 6, f: "11 dic 2026", t: [
      "**Perfil en tres pestañas**: **Mi perfil** (tu cuenta, tu temporada y tus objetivos), **Secciones** (tus 3 secciones de Tarjetas) y **Ajustes** (paleta, modo, tarjetas, disciplinas y ayuda).",
      "**Botoneras nuevas**: sin cajas, solo una línea recta entre opciones; la opción activa va en rosado con una barra abajo."
    ] },
    { v: 5, f: "11 dic 2026", t: [
      "**Mis secciones, rediseñado**: filas desplegables, vista previa con el número de carreras y las condiciones activas como píldoras que se quitan con ✕. Objetivo, organizador y formato están en «Más criterios»."
    ] },
    { v: 4, f: "10 dic 2026", t: [
      "**Mis secciones**: en Tarjetas ahora ves hasta 3 secciones tuyas. Tú les pones nombre y eliges disciplina, distancia, mes, objetivo, organizador y formato en **Perfil > Secciones**.",
      "Un **buscador** dentro de **Filtro** para encontrar carreras por nombre, lugar, organizador o distancia."
    ] },
    { v: 3, f: "10 dic 2026", t: [
      "**Recorrido interactivo** para aprender GRNT paso a paso. Está en el botón **?** de arriba y en Perfil > Ayuda.",
      "**Aviso de versión nueva**: cuando GRNT se actualice verás una barra abajo con el botón **Actualizar**.",
      "En «Quiénes van» hay un botón **Invitar** junto a cada integrante (**dupla** si la carrera es de duplas).",
      "**Agregar al calendario**: en Android abre directo tu calendario con la carrera ya cargada (solo pulsas Guardar); también hay un botón para **Google Calendar**. Sin descargar nada.",
      "El menú de abajo se esconde al bajar y vuelve al subir.",
      "Si falla «Entrar con Google», la app muestra un código de error para poder arreglarlo."
    ] },
    { v: 2, f: "10 dic 2026", t: [
      "**Menú inferior**: Tarjetas, Calendario, Equipo, En común y Perfil.",
      "**Estrellas de 1 a 5** para priorizar cada carrera (5 = máxima prioridad).",
      "**Perfil**: paleta, modo, tarjetas y disciplinas que quieres ver. «Mostrar mi Super Randonneur» es opcional.",
      "**Equipo**: toca a un compañero y ve sus carreras con su prioridad.",
      "**Notificaciones** 🔔: invitaciones a carreras y respuestas del equipo.",
      "**Filtro** desplegable con un buscador (nombre, lugar, organizador o km), Atajos, Distancia, Organizador, Disciplina y Formato."
    ] },
    { v: 1, f: "10 dic 2026", t: ["Primera versión instalable: calendario del equipo con asistencia en vivo, fichas de carrera y perfiles."] }
  ];

  var KT = "grnt_tour", KN = "grnt_news";
  function lg(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ls(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function $(i) { return document.getElementById(i); }
  function h(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) rich(n, txt); return n; }
  // Texto con **negrita**, sin innerHTML.
  function rich(n, txt) {
    n.textContent = "";
    String(txt).split("**").forEach(function (p, i) {
      if (!p) return;
      if (i % 2) { var b = document.createElement("b"); b.textContent = p; n.appendChild(b); } else n.appendChild(document.createTextNode(p));
    });
  }
  function clickId(id) { var b = $(id); if (b) b.click(); }

  /* ---------- Recorrido ---------- */
  var STEPS = [
    { c: 1, ic: "👋", t: "¡Bienvenido a GRNT!", p: "En 2 minutos aprendes a **marcar a qué carreras vas**, ponerles **prioridad con estrellas**, **invitar** a un compañero y ver **quién corre cuándo**. Puedes salir cuando quieras." },
    { tab: "t-cards", s: ".bnav", ic: "🧭", t: "Tu menú de abajo", p: "Cinco pestañas: **Tarjetas**, **Calendario**, **Equipo**, **En común** y **Perfil**. Se esconde al bajar y vuelve al subir." },
    { tab: "t-cards", s: ".rc", ic: "🃏", t: "Cada carrera es una tarjeta", p: "Toca una para abrir su **ficha**: fecha, quiénes van y notas del equipo. Las de **gravel y ruta** salen más grandes." },
    { prac: 1, ic: "🎯", t: "Pruébalo aquí", p: "Esto es una **práctica** (SIMULADO, no se guarda). Marca **Voy** y ponle **4 estrellas** o más." },
    { tab: "t-cards", s: "#filt", ic: "🔎", t: "El Filtro", p: "Dentro hay un **buscador** (nombre, lugar, organizador o km) y los filtros **Atajos, Distancia, Organizador, Disciplina y Formato**. Parte cerrado para ahorrar espacio.", act: ["Ábrelo", function () { var d = $("filt"); if (d) d.open = !d.open; }] },
    { tab: "t-cal", s: "#view", ic: "📅", t: "Calendario del equipo", p: "Cada día con carrera muestra las **iniciales** de quién va. Un **?** significa «tal vez». Toca una inicial para ver la carrera." },
    { tab: "t-team", s: "#mchips", ic: "👥", t: "Tu equipo", p: "Toca a un compañero y verás **sus carreras ordenadas por estrellas**. Así descubres dónde coinciden." },
    { tab: "t-cards", s: "#b-not", ic: "🔔", t: "Notificaciones e invitaciones", p: function () { var me = (window.ME && window.mname) ? window.mname(window.ME) : "tú", o = me === "Bruno" ? "Diego" : "Bruno"; return "En la ficha, el botón **Invitar** junto a un compañero le envía una invitación. Quien la recibe la ve aquí con **Aceptar / Rechazar**. Después cada uno lee lo suyo: el que invitó, «" + o + " aceptó tu invitación…»; el invitado, «Aceptaste la invitación de " + me + "…»; y el resto, «" + o + " aceptó la invitación de " + me + " a competir en dupla…»."; } },
    { tab: "t-prof", s: "#discsel", ic: "🎨", t: "Tu perfil", p: "Elige **disciplinas**, **paleta**, **modo claro/oscuro** y estilo de tarjetas. Se guardan en tu cuenta y te siguen a otro teléfono. «Mostrar mi Super Randonneur» viene apagado." },
    { c: 1, tab: "t-cards", ic: "📲", t: "Instálala y mantenla al día", p: "**Android (Chrome):** menú ⋮ › Instalar aplicación. **iPhone (Safari):** Compartir › Agregar a inicio. Cuando haya una versión nueva verás una barra abajo: toca **Actualizar**." },
    { c: 1, ic: "🚴", t: "¡Listo, a pedalear!", p: "Repite este recorrido cuando quieras desde el botón **?** de arriba o en **Perfil › Ayuda**." }
  ];
  var T = null; // estado del recorrido

  function endTour(done) {
    if (!T) return;
    ls(KT, "1"); ls(KN, String(APP_VER));
    ["tr-ov", "tr-spot", "tr-card"].forEach(function (c) { var n = document.querySelector("." + c); if (n && n.parentNode) n.parentNode.removeChild(n); });
    document.documentElement.classList.remove("tr-on");
    window.removeEventListener("resize", T.pos); window.removeEventListener("scroll", T.pos, true);
    document.removeEventListener("keydown", T.key, true);
    var back = T.back; T = null; setTimeout(upModal, 300);
    window.scrollTo(0, 0);
    if (back && back.focus) try { back.focus(); } catch (e) {}
  }

  function startTour() {
    if (T) return;
    var ov = h("div", "tr-ov"), sp = h("div", "tr-spot"), cd = h("div", "tr-card");
    cd.setAttribute("role", "dialog"); cd.setAttribute("aria-modal", "true"); cd.setAttribute("aria-label", "Recorrido de GRNT");
    document.body.appendChild(ov); document.body.appendChild(sp); document.body.appendChild(cd);
    document.documentElement.classList.add("tr-on");
    T = { i: 0, back: document.activeElement, ov: ov, sp: sp, cd: cd, tgt: null };
    T.pos = function () { place(); };
    T.key = function (ev) { if (ev.key === "Escape") { ev.stopPropagation(); endTour(); } };
    window.addEventListener("resize", T.pos); window.addEventListener("scroll", T.pos, true);
    document.addEventListener("keydown", T.key, true);
    ov.onclick = function () {};
    show(0);
  }

  function place() {
    if (!T) return;
    var st = STEPS[T.i], sp = T.sp, cd = T.cd, vh = window.innerHeight, vw = window.innerWidth;
    var t = T.tgt && document.body.contains(T.tgt) ? T.tgt : null;
    if (!t) { sp.style.display = "none"; cd.className = "tr-card mid"; return; }
    var r = t.getBoundingClientRect(), pad = 6;
    var top = Math.max(r.top, 6), bot = Math.min(r.bottom, vh - 6);
    if (bot - top < 10) { sp.style.display = "none"; cd.className = "tr-card mid"; return; }
    sp.style.display = "block";
    sp.style.left = Math.max(r.left - pad, 4) + "px"; sp.style.top = (top - pad) + "px";
    sp.style.width = Math.min(r.width + pad * 2, vw - 8) + "px"; sp.style.height = (bot - top + pad * 2) + "px";
    cd.className = "tr-card " + (((top + bot) / 2) > vh / 2 ? "top" : "bot");
  }

  function show(i) {
    var st = STEPS[i], cd = T.cd;
    T.i = i; T.tgt = null;
    document.documentElement.classList.remove("navh");
    if (st.tab) clickId(st.tab);
    if (st.s) { var q = document.querySelector(st.s); if (q) { T.tgt = q; try { q.scrollIntoView({ block: st.s === "#view" ? "start" : "center" }); } catch (e) {} } }
    cd.textContent = "";
    var top = h("div", "tr-top"), ic = h("span", "tr-ic", st.ic), pg = h("span", "tr-pg", "Paso " + (i + 1) + " de " + STEPS.length);
    var sk = h("button", "tr-skip", "Saltar"); sk.type = "button"; sk.onclick = function () { endTour(); };
    top.appendChild(ic); top.appendChild(pg); top.appendChild(sk); cd.appendChild(top);
    var bar = h("div", "tr-bar"), fill = h("i"); fill.style.width = (((i + 1) / STEPS.length) * 100) + "%"; bar.appendChild(fill); cd.appendChild(bar);
    var tt = h("h3", "tr-t", st.t); cd.appendChild(tt);
    cd.appendChild(h("p", "tr-p", typeof st.p === "function" ? st.p() : st.p));
    var next = h("button", "tr-next", i === STEPS.length - 1 ? "Terminar 🎉" : (i === 0 ? "Empezar" : "Siguiente")); next.type = "button";
    if (st.prac) practice(cd, next);
    if (st.act) { var ab = h("button", "tr-act", st.act[0]); ab.type = "button"; ab.onclick = function () { st.act[1](); setTimeout(function () { show2(); }, 60); }; cd.appendChild(ab); }
    var nav = h("div", "tr-nav");
    if (i > 0) { var bk = h("button", "tr-back", "Atrás"); bk.type = "button"; bk.onclick = function () { show(i - 1); }; nav.appendChild(bk); }
    next.onclick = function () { if (i === STEPS.length - 1) endTour(true); else show(i + 1); };
    nav.appendChild(next); cd.appendChild(nav);
    place();
    setTimeout(place, 120); setTimeout(place, 400);
    try { next.focus({ preventScroll: true }); } catch (e) { }
  }
  function show2() { place(); }

  // Práctica simulada (no toca la base de datos).
  function practice(cd, next) {
    var box = h("div", "tr-prac"), tag = h("div", "tr-sim", "SIMULADO · no se guarda"), name = h("div", "tr-pn", "Brevet 400 km · Ejemplo"), st = null, ns = 0;
    var row = h("div", "grp"), stars = h("span", "stars"), msg = h("div", "tr-ok", "");
    var btns = {};
    [["voy", "Voy"], ["tal", "Tal vez"], ["no", "No voy"]].forEach(function (x) {
      var b = h("button", "st " + x[0], x[1]); b.type = "button"; b.setAttribute("aria-pressed", "false");
      b.onclick = function () { st = st === x[0] ? null : x[0]; upd(); }; btns[x[0]] = b; row.appendChild(b);
    });
    var sb = [];
    for (var k = 1; k <= 5; k++) (function (k) {
      var b = h("button", "star", "☆"); b.type = "button"; b.setAttribute("aria-label", k + (k === 1 ? " estrella" : " estrellas"));
      b.onclick = function () { ns = ns === k ? 0 : k; if (ns && !st) st = "voy"; upd(); }; sb.push(b); stars.appendChild(b);
    })(k);
    function upd() {
      Object.keys(btns).forEach(function (q) { btns[q].setAttribute("aria-pressed", st === q ? "true" : "false"); });
      sb.forEach(function (b, j) { var on = j < ns; b.textContent = on ? "★" : "☆"; b.className = "star" + (on ? " on" : ""); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      var ok = st === "voy" && ns >= 4;
      msg.className = "tr-ok" + (ok ? " yes" : "");
      msg.textContent = ok ? "🎉 ¡Eso es! 5 estrellas = tu gran objetivo, 1 = «si alcanza». Tus compañeros ven esta prioridad en «Equipo». Volver a pulsar la misma estrella la quita."
        : (ns && st !== "voy" ? "Tip: con «Voy» y estrellas, la carrera aparece en «Mis objetivos»." : "");
      if (ok) { box.classList.add("pop"); setTimeout(function () { box.classList.remove("pop"); }, 600); }
    }
    box.appendChild(tag); box.appendChild(name); box.appendChild(row); box.appendChild(stars); box.appendChild(msg);
    cd.appendChild(box);
  }

  /* ---------- Novedades ---------- */
  var NW = null;
  function closeNews() {
    if (!NW) return;
    ls(KN, String(APP_VER));
    if (NW.parentNode) NW.parentNode.removeChild(NW);
    document.removeEventListener("keydown", NW._k, true);
    NW = null; setTimeout(upModal, 300);
  }
  function openNews(all) {
    if (NW || T) return;
    var seen = +lg(KN) || 0;
    var list = NEWS.filter(function (n) { return all ? true : n.v > seen; });
    if (!list.length) list = NEWS.slice(0, 1);
    var w = h("div", "gn"), c = h("div", "gn-c");
    c.setAttribute("role", "dialog"); c.setAttribute("aria-modal", "true"); c.setAttribute("aria-label", "Novedades de GRNT");
    c.appendChild(h("div", "gn-ic", "✨"));
    c.appendChild(h("h3", "gn-t", all ? "Novedades de GRNT" : "GRNT se actualizó"));
    c.appendChild(h("p", "gn-s", "Versión " + APP_VER + (all ? "" : " · esto es lo nuevo")));
    list.forEach(function (n) {
      c.appendChild(h("h4", "gn-v", "Versión " + n.v + " · " + n.f));
      var ul = h("ul", "gn-l"); n.t.forEach(function (x) { ul.appendChild(h("li", "", x)); }); c.appendChild(ul);
    });
    var row = h("div", "gn-row"), tb = h("button", "tr-act", "Ver el recorrido"), ok = h("button", "tr-next", "Entendido");
    tb.type = "button"; ok.type = "button";
    tb.onclick = function () { closeNews(); startTour(); }; ok.onclick = closeNews;
    row.appendChild(tb); row.appendChild(ok); c.appendChild(row);
    w.appendChild(c); document.body.appendChild(w); NW = w;
    w._k = function (ev) { if (ev.key === "Escape") { ev.stopPropagation(); closeNews(); } };
    document.addEventListener("keydown", w._k, true);
    try { ok.focus({ preventScroll: true }); } catch (e) { }
  }

  /* ---------- Aviso de versión nueva ---------- */
  var pend = false, UP = null, upAsked = false;
  function doReload(btn) { if (btn) { btn.disabled = true; btn.textContent = "Actualizando…"; } location.reload(); }
  function closeUp() { if (UP) { if (UP.parentNode) UP.parentNode.removeChild(UP); document.removeEventListener("keydown", UP._k, true); UP = null; } }
  function upModal() {
    if (UP || !pend || T || NW) return;
    upAsked = true;
    var w = h("div", "gn"), c = h("div", "gn-c");
    c.setAttribute("role", "alertdialog"); c.setAttribute("aria-modal", "true"); c.setAttribute("aria-label", "Actualización pendiente");
    c.appendChild(h("div", "gn-ic", "🔄"));
    c.appendChild(h("h3", "gn-t", "Hay una actualización pendiente"));
    c.appendChild(h("p", "gn-p", "Salió una versión nueva de GRNT. Toca **Actualizar** para cargarla: tarda un segundo y no pierdes tus datos."));
    var row = h("div", "gn-row"), later = h("button", "tr-act", "Más tarde"), go = h("button", "tr-next", "Actualizar");
    later.type = "button"; go.type = "button";
    later.onclick = closeUp; go.onclick = function () { doReload(go); };
    row.appendChild(later); row.appendChild(go); c.appendChild(row); w.appendChild(c); document.body.appendChild(w); UP = w;
    w._k = function (ev) { if (ev.key === "Escape") { ev.stopPropagation(); closeUp(); } };
    document.addEventListener("keydown", w._k, true);
    try { go.focus({ preventScroll: true }); } catch (e) { }
  }
  function updateBar() {
    if (pend) return; pend = true;
    var b = $("b-upd"); if (b) { b.hidden = false; b.onclick = function () { upModal(); if (!UP) doReload(b); }; }
    var nv = document.querySelector("#t-prof .bi"); if (nv) nv.classList.add("has-dot");
    upModal();
  }
  if ("serviceWorker" in navigator) {
    var had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", function () { if (had) updateBar(); });
    var chk = function () { navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update(); }).catch(function () { }); };
    document.addEventListener("visibilitychange", function () { if (!document.hidden) chk(); });
    setInterval(chk, 30 * 60 * 1000);
  }

  /* ---------- Enganches ---------- */
  function wire() {
    var a = $("b-help"); if (a) a.onclick = function () { startTour(); };
    var b = $("b-tour"); if (b) b.onclick = function () { startTour(); };
    var c = $("b-news"); if (c) c.onclick = function () { openNews(true); };
    var v = $("verinfo"); if (v) v.textContent = "GRNT versión " + APP_VER + ". Tus datos del recorrido se guardan solo en este dispositivo.";
  }
  window.GRNT_GUIA = { ver: APP_VER, tour: startTour, news: function () { openNews(true); }, updateBar: updateBar, pending: function () { return pend; }, steps: STEPS.length };
  wire();
  setTimeout(function () {
    if (document.documentElement.classList.contains("emb")) return;
    if (lg(KT) !== "1") startTour();
    else if ((+lg(KN) || 0) < APP_VER) openNews(false);
  }, 1400);
})();
