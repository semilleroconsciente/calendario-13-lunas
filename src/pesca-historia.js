/* ============================================================
   PESCA + HISTORIA — Calendario 13 Lunas (Penco)
   Apartado: Territorio > Pesca (btnFishing -> fishingDialog),
   pestanas: Pesca hoy | Historia.
   - Historia: la pesca de Penco / Golfo de Arauco a lo largo del
     tiempo, en 5 tiempos. Chips tocables cargan la especie en el
     formulario de la bitacora.
   Contenido estatico y local (sin red). Se edita aqui mismo, en
   HISTORIA_PESCA. Conecta con Mareas, Intermareal y guia Penco.
   ============================================================ */
(function () {
'use strict';

/* Datos dinamicos por territorio: data/territorios/<id>/historia/historia-pesca.json (ver territorio.js) */
function dynHistPesca() { try { var d = window.Territorio && window.Territorio.datos && window.Territorio.datos.historiaPesca; if (d) return d; } catch (e) {} return HISTORIA_PESCA; }

var $ = function (id) { return document.getElementById(id); };
function esc(s) {
  if (typeof escapeHtml === 'function') return escapeHtml(s);
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function fishChip(nombre) {
  return '<span class="chip su-3b6a3a" data-pez="' + esc(nombre) + '" title="Toca para cargarla en la bitácora">🎣 ' + esc(nombre) + '</span>';
}
function wireFishChips(scope) {
  if (!scope || !scope.querySelectorAll) return;
  scope.querySelectorAll('[data-pez]').forEach(function (el) {
    el.onclick = function () {
      try { switchPescaTab('hoy'); } catch (e) {}
      setTimeout(function () {
        var inp = $('fishLogSpecies');
        if (inp) { inp.value = el.getAttribute('data-pez'); try { inp.focus(); inp.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e2) {} }
      }, 60);
    };
  });
}

/* ---------- HISTORIA DE LA PESCA ----------
   Estructura espejo de HISTORIA_PENCO (penco-guia.js):
   intro + eras[{t, cuando, d}] + sp (chips tocables) + fuentes.
   Mismo render: tarjeta por periodo, fecha muted, descripción,
   chips que cargan la bitácora. */
var HISTORIA_PESCA = {
  intro: 'La pesca de Penco —<b>orilla, roquerío y golfo</b>— del <b>mar cretácico</b> a la <b>caleta artesanal de hoy</b>, en <b>10 periodos</b>. La historia completa vive aquí; toca una especie para cargarla en tu bitácora.',
  eras: [
    {
      t: '🪨 Tiempo profundo: basamento de Gondwana', cuando: 'Paleozoico (~300 Ma) · zócalo de la bahía',
      d: 'Antes de ser bahía, Penco era <b>fondo y borde de Gondwana</b>: filitas y granitoides que hoy forman los <b>roqueríos de Playa Negra, La Cata y Tumbes</b>. Sin mar interior todavía, pero ya está el piso rocoso donde después se afirmarán <b>corrales de piedra, varaderos y caletas</b>.',
      sp: ['Robalo', 'Lapa']
    },
    {
      t: '🦕 Mar de Quiriquina: el golfo originario', cuando: 'Cretácico Superior · Maastrichtiano (72–66 Ma)',
      d: 'Hace 70 millones de años <b>todo esto era mar profundo</b> (Formación Quiriquina: La Cata, Quiriquina). Nadaban el plesiosaurio <b>Aristonectes quiriquinensis (9 m)</b>, <b>mosasaurios</b>, tortugas <b>Osteopygis y Euclastes</b> y el ave <b>Neogaeornis wetzeli</b>, con <b>amonites gigantes y Neilo pencana —que lleva el nombre de Penco—</b>. El Golfo de Arauco de hoy es el nieto pequeño de ese mar.',
      sp: ['Congrio', 'Corvina', 'Jurel']
    },
    {
      t: '🌿 Selvas del carbón: delta sin bahía', cuando: 'Paleoceno–Eoceno (~60–40 Ma) · Formación Cosmito',
      d: 'El mar se retira y la costa es <b>delta pantanoso</b> (arenas y carbones de <b>Cosmito</b>). Ríos trenzados traen nutrientes al futuro golfo: se prepara la <b>despensa</b> que alimentará sardinas, jureles y merluzas millones de años después. El <b>primer carbón de la cuenca</b> duerme aquí.',
      sp: ['Pejerrey', 'Robalo']
    },
    {
      t: '❄️ Hielos y nacimiento de la bahía', cuando: 'Pleistoceno – Holoceno Medio (~2 Ma – 6.000 a.p.)',
      d: 'El <b>río Biobío desembocaba dentro de la Bahía de Concepción</b> y la transgresión Flandriana la inunda: se forman las <b>terrazas de 5 m y 2 m</b>, limos del Andalién y dunas. <b>Hualpén y Tumbes eran islas</b>, Quiriquina estaba antepuesta: un <b>mar interior abrigado</b>, ideal para aprender a navegar y calar redes. Nace el escenario de toda la pesca penqueña.',
      sp: ['Corvina', 'Lenguado', 'Pejerrey', 'Cochayuyo', 'Chorito']
    },
    {
      t: '🛶 Primeros navegantes: Complejo Talcahuano', cuando: 'Arcaico Medio–Tardío (7.000–2.000 a.p.) · 4.580 a.p. – 130 d.C.',
      d: 'Más de <b>30 conchales</b> rodean la bahía: <b>Bellavista 1 (>3.000 m²), Talcahuano 1, Playa Negra 9 aquí en Penco sur</b>. Pescadores <b>sedentarios</b> con <b>pesas de red acinturadas, anzuelo, corrales de piedra</b> y navegación a Quiriquina. Pesca de <b>jurel, sierra, merluza y róbalo</b>, caza de <b>lobo marino</b>, marisqueo de ostión, choro zapato, loco y lapa. Fechas: <b>La Trila 4.580, Bellavista 3.880–3.330 a.p.</b>',
      sp: ['Jurel', 'Sierra', 'Merluza común', 'Robalo', 'Corvina', 'Chorito', 'Lapa']
    },
    {
      t: '🏺 Pesca lafkenche: corrales y wampo', cuando: '130 d.C. – 1550 · Pitrén / El Vergel',
      d: 'Con la cerámica y la horticultura (<b>quinoa, papa, maíz</b>), la pesca se ordena por luna y estación: <b>corrales de piedra, anzuelo de hueso y red</b>, salida en <b>wampo</b> (canoa). <b>Corvina, robalo y pejerrey</b> en la orilla; <b>cochayuyo, luche y chorito</b> en el roquerío. Pesca de sustento con respeto estacional y trueque con el interior. Territorio <b>ayllarewe lafkenche</b> —gente del mar—.',
      sp: ['Corvina', 'Robalo', 'Pejerrey', 'Cochayuyo', 'Chorito', 'Lapa']
    },
    {
      t: '⛵ Colonia: puerto y despensa', cuando: '1550–1800 · Concepción en Penco + traslado 1751',
      d: 'Fundación de <b>Concepción en Penco (1550)</b>: la bahía se vuelve <b>puerto y despensa</b>. Pesca de orilla y bote pequeño para consumo local, pescado seco por trigo y papas con el interior. Aparece la <b>fiesta patronal</b> como marca pesquera. El <b>terremoto-maremoto de 1751</b> y el traslado al Valle de la Mocha vacían Penco por ~90 años: la pesca vuelve a ser solo de las <b>51 familias</b> que resisten.',
      sp: ['Corvina', 'Congrio', 'Sierra', 'Pejerrey', 'Jaiba mora']
    },
    {
      t: '⛏️ Siglo XIX: carbón, cobre y ballena', cuando: '1800–1900 · Minas 1843–1958 + ferrocarril 1889/1914',
      d: 'Minas de carbón y <b>fundición de cobre de Lirquén</b> traen <b>más bocas y más botes</b>: la pesca crece para alimentar a mineros y fundidores. En el Golfo faenan <b>balleneros</b>. Nacen las caletas como las conocemos: <b>Lirquén (~1850, pescadores y alfareros), Penco, Talcahuano</b>, con chalupas a remo y vela, espinel y trasmallo. El riel acelera el hielo y la salida.',
      sp: ['Sierra', 'Congrio', 'Jurel', 'Corvina', 'Lenguado', 'Erizo']
    },
    {
      t: '🏭 Siglo XX: puerto mayor, industria y vedas', cuando: '1900–2000 · Vipla, puerto Lirquén, Sernapesca',
      d: '<b>Lirquén puerto mayor</b> y la pesca industrial (jurel, merluza, sardina) cambian la escala del Golfo. La artesanal resiste con <b>bote a motor, cerco chico y buceo apnea</b> (piure, erizo, lapa). Llegan <b>vedas y tallas mínimas</b> (Sernapesca): merluza en septiembre, congrio en invierno, marea roja vigilada. En 1996 la <b>Ley de Caza protege</b> lobos y aves del borde. <b>Terremotos de 1939, 1960</b> golpean caletas y obligan a reconstruir.',
      sp: ['Jurel', 'Merluza común', 'Sierra', 'Congrio', 'Piure', 'Erizo', 'Chorito']
    },
    {
      t: '⚓ Hoy: caleta viva y pesca con medida', cuando: '2000 – actualidad · DP World + 27F + San Pedro 29-jun',
      d: 'La pesca artesanal de <b>Lirquén–Penco (caletas El Refugio y La Cata)</b> es patrimonio vivo: <b>amanecer y pleamar mandan</b>, la luna ordena la marea y el pique. Cada 29 de junio la <b>Fiesta de San Pedro</b> bendice los botes. El <b>27F (2010)</b> dañó caletas y borde y obligó a reconstruir. El desafío es pescar <b>lo justo</b>: respetar vedas y tallas, devolver hembras con huevos y cuidar el roquerío. Tu bitácora ayuda: anota marea, luna y carnada que funcionó.',
      sp: ['Corvina', 'Lenguado', 'Pejerrey', 'Robalo', 'Sierra', 'Jurel', 'Congrio', 'Merluza común']
    }
  ],
  fuentes: 'Fuentes: HISTORIA_PENCO (Quiriquina, bahía, conchales, caletas) · Bustos y Vergara 2004 (30 conchales) · Torres et al. 2007 (Playa Negra 9) · Fiesta de San Pedro 29-jun · Sernapesca vedas y tallas · SHOA mareas · saberes caleta Lirquén · catálogo Pesca e Intermareal de esta app.'
};

/* ---------- RENDER: HISTORIA ---------- */
function renderPescaHistoria() {
  var box = $('pescaHistoriaPanel');
  if (!box) return;
  var g = dynHistPesca();
  var html = '<p class="muted su-b6db47">' + g.intro + '</p>';
  html += g.eras.map(function (e, i) {
    return '<div class="menstrual-card" style="margin-top:10px' + (i === 0 ? ';border-color:var(--gold)' : '') + '">' +
      '<h4>' + esc(e.t) + '</h4>' +
      '<p class="muted su-2c4c6c">' + esc(e.cuando) + '</p>' +
      '<p class="su-afb724">' + e.d + '</p>' +
      '<div class="su-c158a9">' + e.sp.map(fishChip).join('') + '</div></div>';
  }).join('');
  html += '<p class="muted su-a953a7">' + esc(g.fuentes) + '</p>';
  box.innerHTML = html;
  wireFishChips(box);
}

/* ---------- TABS ---------- */
var pescaTab = 'hoy';
function switchPescaTab(t) {
  pescaTab = t;
  var tabs = { hoy: $('tabPescaHoy'), licencia: $('tabPescaLicencia'), historia: $('tabPescaHistoria') };
  Object.keys(tabs).forEach(function (k) { if (tabs[k]) tabs[k].classList.toggle('btn-accent', k === t); });
  var panels = { hoy: $('pescaHoyPanel'), licencia: $('pescaLicenciaPanel'), historia: $('pescaHistoriaPanel') };
  Object.keys(panels).forEach(function (k) { if (panels[k]) panels[k].classList.toggle('hidden', k !== t); });
  if (t === 'historia') renderPescaHistoria();
  if (t === 'licencia') renderFishLicense();
}

/* ---------- Mejora Pesca hoy: accesos ---------- */
function mejorarPescaHoy() {
  var todayBox = $('fishingTodayBox');
  if (todayBox && !$('pescaHoyPlus')) {
    var div = document.createElement('div');
    div.id = 'pescaHoyPlus';
    div.innerHTML = '<div class="dlg-actions su-8f9e27">' +
      '<button type="button" id="phoyGoLic" class="btn su-337714">🪪 Ver licencia</button>' +
      '<button type="button" id="phoyGoHist" class="btn su-337714">📜 Ver historia</button>' +
      '<button type="button" id="phoyGoForm" class="btn su-337714">📓 Ir a la bitácora</button></div>';
    todayBox.appendChild(div);
    var gl = $('phoyGoLic'); if (gl) gl.onclick = function () { switchPescaTab('licencia'); };
    var gh = $('phoyGoHist'); if (gh) gh.onclick = function () { switchPescaTab('historia'); };
    var gf = $('phoyGoForm');
    if (gf) gf.onclick = function () { try { var f = $('fishLogDate'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} };
  }
  try { renderFishLicenseBanner(); } catch (e) {}
}

/* ---------- LICENCIA: recordatorio local (privado) ---------- */
function getFishLicense() {
  try {
    var u = (typeof userData === 'function') ? userData() : null;
    if (!u) return {};
    if (!u.fishingLicense || typeof u.fishingLicense !== 'object') u.fishingLicense = {};
    return u.fishingLicense;
  } catch (e) { return {}; }
}
function fishLicenseDaysLeft(hasta) {
  try {
    if (!hasta) return null;
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    var fin = new Date(hasta + 'T00:00:00');
    if (isNaN(fin.getTime())) return null;
    return Math.round((fin - hoy) / 86400000);
  } catch (e) { return null; }
}
function renderFishLicenseBanner() {
  var banner = $('fishLicBanner');
  if (!banner) return;
  var lic = getFishLicense();
  if (!lic.hasta) { banner.innerHTML = '⚠️ Aún no registras tu licencia abajo. Guárdala para recordar el vencimiento.'; return; }
  var dias = fishLicenseDaysLeft(lic.hasta);
  if (dias === null) { banner.innerHTML = '🪪 Licencia registrada hasta ' + esc(lic.hasta); return; }
  if (dias < 0) banner.innerHTML = '🔴 Licencia vencida hace ' + Math.abs(dias) + ' días (' + esc(lic.hasta) + '). Renuévala en sernapesca.cl antes de salir.';
  else if (dias <= 15) banner.innerHTML = '🟡 Tu licencia vence en ' + dias + ' días (' + esc(lic.hasta) + '). Renueva con tiempo.';
  else banner.innerHTML = '🟢 Licencia vigente por ' + dias + ' días más (hasta ' + esc(lic.hasta) + '). Llévala + cédula.';
}
function renderFishLicense() {
  try { renderFishLicenseBanner(); } catch (e) {}
  var estado = $('fishLicEstado');
  var lic = getFishLicense();
  var tipo = $('fishLicTipo'), hasta = $('fishLicHasta'), folio = $('fishLicFolio'), nota = $('fishLicNota');
  if (tipo && lic.tipo && !tipo.value) tipo.value = lic.tipo;
  if (hasta && lic.hasta && !hasta.value) hasta.value = lic.hasta;
  if (folio && lic.folio && !folio.value) folio.value = lic.folio;
  if (nota && lic.nota && !nota.value) nota.value = lic.nota;
  if (!estado) return;
  if (!lic.hasta && !lic.tipo && !lic.folio) { estado.textContent = 'Sin licencia guardada aún.'; return; }
  var dias = fishLicenseDaysLeft(lic.hasta);
  var txt = '🪪 ' + (lic.tipo || 'Licencia') + (lic.folio ? ' · folio ' + lic.folio : '') + (lic.hasta ? ' · hasta ' + lic.hasta : '');
  if (dias !== null) txt += dias < 0 ? ' · vencida' : ' · ' + dias + ' días restantes';
  estado.textContent = txt;
}
function setupFishLicense() {
  var save = $('fishLicSave');
  if (save && !save.dataset.w) {
    save.dataset.w = '1';
    save.onclick = function () {
      var lic = getFishLicense();
      var tipo = $('fishLicTipo'), hasta = $('fishLicHasta'), folio = $('fishLicFolio'), nota = $('fishLicNota');
      lic.tipo = tipo ? tipo.value : '';
      lic.hasta = hasta ? hasta.value : '';
      lic.folio = folio ? String(folio.value || '').trim().slice(0, 20) : '';
      lic.nota = nota ? String(nota.value || '').trim().slice(0, 60) : '';
      try { if (typeof scheduleSave === 'function') scheduleSave('Licencia guardada ✓'); } catch (e) {}
      renderFishLicense();
      try { alert('🪪 Licencia guardada (solo en este dispositivo).'); } catch (e) {}
    };
  }
  var clear = $('fishLicClear');
  if (clear && !clear.dataset.w) {
    clear.dataset.w = '1';
    clear.onclick = function () {
      if (!confirm('¿Borrar tu recordatorio de licencia?')) return;
      try {
        var u = userData(); u.fishingLicense = {};
        if (typeof scheduleSave === 'function') scheduleSave();
      } catch (e) {}
      var ids = ['fishLicTipo', 'fishLicHasta', 'fishLicFolio', 'fishLicNota'];
      ids.forEach(function (id) { var el = $(id); if (el) el.value = ''; });
      renderFishLicense();
    };
  }
  var open = $('fishLicOpenSernapesca');
  if (open && !open.dataset.w) {
    open.dataset.w = '1';
    open.onclick = function () { try { window.open('https://www.sernapesca.cl/pesca-recreativa/', '_blank', 'noopener'); } catch (e) {} };
  }
  var vedas = $('fishLicGoVedas');
  if (vedas && !vedas.dataset.w) {
    vedas.dataset.w = '1';
    vedas.onclick = function () { try { switchPescaTab('hoy'); } catch (e) {} setTimeout(function () { try { var s = $('fishingSpeciesBox'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e2) {} }, 80); };
  }
}

function setupPescaHistoria() {
  if (!$('fishingDialog') || !$('tabPescaHistoria') || !$('tabPescaLicencia')) {
    window._phistRetry = (window._phistRetry || 0) + 1;
    if (window._phistRetry < 60) setTimeout(setupPescaHistoria, 500);
    return;
  }
  try {
    var btn = $('btnFishing');
    if (btn && btn.dataset && btn.dataset.keywords && btn.dataset.keywords.indexOf('licencia') < 0)
      btn.dataset.keywords += ' historia pesca caleta lirqen san pedro wampo corral ballena carbon veda merluza jurel sierra congrio origen lafkenche licencia permiso sernapesca rpa artesanal recreativa folio vigencia multa capitania';
  } catch (e) {}
  var tH = $('tabPescaHoy'), tL = $('tabPescaLicencia'), tS = $('tabPescaHistoria');
  if (tH && !tH.dataset.w) { tH.dataset.w = '1'; tH.onclick = function () { switchPescaTab('hoy'); }; }
  if (tL && !tL.dataset.w) { tL.dataset.w = '1'; tL.onclick = function () { switchPescaTab('licencia'); }; }
  if (tS && !tS.dataset.w) { tS.dataset.w = '1'; tS.onclick = function () { switchPescaTab('historia'); }; }
  try {
    if (typeof renderFishingDialog === 'function' && !window._pescaWrapped) {
      window._pescaWrapped = true;
      var orig = renderFishingDialog;
      renderFishingDialog = function () {
        var r = orig.apply(this, arguments);
        try { mejorarPescaHoy(); } catch (e) {}
        try { setupFishLicense(); } catch (e3) {}
        try { if (pescaTab === 'historia') renderPescaHistoria(); } catch (e2) {}
        try { if (pescaTab === 'licencia') renderFishLicense(); } catch (e4) {}
        return r;
      };
    }
  } catch (e) {}
  var b = $('btnFishing');
  if (b && !b.dataset.phistW) {
    b.dataset.phistW = '1';
    b.addEventListener('click', function () { try { switchPescaTab('hoy'); } catch (e) {} try { setupFishLicense(); renderFishLicenseBanner(); } catch (e2) {} });
  }
  try { renderPescaHistoria(); } catch (e) {}
  try { setupFishLicense(); renderFishLicenseBanner(); } catch (e2) {}
}

window.PescaHistoria = { tab: switchPescaTab, renderHistoria: renderPescaHistoria };
try { Object.defineProperties(window.PescaHistoria, { historia: { get: dynHistPesca } }); }
catch (e) { window.PescaHistoria.historia = HISTORIA_PESCA; }
try { document.addEventListener('territorio:listo', function () { try { renderPescaHistoria(); } catch (e) {} }); } catch (e2) {}
setTimeout(setupPescaHistoria, 600);

})();
