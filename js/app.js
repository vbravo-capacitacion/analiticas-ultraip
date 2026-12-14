/* ==========================================================
   Analíticas UltraIP® · Lógica de la web
   Sin dependencias. Los datos viven en /data.
   ========================================================== */
(function () {
  "use strict";

  var A = window.ANALITICAS || [];
  var P = window.PARAMETROS || [];
  var G = window.GRUPOS || [];
  var S = window.SITUACIONES || [];
  var R = window.REFERENCIA || [];
  var GL = window.GLOSARIO || [];

  var $main = document.getElementById("contenido");

  // ---------- Índices ----------
  var paramPorId = {}; P.forEach(function (p) { paramPorId[p.id] = p; });
  var grupoPorId = {}; G.forEach(function (g) { grupoPorId[g.id] = g; });
  var sitPorId = {}; S.forEach(function (s) { sitPorId[s.id] = s; });
  var analiticaPorId = {}; A.forEach(function (a) { analiticaPorId[a.id] = a; });

  // Orden de analíticas por grupo (respeta el orden de GRUPOS)
  var ORDEN = [];
  G.forEach(function (g) { A.forEach(function (a) { if (a.grupo === g.id) ORDEN.push(a); }); });
  A.forEach(function (a) { if (ORDEN.indexOf(a) < 0) ORDEN.push(a); });

  // Uso de cada parámetro: { idParam: [ {a, fila, global} ] }
  var uso = {};
  P.forEach(function (p) { uso[p.id] = []; });
  ORDEN.forEach(function (a) {
    (a.parametros || []).forEach(function (f) {
      if (!uso[f.p]) uso[f.p] = [];
      uso[f.p].push({ a: a, fila: f });
    });
    P.forEach(function (p) {
      if (p.global === "vivo" && a.modos.indexOf("vivo") >= 0 && a.webhook) {
        uso[p.id].push({ a: a, fila: { p: p.id, que: p.descripcion, valor: p.valor, mal: "" }, global: true });
      }
    });
  });
  function analiticasDe(idParam) { return (uso[idParam] || []); }

  // ---------- Utilidades ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function resaltar(txt, q) {
    var t = esc(txt);
    if (!q) return t;
    var n = norm(txt), qn = norm(q);
    var i = n.indexOf(qn);
    if (i < 0) return t;
    // Recalcula sobre el texto original (normalize no cambia la longitud de letras sin tilde combinada)
    var orig = String(txt);
    return esc(orig.slice(0, i)) + "<mark>" + esc(orig.slice(i, i + qn.length)) + "</mark>" + esc(orig.slice(i + qn.length));
  }
  function parsearRuta() {
    var h = location.hash.replace(/^#\/?/, "");
    var partes = h.split("?");
    var seg = partes[0].split("/").filter(Boolean).map(decodeURIComponent);
    var q = {};
    if (partes[1]) partes[1].split("&").forEach(function (kv) {
      var p = kv.split("="); if (p[0]) q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || "");
    });
    return { seg: seg, q: q };
  }
  function construirQuery(obj) {
    var s = Object.keys(obj).filter(function (k) { return obj[k]; }).map(function (k) {
      return encodeURIComponent(k) + "=" + encodeURIComponent(obj[k]);
    }).join("&");
    return s ? "?" + s : "";
  }
  function etqModos(a) {
    var h = "";
    if (a.modos.indexOf("vivo") >= 0) h += '<span class="etiqueta etiqueta--vivo">En vivo</span>';
    if (a.modos.indexOf("forense") >= 0) h += '<span class="etiqueta etiqueta--forense">Forense</span>';
    return h;
  }
  function etqWebhook(a) {
    return a.webhook
      ? '<span class="etiqueta etiqueta--webhook">Control Center</span>'
      : '<span class="etiqueta etiqueta--no">Sin alarmas</span>';
  }
  var ICO = {
    flecha: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    analitica: '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    param: '<svg viewBox="0 0 24 24"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    tabla: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/></svg>',
    libro: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
    termino: '<svg viewBox="0 0 24 24"><path d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>',
    webhook: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg>',
    sinAlarma: '<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-9.3-5M6 8c0 7-3 9-3 9h13M13.7 21a2 2 0 0 1-3.4 0M3 3l18 18"/></svg>'
  };

  function actualizarNav(ruta) {
    document.querySelectorAll(".nav a").forEach(function (a) {
      var r = a.getAttribute("data-ruta");
      var activo = r === ruta || (r === "analiticas" && ruta === "analitica") || (r === "parametros" && ruta === "parametro");
      a.classList.toggle("activo", activo);
      if (activo) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  function titulo(t) { document.title = (t ? t + " · " : "") + "Analíticas UltraIP®"; }

  // ======================================================
  // INICIO
  // ======================================================
  function vistaInicio() {
    titulo("");
    var nParams = P.filter(function (p) { return analiticasDe(p.id).length; }).length;
    var necesito = ORDEN.map(function (a) {
      return '<a href="#/analitica/' + a.id + '"><span class="necesito__txt"><span>' + esc(a.necesito) +
        '</span><small>' + esc(a.nombre) + '</small></span><span class="necesito__flecha">' + ICO.flecha + '</span></a>';
    }).join("");
    var sits = S.map(function (s) {
      var n = A.filter(function (a) { return a.situaciones.indexOf(s.id) >= 0; }).length;
      return '<a class="chip" href="#/analiticas?sit=' + s.id + '">' + esc(s.nombre) + ' <span style="color:var(--texto-3)">· ' + n + '</span></a>';
    }).join("");

    return '' +
      '<section class="portada">' +
        '<span class="sobretitulo">Manual de analíticas · v3.4.0</span>' +
        '<h1>Consulta rápida de <em>analíticas</em> de video</h1>' +
        '<p>Qué hace cada analítica, cómo se configura, qué valor poner en cada parámetro y qué pasa si lo ajustás mal.</p>' +
        '<button class="portada__buscar" type="button" data-abrir-buscador>' +
          '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
          '<span>Buscá una analítica, un parámetro o un caso de uso</span><kbd>/</kbd></button>' +
        '<div class="portada__datos">' +
          '<div class="portada__dato"><strong>' + A.length + '</strong><span>analíticas</span></div>' +
          '<div class="portada__dato"><strong>' + nParams + '</strong><span>parámetros</span></div>' +
          '<div class="portada__dato"><strong>' + S.length + '</strong><span>situaciones</span></div>' +
        '</div>' +
      '</section>' +

      '<section class="seccion">' +
        '<div class="seccion__cab"><div><h2>Filtrar por situación</h2><p>Elegí el tipo de problema y mirá qué analíticas lo resuelven.</p></div></div>' +
        '<div class="chips">' + sits + '</div>' +
      '</section>' +

      '<section class="seccion">' +
        '<div class="seccion__cab"><div><h2>Necesito…</h2><p>Cómo elegir la analítica según lo que querés resolver.</p></div>' +
        '<a href="#/analiticas">Ver todas las analíticas</a></div>' +
        '<div class="necesito">' + necesito + '</div>' +
      '</section>' +

      '<section class="seccion">' +
        '<div class="seccion__cab"><div><h2>Más herramientas de consulta</h2></div></div>' +
        '<div class="accesos">' +
          acceso("#/parametros", ICO.param, "var(--acento-suave)", "var(--acento)", "Parámetros", "Cada campo de la pantalla: qué hace, valor por defecto y en qué analíticas está.") +
          acceso("#/comparativa", ICO.tabla, "var(--lavanda-suave)", "var(--lavanda-texto)", "Comparativa", "Tabla cruzada de analíticas y parámetros con los valores sugeridos.") +
          acceso("#/referencia", ICO.libro, "var(--lima-suave)", "var(--lima-texto)", "Referencia de la plataforma", "Requisitos de video, búsquedas, buenas prácticas, problemas frecuentes y glosario.") +
        '</div>' +
      '</section>';
  }
  function acceso(href, ico, fondo, color, t, d) {
    return '<a class="acceso" href="' + href + '"><div class="acceso__icono" style="background:' + fondo + ';color:' + color + '">' + ico +
      '</div><h3>' + t + '</h3><p>' + d + '</p></a>';
  }

  // ======================================================
  // LISTADO DE ANALÍTICAS (filtros)
  // ======================================================
  function vistaAnaliticas(q) {
    titulo("Analíticas");
    var f = { q: q.q || "", sit: q.sit || "", grupo: q.grupo || "", modo: q.modo || "", param: q.param || "" };

    var lista = ORDEN.filter(function (a) {
      if (f.sit && a.situaciones.indexOf(f.sit) < 0) return false;
      if (f.grupo && a.grupo !== f.grupo) return false;
      if (f.modo && a.modos.indexOf(f.modo) < 0) return false;
      if (f.param && !analiticasDe(f.param).some(function (u) { return u.a === a; })) return false;
      if (f.q) {
        var heno = norm([a.nombre, a.nombreUI, a.necesito, a.descripcion].concat(a.casos).join(" "));
        if (heno.indexOf(norm(f.q)) < 0) return false;
      }
      return true;
    });

    var chipsSit = '<button class="chip" type="button" data-filtro="sit" data-valor="" aria-pressed="' + (!f.sit) + '">Todas</button>' +
      S.map(function (s) {
        return '<button class="chip" type="button" data-filtro="sit" data-valor="' + s.id + '" aria-pressed="' + (f.sit === s.id) + '">' + esc(s.nombre) + '</button>';
      }).join("");

    var optsGrupo = '<option value="">Todos los grupos</option>' + G.map(function (g) {
      return '<option value="' + g.id + '"' + (f.grupo === g.id ? " selected" : "") + '>' + esc(g.nombre) + '</option>';
    }).join("");
    var optsModo = '<option value="">En vivo y forense</option>' +
      '<option value="vivo"' + (f.modo === "vivo" ? " selected" : "") + '>Solo en vivo</option>' +
      '<option value="forense"' + (f.modo === "forense" ? " selected" : "") + '>Solo forense (video grabado)</option>';
    var optsParam = '<option value="">Cualquier parámetro</option>' + P.filter(function (p) { return analiticasDe(p.id).length; })
      .slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre); })
      .map(function (p) {
        return '<option value="' + p.id + '"' + (f.param === p.id ? " selected" : "") + '>' + esc(p.nombre) + '</option>';
      }).join("");

    var hayFiltro = f.q || f.sit || f.grupo || f.modo || f.param;

    var cuerpo;
    if (!lista.length) {
      cuerpo = '<div class="vacio"><strong>No hay analíticas con esos filtros</strong>Probá sacando alguno. <button class="link-btn" type="button" data-limpiar>Limpiar filtros</button></div>';
    } else if (!hayFiltro) {
      cuerpo = G.map(function (g) {
        var items = lista.filter(function (a) { return a.grupo === g.id; });
        if (!items.length) return "";
        return '<h2 class="grupo-titulo">' + esc(g.nombre) + '</h2><div class="tarjetas">' + items.map(function (a) { return tarjeta(a, f); }).join("") + '</div>';
      }).join("");
    } else {
      cuerpo = '<div class="tarjetas">' + lista.map(function (a) { return tarjeta(a, f); }).join("") + '</div>';
    }

    return '' +
      '<div class="encabezado"><span class="sobretitulo">Catálogo</span><h1>Analíticas</h1>' +
      '<p>Filtrá por situación, grupo, modo de uso o parámetro. Hacé clic en una tarjeta para ver la ficha completa.</p></div>' +
      '<div class="filtros">' +
        '<div class="campo"><span>Situación</span><div class="chips">' + chipsSit + '</div></div>' +
        '<div class="filtros__fila">' +
          '<label class="campo"><span>Buscar</span><input class="control" type="search" id="f-q" placeholder="Nombre, caso de uso…" value="' + esc(f.q) + '"></label>' +
          '<label class="campo"><span>Grupo</span><select class="control" id="f-grupo">' + optsGrupo + '</select></label>' +
          '<label class="campo"><span>Modo</span><select class="control" id="f-modo">' + optsModo + '</select></label>' +
          '<label class="campo"><span>Usa el parámetro</span><select class="control" id="f-param">' + optsParam + '</select></label>' +
        '</div>' +
        '<div class="filtros__pie"><span>' + lista.length + ' de ' + A.length + ' analíticas</span>' +
          (hayFiltro ? '<button class="link-btn" type="button" data-limpiar>Limpiar filtros</button>' : '') + '</div>' +
      '</div>' + cuerpo;
  }
  function tarjeta(a, f) {
    var extra = "";
    if (f && f.param) {
      var u = analiticasDe(f.param).filter(function (x) { return x.a === a; })[0];
      if (u) extra = '<div class="tarjeta__param"><strong>' + esc(paramPorId[f.param].nombre) + ':</strong> ' + esc(u.fila.valor) + '</div>';
    }
    var q = f && f.q;
    return '<a class="tarjeta" href="#/analitica/' + a.id + '">' +
      '<span class="tarjeta__ui">' + esc(a.nombreUI) + '</span>' +
      '<h3>' + resaltar(a.nombre, q) + '</h3>' +
      '<p class="tarjeta__necesito">' + resaltar(a.necesito, q) + '</p>' + extra +
      '<div class="tarjeta__etq">' + etqModos(a) + etqWebhook(a) + '</div></a>';
  }
  function irAnaliticas(cambios) {
    var r = parsearRuta(); var q = r.q;
    Object.keys(cambios).forEach(function (k) { q[k] = cambios[k]; });
    var nuevo = "#/analiticas" + construirQuery(q);
    if (location.hash !== nuevo) history.replaceState(null, "", nuevo);
    render(true);
  }

  // ======================================================
  // FICHA DE ANALÍTICA
  // ======================================================
  function refSeccion(id) {
    for (var i = 0; i < R.length; i++) for (var j = 0; j < R[i].secciones.length; j++) if (R[i].secciones[j].id === id) return R[i].secciones[j];
    return null;
  }
  function vistaFicha(id) {
    var a = analiticaPorId[id];
    if (!a) return noEncontrado();
    titulo(a.nombre);
    var g = grupoPorId[a.grupo];
    var idx = ORDEN.indexOf(a);
    var ant = ORDEN[idx - 1], sig = ORDEN[idx + 1];
    var hayRef = a.parametros.some(function (f) { return f.ref; });

    var comunes = refSeccion("pasos-comunes");
    var pasosComunes = comunes ? comunes.bloques[1].items : [];
    var pasosWebhook = comunes ? comunes.bloques[3].items : [];

    var filas = a.parametros.map(function (f) {
      var p = paramPorId[f.p] || { nombre: f.p };
      return '<tr>' +
        '<td class="param" data-etq="Parámetro"><a href="#/parametro/' + f.p + '">' + esc(p.nombre) + '</a>' +
          (f.ref ? ' <span class="etiqueta etiqueta--ref" title="Dato tomado de la tabla de referencia del manual">tabla ref.</span>' : '') + '</td>' +
        '<td data-etq="¿Qué hace?">' + esc(f.que) + '</td>' +
        '<td data-etq="Valor sugerido"><span class="valor">' + esc(f.valor) + '</span></td>' +
        '<td class="mal" data-etq="¿Qué pasa si lo ajustás mal?">' + (f.mal ? esc(f.mal) : '<span class="sin-dato">Sin dato en el manual</span>') + '</td>' +
      '</tr>';
    }).join("");

    var secciones = [
      ["casos", "Casos de uso"],
      ["pasos", "Pasos de configuración"],
      ["parametros", "Parámetros"],
      ["evitar", "Cómo evitar falsos positivos"],
      ["control-center", "Envío a Control Center"]
    ];

    var webhook = a.webhook
      ? '<div class="aviso-webhook"><div class="aviso-webhook__ico">' + ICO.webhook + '</div><div>' +
          '<h3>Envía alarmas por webhook</h3><p>Solo las reglas sobre cámaras en vivo generan alarmas. Para que lleguen a Control Center:</p>' +
          '<ol class="pasos">' + pasosWebhook.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ol>' +
          '<p style="margin-top:12px">Valores sugeridos: <a href="#/parametro/alarm-cooldown">Alarm cooldown</a> <span class="valor">10 s</span> · ' +
          '<a href="#/parametro/alarm-integration">Alarm integration</a> <span class="valor">El de tu central</span></p>' +
        '</div></div>'
      : '<div class="aviso-webhook aviso-webhook--no"><div class="aviso-webhook__ico">' + ICO.sinAlarma + '</div><div>' +
          '<h3>No genera alarmas</h3><p>Esta analítica no se deriva a Control Center: funciona solo como búsqueda sobre video grabado. Para compartir los resultados, guardá la búsqueda en un caso o exportala en PDF o CSV.</p>' +
        '</div></div>';

    var notas = (a.notas || []).map(function (n) { return '<div class="nota nota--info">' + esc(n) + '</div>'; }).join("");

    return '' +
      '<nav class="migas" aria-label="Ruta"><a href="#/analiticas">Analíticas</a><span>/</span><a href="#/analiticas?grupo=' + a.grupo + '">' + esc(g ? g.nombre : "") + '</a></nav>' +
      '<div class="ficha">' +
        '<aside class="indice" aria-label="En esta ficha"><div class="indice__titulo">En esta ficha</div><ol>' +
          secciones.map(function (s) { return '<li><a href="#/analitica/' + a.id + '/' + s[0] + '" data-ancla="' + s[0] + '">' + s[1] + '</a></li>'; }).join("") +
        '</ol></aside>' +
        '<article>' +
          '<header class="ficha__cab">' +
            '<span class="sobretitulo">' + esc(g ? g.nombre : "") + '</span>' +
            '<h1>' + esc(a.nombre) + '</h1>' +
            '<div class="ficha__ui">' + esc(a.nombreUI) + '</div>' +
            '<div class="ficha__etq">' + etqModos(a) + etqWebhook(a) + a.situaciones.map(function (s) {
              return '<a class="etiqueta" href="#/analiticas?sit=' + s + '">' + esc(sitPorId[s] ? sitPorId[s].nombre : s) + '</a>';
            }).join("") + '</div>' +
            '<p class="ficha__desc">' + esc(a.descripcion) + '</p>' + notas +
          '</header>' +

          '<section class="bloque" id="casos"><h2>Casos de uso</h2><ul class="casos">' +
            a.casos.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") + '</ul></section>' +

          '<section class="bloque" id="pasos"><h2>Pasos de configuración</h2>' +
            (a.modos.indexOf("vivo") >= 0 && pasosComunes.length ?
              '<details class="desplegable"><summary>Pasos iniciales comunes a todas las reglas en vivo<small>' + pasosComunes.length + ' pasos</small></summary>' +
              '<div class="desplegable__cuerpo"><ol class="pasos">' + pasosComunes.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ol></div></details>' : '') +
            '<ol class="pasos">' + a.pasos.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("") + '</ol></section>' +

          '<section class="bloque" id="parametros"><h2>Parámetros <span class="num">' + a.parametros.length + '</span></h2>' +
            '<div class="tabla-env"><table class="tabla-param"><thead><tr><th>Parámetro en pantalla</th><th>¿Qué hace?</th><th>Valor sugerido</th><th>¿Qué pasa si lo ajustás mal?</th></tr></thead><tbody>' + filas + '</tbody></table></div>' +
            (hayRef ? '<p style="font-size:13px;color:var(--texto-3);margin:10px 0 0"><span class="etiqueta etiqueta--ref">tabla ref.</span> El parámetro no figura en la ficha de esta analítica: el dato sale de la tabla de referencia cruzada del manual.</p>' : '') +
          '</section>' +

          '<section class="bloque" id="evitar"><h2>Cómo evitar falsos positivos</h2><ul class="lista-check">' +
            a.evitar.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join("") + '</ul></section>' +

          '<section class="bloque" id="control-center"><h2>Envío a Control Center</h2>' + webhook + '</section>' +

          '<nav class="ficha__nav" aria-label="Otras analíticas">' +
            (ant ? '<a href="#/analitica/' + ant.id + '"><small>← Anterior</small>' + esc(ant.nombre) + '</a>' : '<span></span>') +
            (sig ? '<a class="sig" href="#/analitica/' + sig.id + '"><small>Siguiente →</small>' + esc(sig.nombre) + '</a>' : '') +
          '</nav>' +
        '</article>' +
      '</div>';
  }

  // ======================================================
  // PARÁMETROS
  // ======================================================
  function vistaParametros(q) {
    titulo("Parámetros");
    var texto = q.q || "";
    var orden = q.orden || "uso";
    var lista = P.filter(function (p) { return analiticasDe(p.id).length || p.nota; });
    if (texto) lista = lista.filter(function (p) { return norm(p.nombre + " " + p.descripcion).indexOf(norm(texto)) >= 0; });
    lista = lista.slice().sort(function (a, b) {
      if (orden === "az") return a.nombre.localeCompare(b.nombre);
      return analiticasDe(b.id).length - analiticasDe(a.id).length || a.nombre.localeCompare(b.nombre);
    });
    var max = A.length;
    var items = lista.map(function (p) {
      var n = analiticasDe(p.id).length;
      return '<a class="param-item" href="#/parametro/' + p.id + '"><h3>' + resaltar(p.nombre, texto) + '</h3><p>' + esc(p.descripcion) + '</p>' +
        '<div class="param-item__pie"><span class="valor">' + esc(p.valor) + '</span>' +
        '<span class="uso" title="Analíticas que lo usan">' + (n ? n + ' analítica' + (n > 1 ? 's' : '') : 'Según pantalla') +
        '<span class="uso__barra"><i style="width:' + Math.round(n / max * 100) + '%"></i></span></span></div></a>';
    }).join("");

    return '' +
      '<div class="encabezado"><span class="sobretitulo">Tabla de referencia cruzada</span><h1>Parámetros</h1>' +
      '<p>Todos los campos configurables de la pantalla. Elegí uno para ver qué hace, su valor por defecto y en qué analíticas aparece.</p></div>' +
      '<div class="filtros"><div class="filtros__fila" style="grid-template-columns:2fr 1fr">' +
        '<label class="campo"><span>Buscar parámetro</span><input class="control" type="search" id="p-q" placeholder="Ej.: cooldown, zona, sensibilidad" value="' + esc(texto) + '"></label>' +
        '<label class="campo"><span>Ordenar</span><select class="control" id="p-orden"><option value="uso"' + (orden === "uso" ? " selected" : "") + '>Más usados primero</option><option value="az"' + (orden === "az" ? " selected" : "") + '>Alfabético</option></select></label>' +
      '</div><div class="filtros__pie"><span>' + lista.length + ' parámetros</span></div></div>' +
      (lista.length ? '<div class="params-lista">' + items + '</div>' : '<div class="vacio"><strong>No hay parámetros con ese nombre</strong>Probá con otra palabra.</div>');
  }
  function irParametros(cambios) {
    var r = parsearRuta(); var q = r.q;
    Object.keys(cambios).forEach(function (k) { q[k] = cambios[k]; });
    history.replaceState(null, "", "#/parametros" + construirQuery(q));
    render(true);
  }

  function vistaParametro(id) {
    var p = paramPorId[id];
    if (!p) return noEncontrado();
    titulo(p.nombre);
    var usos = analiticasDe(id);
    var glos = GL.filter(function (g) { return norm(g[0]).indexOf(norm(p.nombre.split(" (")[0].split(" /")[0])) >= 0; })[0];

    var filas = usos.map(function (u) {
      return '<tr>' +
        '<td class="param" data-etq="Analítica"><a href="#/analitica/' + u.a.id + '">' + esc(u.a.nombre) + '</a>' +
          (u.fila.ref ? ' <span class="etiqueta etiqueta--ref">tabla ref.</span>' : '') +
          (u.global ? ' <span class="etiqueta etiqueta--vivo">regla en vivo</span>' : '') + '</td>' +
        '<td data-etq="Valor sugerido"><span class="valor">' + esc(u.fila.valor) + '</span></td>' +
        '<td data-etq="¿Qué hace en esta analítica?">' + esc(u.fila.que) + '</td>' +
        '<td class="mal" data-etq="¿Qué pasa si lo ajustás mal?">' + (u.fila.mal ? esc(u.fila.mal) : '<span class="sin-dato">—</span>') + '</td>' +
      '</tr>';
    }).join("");

    return '' +
      '<nav class="migas" aria-label="Ruta"><a href="#/parametros">Parámetros</a></nav>' +
      '<div class="param-cab">' +
        '<div class="encabezado" style="margin:0"><span class="sobretitulo">Parámetro en el front</span><h1>' + esc(p.nombre) + '</h1>' +
          '<p>' + esc(p.descripcion) + '</p>' +
          (glos && norm(glos[1]) !== norm(p.descripcion) ? '<div class="nota nota--info"><span><strong>Glosario:</strong> ' + esc(glos[1]) + '</span></div>' : '') +
          (p.nota ? '<div class="nota">' + esc(p.nota) + '</div>' : '') +
        '</div>' +
        '<dl class="dato-caja"><dt>Valor recomendado por defecto</dt><dd>' + esc(p.valor) + '</dd>' +
          '<dt>Presente en</dt><dd>' + (p.global === "vivo" ? 'Todas las reglas en vivo' : usos.length + ' analítica' + (usos.length === 1 ? '' : 's')) + '</dd>' +
          '<dt>Filtrar catálogo</dt><dd style="font-weight:400;font-size:15px"><a href="#/analiticas?param=' + p.id + '">Ver analíticas que lo usan →</a></dd></dl>' +
      '</div>' +
      (usos.length ?
        '<h2 style="font-size:22px;margin-bottom:14px">Valor en cada analítica</h2>' +
        '<div class="tabla-env"><table class="tabla-param"><thead><tr><th>Analítica</th><th>Valor sugerido</th><th>¿Qué hace en esta analítica?</th><th>¿Qué pasa si lo ajustás mal?</th></tr></thead><tbody>' + filas + '</tbody></table></div>'
        : '<div class="vacio"><strong>No está atado a una analítica puntual</strong>Aparece donde tu pantalla lo muestre. Si lo ves, dejá el valor por defecto.</div>');
  }

  // ======================================================
  // COMPARATIVA
  // ======================================================
  var compEstado = { modo: "valor", cols: null, grupo: "" };
  function vistaComparativa() {
    titulo("Comparativa");
    var cols = ORDEN.filter(function (a) {
      if (compEstado.cols && compEstado.cols.length) return compEstado.cols.indexOf(a.id) >= 0;
      if (compEstado.grupo) return a.grupo === compEstado.grupo;
      return true;
    });
    var filasP = P.filter(function (p) { return cols.some(function (a) { return analiticasDe(p.id).some(function (u) { return u.a === a; }); }); })
      .sort(function (x, y) { return (x.global ? 1 : 0) - (y.global ? 1 : 0) || analiticasDe(y.id).length - analiticasDe(x.id).length; });

    var cab = '<tr><th class="fija">Parámetro</th>' + cols.map(function (a) {
      return '<th><small>' + esc(grupoPorId[a.grupo].nombre) + '</small><a href="#/analitica/' + a.id + '">' + esc(a.nombre) + '</a></th>';
    }).join("") + '</tr>';

    var cuerpo = filasP.map(function (p) {
      var tds = cols.map(function (a) {
        var u = analiticasDe(p.id).filter(function (x) { return x.a === a; })[0];
        if (!u) return '<td class="no" aria-label="No aplica">·</td>';
        var cls = "si" + (u.fila.ref ? " ref" : "") + (u.global ? " vivo-global" : "");
        var titulo = u.fila.mal ? ' title="Si lo ajustás mal: ' + esc(u.fila.mal) + '"' : '';
        if (compEstado.modo === "check") return '<td class="' + cls + '"' + titulo + '><span class="tilde" aria-label="Aplica">✓</span></td>';
        return '<td class="' + cls + '"' + titulo + '>' + esc(u.fila.valor) + '</td>';
      }).join("");
      return '<tr><td class="fija"><a href="#/parametro/' + p.id + '">' + esc(p.nombre) + '</a><small>' + esc(p.valor) + '</small></td>' + tds + '</tr>';
    }).join("");

    var optsGrupo = '<option value="">Todos los grupos</option>' + G.map(function (g) {
      return '<option value="' + g.id + '"' + (compEstado.grupo === g.id ? " selected" : "") + '>' + esc(g.nombre) + '</option>';
    }).join("");
    var sel = compEstado.cols || [];
    var chipsCols = ORDEN.map(function (a) {
      return '<button class="chip" type="button" data-col="' + a.id + '" aria-pressed="' + (sel.indexOf(a.id) >= 0) + '">' + esc(a.nombre) + '</button>';
    }).join("");

    return '' +
      '<div class="encabezado"><span class="sobretitulo">Tabla cruzada</span><h1>Comparativa</h1>' +
      '<p>Analíticas en columnas y parámetros en filas, con el valor sugerido en cada cruce. Elegí 2 o 3 analíticas para compararlas lado a lado.</p></div>' +
      '<div class="comp-controles">' +
        '<div class="campo"><span>Mostrar</span><div class="conmutador" role="group" aria-label="Modo de celda">' +
          '<button type="button" data-modo="valor" aria-pressed="' + (compEstado.modo === "valor") + '">Valores</button>' +
          '<button type="button" data-modo="check" aria-pressed="' + (compEstado.modo === "check") + '">Solo ✓</button></div></div>' +
        '<label class="campo"><span>Grupo</span><select class="control" id="c-grupo"' + (sel.length ? " disabled" : "") + '>' + optsGrupo + '</select></label>' +
      '</div>' +
      '<div class="campo" style="margin-bottom:6px"><span>Comparar analíticas puntuales ' + (sel.length ? '· <button class="link-btn" type="button" data-cols-limpiar>Quitar selección (' + sel.length + ')</button>' : '') + '</span></div>' +
      '<div class="selector-cols">' + chipsCols + '</div>' +
      '<div class="matriz-env" tabindex="0" aria-label="Tabla comparativa, desplazable"><table class="matriz"><thead>' + cab + '</thead><tbody>' + cuerpo + '</tbody></table></div>' +
      '<div class="matriz-leyenda">' +
        '<span><i style="background:color-mix(in srgb, var(--verde) 9%, var(--superficie))"></i>Valor de la ficha</span>' +
        '<span><i style="background:repeating-linear-gradient(135deg, color-mix(in srgb, var(--verde) 12%, var(--superficie)) 0 4px, var(--superficie) 4px 8px)"></i>Dato de la tabla de referencia</span>' +
        '<span><i style="background:color-mix(in srgb, var(--lima) 12%, var(--superficie))"></i>Común a todas las reglas en vivo</span>' +
        '<span>Pasá el mouse por una celda para ver qué pasa si lo ajustás mal.</span>' +
      '</div>';
  }

  // ======================================================
  // REFERENCIA
  // ======================================================
  function bloqueRef(b) {
    switch (b.t) {
      case "p": return '<p>' + esc(b.txt) + '</p>';
      case "lista": return '<ul>' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join("") + '</ul>';
      case "pasos": return '<ol class="pasos">' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join("") + '</ol>';
      case "check": return '<ul class="lista-check">' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join("") + '</ul>';
      case "nota": return '<div class="nota">' + esc(b.txt) + '</div>';
      case "def": return '<dl class="defs">' + b.items.map(function (d) { return '<div><dt>' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd></div>'; }).join("") + '</dl>';
      case "tabla": return '<div class="tabla-env"><table><thead><tr>' + b.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join("") +
        '</tr></thead><tbody>' + b.filas.map(function (f) { return '<tr>' + f.map(function (c, i) { return '<td' + (i === 0 ? ' class="param"><strong>' + esc(c) + '</strong>' : '>' + esc(c)) + '</td>'; }).join("") + '</tr>'; }).join("") + '</tbody></table></div>';
    }
    return "";
  }
  function vistaReferencia() {
    titulo("Referencia");
    var menu = R.map(function (g) {
      return '<h4>' + esc(g.grupo) + '</h4>' + g.secciones.map(function (s) {
        return '<a href="#/referencia/' + s.id + '" data-ancla="' + s.id + '">' + esc(s.titulo) + '</a>';
      }).join("");
    }).join("") + '<h4>Glosario</h4><a href="#/referencia/glosario" data-ancla="glosario">Términos de la interfaz</a>';

    var contenido = R.map(function (g) {
      return '<div class="ref__grupo"><h2>' + esc(g.grupo) + '</h2>' + g.secciones.map(function (s) {
        return '<section class="ref__sec" id="' + s.id + '"><h3>' + esc(s.titulo) + '</h3>' + s.bloques.map(bloqueRef).join("") + '</section>';
      }).join("") + '</div>';
    }).join("");

    var glosario = '<div class="ref__grupo"><h2>Glosario</h2><section class="ref__sec" id="glosario"><h3>Términos de la interfaz</h3>' +
      '<label class="campo glosario-buscar"><span>Filtrar términos</span><input class="control" type="search" id="g-q" placeholder="Ej.: cooldown, ROI, track"></label>' +
      '<dl class="defs" id="glosario-lista">' + GL.map(function (d) {
        return '<div data-txt="' + esc(norm(d[0] + " " + d[1])) + '"><dt>' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd></div>';
      }).join("") + '</dl><p id="glosario-vacio" hidden>No hay términos con esa palabra.</p></section></div>';

    return '' +
      '<div class="encabezado"><span class="sobretitulo">Plataforma</span><h1>Referencia</h1>' +
      '<p>Todo lo que no es de una analítica puntual: configuración de cámaras y videos, búsquedas, monitoreo, buenas prácticas, solución de problemas y glosario.</p></div>' +
      '<label class="campo ref__saltar"><span>Ir a la sección</span><select class="control" id="ref-saltar"><option value="">Elegí una sección…</option>' + R.map(function (g) { return '<optgroup label="' + esc(g.grupo) + '">' + g.secciones.map(function (s) { return '<option value="' + s.id + '">' + esc(s.titulo) + '</option>'; }).join('') + '</optgroup>'; }).join('') + '<option value="glosario">Glosario</option></select></label>' +
      '<div class="ref"><nav class="ref__menu" aria-label="Secciones de referencia">' + menu + '</nav><div>' + contenido + glosario + '</div></div>';
  }

  function noEncontrado() {
    titulo("No encontrado");
    return '<div class="vacio"><strong>No encontramos esa página</strong><a href="#/">Volver al inicio</a></div>';
  }

  // ======================================================
  // RENDER Y RUTEO
  // ======================================================
  var observador = null;
  function render(mantenerScroll) {
    var r = parsearRuta();
    var vista = r.seg[0] || "inicio";
    var html, ancla = null, rutaNav = vista;

    if (vista === "inicio") html = vistaInicio();
    else if (vista === "analiticas") html = vistaAnaliticas(r.q);
    else if (vista === "analitica") { html = vistaFicha(r.seg[1]); ancla = r.seg[2]; }
    else if (vista === "parametros") html = vistaParametros(r.q);
    else if (vista === "parametro") html = vistaParametro(r.seg[1]);
    else if (vista === "comparativa") html = vistaComparativa();
    else if (vista === "referencia") { html = vistaReferencia(); ancla = r.seg[1]; }
    else html = noEncontrado();

    var foco = document.activeElement && document.activeElement.id;
    var pos = foco && document.activeElement.selectionStart;
    var scrollY = window.scrollY;
    $main.innerHTML = html;
    actualizarNav(rutaNav);
    conectarVista(vista);

    if (mantenerScroll) {
      window.scrollTo(0, scrollY);
      if (foco) { var el = document.getElementById(foco); if (el) { el.focus(); try { if (pos != null) el.setSelectionRange(pos, pos); } catch (e) {} } }
    } else if (ancla) {
      var dest = document.getElementById(ancla);
      if (dest) setTimeout(function () { dest.scrollIntoView(); }, 0);
    } else {
      window.scrollTo(0, 0);
    }
  }

  function conectarVista(vista) {
    if (observador) { observador.disconnect(); observador = null; }

    $main.querySelectorAll("[data-abrir-buscador]").forEach(function (b) { b.addEventListener("click", abrirBuscador); });

    if (vista === "analiticas") {
      $main.querySelectorAll("[data-filtro]").forEach(function (b) {
        b.addEventListener("click", function () { var c = {}; c[b.getAttribute("data-filtro")] = b.getAttribute("data-valor"); irAnaliticas(c); });
      });
      var t; var inp = document.getElementById("f-q");
      inp.addEventListener("input", function () { clearTimeout(t); t = setTimeout(function () { irAnaliticas({ q: inp.value }); }, 180); });
      ["grupo", "modo", "param"].forEach(function (k) {
        document.getElementById("f-" + k).addEventListener("change", function (e) { var c = {}; c[k] = e.target.value; irAnaliticas(c); });
      });
      $main.querySelectorAll("[data-limpiar]").forEach(function (b) {
        b.addEventListener("click", function () { history.replaceState(null, "", "#/analiticas"); render(); });
      });
    }

    if (vista === "parametros") {
      var t2; var pq = document.getElementById("p-q");
      pq.addEventListener("input", function () { clearTimeout(t2); t2 = setTimeout(function () { irParametros({ q: pq.value }); }, 180); });
      document.getElementById("p-orden").addEventListener("change", function (e) { irParametros({ orden: e.target.value }); });
    }

    if (vista === "comparativa") {
      $main.querySelectorAll("[data-modo]").forEach(function (b) {
        b.addEventListener("click", function () { compEstado.modo = b.getAttribute("data-modo"); render(true); });
      });
      document.getElementById("c-grupo").addEventListener("change", function (e) { compEstado.grupo = e.target.value; render(true); });
      $main.querySelectorAll("[data-col]").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-col"); var s = compEstado.cols || [];
          var i = s.indexOf(id); if (i >= 0) s.splice(i, 1); else s.push(id);
          compEstado.cols = s; render(true);
        });
      });
      var lim = $main.querySelector("[data-cols-limpiar]");
      if (lim) lim.addEventListener("click", function () { compEstado.cols = null; render(true); });
    }

    if (vista === "referencia") {
      var sal = document.getElementById("ref-saltar");
      sal.addEventListener("change", function () { var d = document.getElementById(sal.value); if (d) { history.replaceState(null, "", "#/referencia/" + sal.value); d.scrollIntoView(); } });
      var gq = document.getElementById("g-q");
      gq.addEventListener("input", function () {
        var v = norm(gq.value), vis = 0;
        document.querySelectorAll("#glosario-lista > div").forEach(function (d) {
          var ok = !v || d.getAttribute("data-txt").indexOf(v) >= 0; d.hidden = !ok; if (ok) vis++;
        });
        document.getElementById("glosario-vacio").hidden = vis > 0;
        document.getElementById("glosario-lista").hidden = vis === 0;
      });
    }

    // Índice lateral: marca la sección visible y desplaza sin cambiar de vista
    var links = $main.querySelectorAll("[data-ancla]");
    if (links.length) {
      links.forEach(function (l) {
        l.addEventListener("click", function (e) {
          var d = document.getElementById(l.getAttribute("data-ancla"));
          if (d) { e.preventDefault(); history.replaceState(null, "", l.getAttribute("href")); d.scrollIntoView({ behavior: "smooth" }); }
        });
      });
      if ("IntersectionObserver" in window) {
        observador = new IntersectionObserver(function (entradas) {
          entradas.forEach(function (en) {
            if (en.isIntersecting) {
              links.forEach(function (l) { l.classList.toggle("activo", l.getAttribute("data-ancla") === en.target.id); });
            }
          });
        }, { rootMargin: "-20% 0px -70% 0px" });
        links.forEach(function (l) { var d = document.getElementById(l.getAttribute("data-ancla")); if (d) observador.observe(d); });
      }
    }
  }

  // ======================================================
  // BUSCADOR GLOBAL
  // ======================================================
  var $bus = document.getElementById("buscador");
  var $busIn = document.getElementById("buscador-input");
  var $busRes = document.getElementById("buscador-resultados");
  var seleccion = 0;

  var INDICE = [];
  ORDEN.forEach(function (a) {
    INDICE.push({ tipo: "Analíticas", ico: ICO.analitica, titulo: a.nombre, sub: a.nombreUI + " · " + a.necesito, href: "#/analitica/" + a.id,
      txt: norm([a.nombre, a.nombreUI, a.necesito, a.descripcion].join(" ")), extra: norm(a.casos.join(" ")) });
  });
  P.forEach(function (p) {
    if (!analiticasDe(p.id).length && !p.nota) return;
    INDICE.push({ tipo: "Parámetros", ico: ICO.param, titulo: p.nombre, sub: p.descripcion + " · Por defecto: " + p.valor, href: "#/parametro/" + p.id,
      txt: norm(p.nombre), extra: norm(p.descripcion) });
  });
  R.forEach(function (g) {
    g.secciones.forEach(function (s) {
      var cuerpo = s.bloques.map(function (b) {
        return [b.txt || ""].concat(b.items ? b.items.map(function (i) { return Array.isArray(i) ? i.join(" ") : i; }) : [])
          .concat(b.filas ? b.filas.map(function (f) { return f.join(" "); }) : []).join(" ");
      }).join(" ");
      INDICE.push({ tipo: "Referencia", ico: ICO.libro, titulo: s.titulo, sub: g.grupo, href: "#/referencia/" + s.id, txt: norm(s.titulo), extra: norm(cuerpo) });
    });
  });
  GL.forEach(function (d) {
    INDICE.push({ tipo: "Glosario", ico: ICO.termino, titulo: d[0], sub: d[1], href: "#/referencia/glosario", txt: norm(d[0]), extra: norm(d[1]) });
  });

  function buscar(q) {
    var qn = norm(q.trim());
    if (!qn) return [];
    var palabras = qn.split(/\s+/);
    var res = [];
    INDICE.forEach(function (it) {
      var todo = it.txt + " " + it.extra;
      if (!palabras.every(function (w) { return todo.indexOf(w) >= 0; })) return;
      var pts = 0;
      if (it.txt.indexOf(qn) === 0) pts += 100;
      else if (it.txt.indexOf(qn) >= 0) pts += 60;
      palabras.forEach(function (w) { if (it.txt.indexOf(w) >= 0) pts += 10; });
      if (it.tipo === "Analíticas") pts += 5;
      if (it.tipo === "Parámetros") pts += 3;
      res.push({ it: it, pts: pts });
    });
    res.sort(function (a, b) { return b.pts - a.pts; });
    return res.slice(0, 30).map(function (r) { return r.it; });
  }

  function pintarResultados() {
    var q = $busIn.value;
    if (!q.trim()) {
      $busRes.innerHTML = '<div class="res-ayuda">Buscá por nombre en castellano o como figura en pantalla, por caso de uso (“cajero”, “contramano”) o por parámetro (“cooldown”).' +
        '<div class="chips">' + ["Cooldown", "Contramano", "Casco", "Velocidad", "Webhook", "FPS"].map(function (s) {
          return '<button class="chip" type="button" data-sugerencia="' + s + '">' + s + '</button>';
        }).join("") + '</div></div>';
      $busRes.querySelectorAll("[data-sugerencia]").forEach(function (b) {
        b.addEventListener("click", function () { $busIn.value = b.getAttribute("data-sugerencia"); pintarResultados(); $busIn.focus(); });
      });
      return;
    }
    var res = buscar(q);
    if (!res.length) { $busRes.innerHTML = '<div class="res-vacio">Sin resultados para “' + esc(q) + '”.</div>'; return; }
    seleccion = Math.min(seleccion, res.length - 1);
    var html = "", ultimo = "";
    var orden = ["Analíticas", "Parámetros", "Referencia", "Glosario"];
    var porTipo = {}; res.forEach(function (r) { (porTipo[r.tipo] = porTipo[r.tipo] || []).push(r); });
    var plano = [];
    orden.forEach(function (t) { (porTipo[t] || []).forEach(function (r) { plano.push(r); }); });
    plano.forEach(function (r, i) {
      if (r.tipo !== ultimo) { html += '<div class="res-grupo">' + r.tipo + '</div>'; ultimo = r.tipo; }
      html += '<a class="res' + (i === seleccion ? " sel" : "") + '" role="option" href="' + r.href + '" data-i="' + i + '"><span class="res__tipo">' + r.ico + '</span>' +
        '<span class="res__txt"><strong>' + resaltar(r.titulo, q) + '</strong><span>' + resaltar(r.sub, q) + '</span></span></a>';
    });
    $busRes.innerHTML = html;
    $busRes._plano = plano;
  }

  function abrirBuscador() {
    $bus.hidden = false; document.body.style.overflow = "hidden";
    $busIn.value = ""; seleccion = 0; pintarResultados();
    $busIn.focus();
  }
  function cerrarBuscador() { $bus.hidden = true; document.body.style.overflow = ""; }

  $busIn.addEventListener("input", function () { seleccion = 0; pintarResultados(); });
  $busIn.addEventListener("keydown", function (e) {
    var items = $busRes.querySelectorAll(".res");
    if (e.key === "ArrowDown") { e.preventDefault(); seleccion = Math.min(seleccion + 1, items.length - 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); seleccion = Math.max(seleccion - 1, 0); }
    else if (e.key === "Enter") { e.preventDefault(); if (items[seleccion]) { location.hash = items[seleccion].getAttribute("href"); cerrarBuscador(); } return; }
    else return;
    items.forEach(function (it, i) { it.classList.toggle("sel", i === seleccion); });
    if (items[seleccion]) items[seleccion].scrollIntoView({ block: "nearest" });
  });
  $busRes.addEventListener("click", function (e) { if (e.target.closest(".res")) cerrarBuscador(); });
  $bus.querySelectorAll("[data-cerrar]").forEach(function (b) { b.addEventListener("click", cerrarBuscador); });
  document.getElementById("abrir-buscador").addEventListener("click", abrirBuscador);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$bus.hidden) { cerrarBuscador(); return; }
    var escribiendo = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.key === "/" && !escribiendo) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault(); abrirBuscador();
    }
  });

  // ---------- Tema claro / oscuro ----------
  var $tema = document.getElementById("cambiar-tema");
  function etiquetaTema() {
    var oscuro = document.documentElement.getAttribute("data-tema") === "oscuro";
    $tema.setAttribute("aria-label", oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  }
  $tema.addEventListener("click", function () {
    var nuevo = document.documentElement.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
    document.documentElement.setAttribute("data-tema", nuevo);
    try { localStorage.setItem("uip-tema", nuevo); } catch (e) {}
    etiquetaTema();
  });
  etiquetaTema();

  window.addEventListener("hashchange", function () { render(); });
  render();
})();
