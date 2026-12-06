/* ============================================================
   PAREJA Y VÍNCULOS — Calendario 13 Lunas (Penco · Bío-Bío)
   Sección completa: 💞 Relaciones de pareja
   Botones (grupo hogar, sub "pareja"):
     btnParejaGuia, btnParejaHablar, btnParejaAcuerdos,
     btnParejaIntimidad, btnParejaProyectos, btnParejaBitacora
   - Diálogo parejaDialog con 6 pestañas:
       1) 🧭 Guía (qué es pareja sana, 5 pilares, mitos, mapa lunar)
       2) 🗣️ Hablar (CNV, escucha, frases, ritual semanal, reparación)
       3) 🧰 Acuerdos (conflictos, pausa, acta, plata, celos, límites)
       4) 🔥 Intimidad (deseo, consentimiento, ciclo/edad, cercanía)
       5) 🏡 Proyectos (plata, casa, hijos o no, plan 1 luna)
       6) 📓 Espacio (chequeo semanal, metas, diario, actas, ritual)
   - Seguridad primero: tarjeta de alerta + 1455 / 149 / 133 / *4141.
     No es terapia: deriva a CESFAM, matrona, SERNAMEG, mediación.
   - Todo local y privado por usuario: userData().pareja
     { checks:{}, metas:[], diario:[], actas:[] }
   - 100% offline. Lenguaje claro, sin morbo, con respeto y cuidado.
     Vale para pololeo, convivencia, matrimonio, parejas jóvenes,
     adultas y mayores, hetero y LGBTQ+, a distancia o bajo un techo.
   ============================================================ */
(function () {
'use strict';

var $ = function (id) { return document.getElementById(id); };
function esc(s) {
  if (typeof escapeHtml === 'function') return escapeHtml(s);
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function clean(s, n) {
  if (typeof sanitizeText === 'function') return sanitizeText(s, n);
  return String(s == null ? '' : s).slice(0, n || 300);
}
function uid(p) { return (p || 'x') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function todayKey() {
  try { return cal.fmtKey.format(new Date()); } catch (e) {
    var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
}
function store() {
  try {
    var u = (typeof userData === 'function') ? userData() : null;
    if (!u) return { checks: {}, metas: [], diario: [], actas: [] };
    if (!u.pareja) u.pareja = { checks: {}, metas: [], diario: [], actas: [] };
    var r = u.pareja;
    if (!r.checks || Array.isArray(r.checks)) r.checks = {};
    if (!Array.isArray(r.metas)) r.metas = [];
    if (!Array.isArray(r.diario)) r.diario = [];
    if (!Array.isArray(r.actas)) r.actas = [];
    return r;
  } catch (e) { return { checks: {}, metas: [], diario: [], actas: [] }; }
}
function save(msg) {
  try { if (typeof scheduleSave === 'function') scheduleSave(msg || 'Guardado OK'); } catch (e) {}
}
async function share(title, text) {
  try {
    if (typeof shareText === 'function') return await shareText(title, text, null);
    if (navigator.share) return await navigator.share({ title: title, text: text });
    await navigator.clipboard.writeText(title + '\n' + text);
    alert('Copiado al portapapeles');
  } catch (e) { try { alert(text); } catch (e2) {} }
}
function addKw(id, extra) {
  try { var b = $(id); if (b && b.dataset && b.dataset.keywords && b.dataset.keywords.indexOf(extra.split(' ')[0]) < 0) b.dataset.keywords += ' ' + extra; } catch (e) {}
}
function openDlg(id) { var d = $(id); if (d && d.showModal) { try { if (!d.open) d.showModal(); } catch (e) { try { d.showModal(); } catch (e2) {} } } }
function gotoBtn(id) { try { var x = $(id); if (x) x.click(); } catch (e) {} }
function lunaDeHoy() {
  try {
    if (typeof lunaMapForKey === 'function') { var r = lunaMapForKey(todayKey()); if (r && r.luna !== 'dft') return { luna: r.luna, dia: r.diaN }; }
  } catch (e) {}
  return null;
}

/* ---------------- DATOS ---------------- */
var SOS_HTML = '<div class="si-card su-7266f7"><h4>🛟 Seguridad primero — no es “problema de pareja”, es riesgo</h4>' +
  '<p class="su-6cb285">Si hay <b>miedo, gritos que escalan, empujones, control (revisa tu celu, te aísla, decide tu plata o tu ropa), te apura sexualmente o amenaza</b>, no lo trabajes con ejercicios: <b>busca ayuda fuera</b>.</p>' +
  '<p class="su-6cb285">🚓 <b>133</b> Carabineros (peligro ahora) · 📞 <b>149</b> Fono Familia 24 h · 🟣 <b>1455</b> SERNAMEG (lun-dom 8–24 h, WhatsApp <b>+56 9 9700 7000</b>) · 🚑 <b>131</b> SAMU · <b>*4141</b> prevención suicidio 24 h · 🏥 CESFAM Penco / Lirquén.</p>' +
  '<p class="su-6cb285">💡 Plan de salida: pieza con salida, copia de llaves y papeles con alguien de confianza, plata aparte, mensaje código (“¿me prestas azúcar?”). Documenta con fecha y fotos si es seguro. En esta app nada se envía: todo queda en tu dispositivo.</p></div>';

var PILARES = [
  { n: 'Respeto (el no vale siempre)', ico: '✋', txt: 'Cada quien decide sobre su cuerpo, su celu, su plata y sus amistades. Un “no” —sexual, social o económico— no se negocia ni se castiga con silencio, gritos o pena. Respeto también es no revisar bolsillos ni mensajes.' },
  { n: 'Cuidado mutuo (no sacrificio)', ico: '💛', txt: 'Cuidar no es aguantar todo ni anularse: es turnarse. Quien está mejor sostiene al otro hoy; mañana se devuelve. Si siempre sostiene la misma persona, el acuerdo está cojo: se renegocia.' },
  { n: 'Palabra clara (decir a tiempo)', ico: '🗣️', txt: 'Pedir antes de explotar, decir lo que molesta en chico, agradecer en voz alta. Las parejas que duran no pelean menos: reparan más rápido y mejor.' },
  { n: 'Equipo económico (plata visible)', ico: '🤝', txt: 'Sueldos, deudas, gastos y metas sobre la mesa. Nadie pide permiso para lo básico; los gastos grandes se acuerdan. La violencia económica (quitarte plata, endeudarte, prohibirte trabajar) también es violencia: 1455 / 149.' },
  { n: 'Proyecto compartido (misma canoa)', ico: '🛶', txt: 'Casa, hijos o no, trabajo, territorio, vejez: conversado y escrito. Pueden querer distinto en algo y seguir juntos si el rumbo grueso coincide y se respeta.' }
];

var MITOS = '• “Si hay amor, todo se aguanta” → el amor no quita el daño: lo que duele repetido se conversa o se termina, no se aguanta.<br>' +
  '• “Los celos son amor” → los celos son miedo; el control no es cuidado. Acordar (avisar, horarios) sí; revisar, prohibir o seguir, no.<br>' +
  '• “Mi pareja me completa” → te acompaña, no te completa: amistades, oficio y familia propia te sostienen también.<br>' +
  '• “Convivir / casarse lo arregla” → la convivencia amplifica lo que ya hay: primero acuerdos, después firma o mudanza.<br>' +
  '• “Terapia es para cuando ya murió” → pedir ayuda temprano (CESFAM, consejería, mediación) salva más vínculos que el orgullo.';

var MAPA_LUNA = [
  { n: 'Días 1–7 · Aterrizar', ico: '🌑', txt: 'Chequeo semanal (pestaña Espacio): ¿cómo estamos del 1 al 5? Una conversa corta: 1 gratitud + 1 pedido chico. Sin decisiones grandes.' },
  { n: 'Días 8–14 · Hablar', ico: '🌒', txt: 'Ventana para el tema pendiente: usa la frase CNV escrita + silla de escucha (20 min). Un tema por vez.' },
  { n: 'Días 15–21 · Acordar y gozar', ico: '🌕', txt: 'Sella 1–2 acuerdos chicos + 1 panorama de disfrute (mate, caminata, mar, baile). La luna llena alumbra: lean el acuerdo en voz alta.' },
  { n: 'Días 22–28 · Revisar y soltar', ico: '🌘', txt: '¿Se cumplió? Si sí: agradecer y cerrar. Si no: ajustar sin rencor o subir un peldaño (mediación, ayuda). Soltar el resto: no rumiar.' }
];

var CNV = [
  { n: '1 · Observo (cámara)', ico: '📷', txt: 'Hecho sin adjetivo: “llegaste 1 hora tarde sin avisar el martes” en vez de “nunca te importo”. Fecha + conducta observable.' },
  { n: '2 · Siento (yo)', ico: '💛', txt: '“Me sentí preocupada y con rabia” en vez de “me tienes chata”. Habla de ti: tu sentir no se discute.' },
  { n: '3 · Necesito (valor)', ico: '🌱', txt: '“Necesito saber para organizar la comida y no angustiarme”. Necesidad legítima y compartible.' },
  { n: '4 · Pido (concreto)', ico: '🤲', txt: '“¿Puedes avisarme antes de las 19:00 si vienes tarde? Lo revisamos en 2 semanas”. Un pedido, medible, con fecha.' }
];
var CNV_ERRORES = '❌ “Siempre / nunca” → ✅ “el martes / esta semana”. ❌ “Tienes que…” → ✅ “¿podrías…?”. ❌ 5 temas juntos → ✅ 1 tema. ❌ hablar cansados o con copas → ✅ hablar de día y sobrios. ❌ callarse meses → ✅ pedir a la semana.';

var ESCUCHA = [
  'Dos sillas frente a frente, 3 min por turno, celu en otra pieza. Quien habla usa su frase CNV; quien escucha solo escucha (sin interrumpir, sin cara de juicio).',
  'Quien escuchó repite: “lo que te escuché es…”. Quien habló confirma o corrige. No se debate todavía: primero entender.',
  'Cambio de silla y los mismos pasos. Recién al final: ¿qué sí podemos acordar esta semana? 1–2 acuerdos chicos + fecha de revisión.',
  'Cierre físico amable (mano, abrazo, mate): el vínculo sigue aunque el tema duela. Si escala (gritos, portazos): pausa pactada de 30 min y se retoma.'
];

var REPARACION = [
  { n: 'Pausa que cuida', ico: '⏸️', txt: 'Señal acordada (“pausa”) + hora de retorno (“volvemos a las 20:30”). En la pausa: caminar, respirar 4-6, agua. Nada de portazos ni castigo de días.' },
  { n: 'Responsabilidad sin “pero”', ico: '🪞', txt: '“Te grité y te asusté: estuvo mal, lo siento” abre. “Lo siento pero tú…” cierra. Nombra el daño concreto, no el carácter.' },
  { n: 'Pregunta de oro', ico: '🔑', txt: '“¿Qué necesitas ahora para sentirte mejor: disculpa, cambio concreto, abrazo o tiempo?”. Haz lo que diga (si es sano) y anótalo.' },
  { n: 'Seguimiento', ico: '📓', txt: 'A los 7 días: ¿se cumplió el cambio? Si sí, se agradece en voz alta. Si no, se ajusta. Tres caídas iguales = pedir ayuda externa.' }
];

var ACUERDOS_BASE = [
  { n: 'Tareas visibles', ico: '🧹', txt: 'Lista semanal: cocinar, aseo, compras, cuentas, cuidado (hijos/mayores/mascotas). Turnos por escrito en la puerta del refri. Revisión cada luna: lo que carga siempre a la misma persona se reparte.' },
  { n: 'Plata sin secretos', ico: '💰', txt: 'Base 50-30-20 adaptada: 50% necesario (casa, comida, pasajes), 30% compartido flexible, 20% ahorro/deuda. Fondo común con aportes proporcionales al ingreso + plata personal intocable para cada quien. Deudas nuevas y préstamos a familia: se acuerdan antes.' },
  { n: 'Celos, redes y salidas', ico: '📱', txt: 'Acordar (avisar hora, contestar si hay cambio de planes) sí; revisar celu, claves, prohibir amistades o seguir, no. Si los celos duelen semanal: es tema de confianza a trabajar (con ayuda), no de control a imponer.' },
  { n: 'Familias de origen', ico: '🏠', txt: 'Visitas, opiniones y ayudas con límite: “los domingos con tu familia, los sábados con la mía” o el ritmo que les sirva. Nadie insulta a la familia del otro; los problemas de a dos se resuelven de a dos (después se informa).' },
  { n: 'Discutir sin dañar', ico: '🤝', txt: 'Reglas de oro: nada de garabatos, amenazas, tirar cosas, encerrar, quitar plata o castigar con sexo/silencio. Si aparece: pausa + ayuda (ver 🛟 Seguridad y 🟣 Violencia del calendario). Tres cruces de la línea = ayuda profesional obligatoria.' },
  { n: 'Cómo terminar sin destruirse', ico: '🌅', txt: 'Terminar también puede ser un acto de cuidado. Si se acaba: hablar de frente, repartir justo (inventario + deudas + arriendo), no usar hijos/mascotas de rehenes, duelo acompañado (🕊️ Duelo). Si hay miedo o control, terminar con apoyo externo (1455/149).' }
];

var INTIMIDAD = [
  { n: 'Consentimiento entusiasta', ico: '✋', txt: 'Sí libre, informado, entusiasta y reversible: se puede parar cuando sea, incluso empezado. El silencio, el miedo o “por no pelear” no es sí. Alcohol/drogas nublan el sí: mejor esperar.' },
  { n: 'Deseo distinto es normal', ico: '🌊', txt: 'Casi ninguna pareja desea igual siempre: estrés, ciclo, climaterio, cansancio, remedios y crianza lo mueven. Hablar fuera de la cama (“¿qué te gusta ahora? ¿qué ritmo?”) vale más que insistir dentro.' },
  { n: 'Cuerpo real, placer real', ico: '💛', txt: 'Sequedad, dolor, erección irregular o bajo deseo tienen solución médica muchas veces: lubricante base agua, hidratantes, control hormonal (ver 🌸 Ciclo / 🔥 Climaterio), menos alcohol, dormir. Dolor que impide, sangrado con roce o cambios bruscos: consulta con matrona/médico.' },
  { n: 'Cercanía sin cama', ico: '🤲', txt: 'Piel diaria no sexual (mano, abrazo de 20 segundos, masaje de pies), risa, panorama juntos, gratitud dicha en voz alta. La intimidad se riega entre lunes y viernes, no solo el sábado.' },
  { n: 'Hablar de sexo sin vergüenza', ico: '🗣️', txt: 'Guion simple: “me gusta cuando… / me incomoda cuando… / me gustaría probar… / necesito más… (tiempo, juego previo, lubricación)”. Una cosa por vez, fuera de la cama, sin burla. El porno no es manual: ficción sin cuidado ni consentimiento.' },
  { n: 'Anticoncepción y salud', ico: '🩺', txt: 'Decisión de a dos con consejería: preservativo + método de largo plazo (DIU, implante) según matrona; ITS se testean ante nueva pareja o riesgo. Si buscan o evitan embarazo: 🌱 Fertilidad del calendario + control matrona. Nunca pinchar ni romper preservativo: es violencia.' }
];

var PROYECTOS = [
  { n: 'Mapa a 1 luna', ico: '🗺️', txt: 'Una hoja: ¿dónde estamos? (plata, casa, trabajo, salud) → ¿a dónde vamos en 28 días? (1 meta compartida) → ¿quién hace qué y cuándo? Ej: “juntar 80 lucas + cotizar arriendo en Lirquén + hora CESFAM”.' },
  { n: 'Casa: convivir o no (todavía)', ico: '🏠', txt: 'Antes de juntarse: gastos 50-30-20 por escrito, tareas, visitas, reglas de ruido y orden, fecha de revisión a 3 meses. Arriendo ≤30% del ingreso conjunto. Mudanza por minga sale barata y junta gente. Si hay tsunami/riesgo: revisa 🌊🚨 Evacuación.' },
  { n: 'Hijos: decidir con datos', ico: '👶', txt: 'Tener o no tener: ambas son decisiones válidas. Si van: conversen plata, red de apoyo (¿quién cuida?), salud (controles, 🤰 1000 días) y reparto antes del parto. Si no van: planifiquen con matrona, sin culpa ni presión familiar.' },
  { n: 'Trabajo y territorio', ico: '🌱', txt: 'Turnos que calcen con la vida (no solo con el sueldo), 1 oficio en común si quieren (huerta, feria, trueque, oficio), 1 día de descanso real. Si uno migra o estudia fuera: acuerdo de distancia (visitas, plata, fecha de retorno).' },
  { n: 'Cuidar a los de al lado', ico: '🫂', txt: 'Hijos, padres mayores, nietos: quién cuida qué días, qué se paga, relevo escrito. Cuidar 24/7 sin relevo enferma: CESFAM/Municipalidad tienen apoyos. Ver 🦉 Vejez y 🧒 Crianza del calendario.' },
  { n: 'Celebrar y agradecer', ico: '🎉', txt: 'Aniversario, “día 28” mensual, logros chicos: la pareja que celebra dura más. Cumpleaños y fechas: 🎂 Cumpleaños del calendario avisa. Una foto y una línea por luna = memoria del vínculo.' }
];

var CHEQUEO_ITEMS = [
  { id: 'hablar', n: 'Hablamos a tiempo', txt: 'Pedimos y escuchamos sin explotar ni callar semanas.' },
  { id: 'reparto', n: 'Reparto justo', txt: 'Tareas, plata y cuidados cargan parejo (nadie siempre da).' },
  { id: 'respeto', n: 'Respeto y confianza', txt: 'Sin gritos, control, revisadas ni miedo. Me siento segura/o.' },
  { id: 'cercania', n: 'Cercanía y cariño', txt: 'Piel, risa, panorama o gratitud esta semana.' },
  { id: 'equipo', n: 'Equipo y proyecto', txt: 'Sabemos a qué vamos esta luna y quién hace qué.' }
];

var EMOS = ['alegría', 'cariño', 'tranquilidad', 'motivación', 'orgullo', 'tristeza', 'rabia', 'miedo', 'ansiedad', 'culpa', 'soledad', 'cansancio'];

/* ---------------- DIÁLOGO ---------------- */
var TAB_IDS = ['Guia', 'Hablar', 'Acuerdos', 'Intimidad', 'Proyectos', 'Espacio'];

function buildDialog() {
  var old = $('parejaDialog');
  if (old) old.remove();
  var d = document.createElement('dialog');
  d.id = 'parejaDialog';

  var pilaresHTML = PILARES.map(function (c) {
    return '<div class="si-card"><h4>' + c.ico + ' ' + esc(c.n) + '</h4><p>' + esc(c.txt) + '</p></div>';
  }).join('');
  var mapaHTML = MAPA_LUNA.map(function (c) {
    return '<div class="si-card"><h4>' + c.ico + ' ' + esc(c.n) + '</h4><p>' + esc(c.txt) + '</p></div>';
  }).join('');
  var cnvHTML = CNV.map(function (c) {
    return '<div class="si-card"><h4>' + c.ico + ' ' + esc(c.n) + '</h4><p>' + esc(c.txt) + '</p></div>';
  }).join('');
  var escuchaHTML = ESCUCHA.map(function (t, i) {
    return '<div class="si-card"><h4>Paso ' + (i + 1) + '</h4><p>' + esc(t) + '</p></div>';
  }).join('');
  var repHTML = REPARACION.map(function (c) {
    return '<div class="si-card"><h4>' + c.ico + ' ' + esc(c.n) + '</h4><p>' + esc(c.txt) + '</p></div>';
  }).join('');
  var acuHTML = ACUERDOS_BASE.map(function (c) {
    return '<div class="si-card"><h4>' + c.ico + ' ' + esc(c.n) + '</h4><p>' + esc(c.txt) + '</p></div>';
  }).join('');
  var intHTML = INTIMIDAD.map(function (c) {
    return '<div class="si-card"><h4>' + c.ico + ' ' + esc(c.n) + '</h4><p>' + esc(c.txt) + '</p></div>';
  }).join('');
  var proyHTML = PROYECTOS.map(function (c) {
    return '<div class="si-card"><h4>' + c.ico + ' ' + esc(c.n) + '</h4><p>' + esc(c.txt) + '</p></div>';
  }).join('');

  d.innerHTML =
    '<form method="dialog">' +
    '<div class="dlg-actions su-d2d053">' +
      '<h3 class="su-ee0cfe">💞 Pareja y Vínculos — guía + herramientas</h3>' +
      '<button type="button" data-close class="btn btn-icon" title="Cerrar">✕</button></div>' +
    '<p class="muted su-77e2fe">Para construir o cuidar una relación sana: <b>hablar, acordar y reparar</b>. Vale para pololeo, convivencia y matrimonio. Todo <b>privado y local</b>. <b>Educativo: no reemplaza terapia, matrona, médico ni denuncia.</b></p>' +
    '<div class="timer-tabs su-761d3a" role="tablist" aria-label="Secciones de pareja">' +
      '<button type="button" id="tabParejaGuia" class="btn btn-accent su-30e741" role="tab" aria-selected="true">🧭 Guía</button>' +
      '<button type="button" id="tabParejaHablar" class="btn su-30e741" role="tab" aria-selected="false">🗣️ Hablar</button>' +
      '<button type="button" id="tabParejaAcuerdos" class="btn su-30e741" role="tab" aria-selected="false">🧰 Acuerdos</button>' +
      '<button type="button" id="tabParejaIntimidad" class="btn su-30e741" role="tab" aria-selected="false">🔥 Intimidad</button>' +
      '<button type="button" id="tabParejaProyectos" class="btn su-30e741" role="tab" aria-selected="false">🏡 Proyectos</button>' +
      '<button type="button" id="tabParejaEspacio" class="btn su-30e741" role="tab" aria-selected="false">📓 Espacio</button>' +
    '</div>' +

    /* GUIA */
    '<div id="parGuia">' + SOS_HTML +
      '<div class="si-card"><h4>🧭 ¿Qué hace sana a una pareja?</h4><p>No es no pelear: es <b>pelear limpio y reparar rápido</b>. Si la mayoría de las semanas hay respeto, cuidado, palabra clara, plata visible y rumbo compartido, el vínculo crece. Si la mayoría hay miedo, control o desprecio, el vínculo se enferma: se conversa una vez, se pide ayuda, y si no cambia, se termina con apoyo.</p></div>' +
      '<div class="help-grid su-da12f2">' + pilaresHTML + '</div>' +
      '<div class="si-card"><h4>🌙 Tu ritmo de luna (28 días)</h4><p>Una relación se cuida por luna, no por año. Marca tu ritmo abajo y vuelve cada luna llena a revisar.</p></div>' +
      '<div class="help-grid su-da12f2">' + mapaHTML + '</div>' +
      '<div class="si-card"><h4>🧯 Mitos que dañan</h4><p>' + MITOS + '</p></div>' +
      '<div class="si-card"><h4>🚦 Semáforo rápido (hoy)</h4><p><b>🟢 Verde:</b> me siento libre, cuidada/o y escuchada/o. <b>🟡 Amarillo:</b> un tema se repite 3+ semanas, dormimos mal, hay frialdad o peleas chicas diarias → usa 🗣️ Hablar + 🧰 Acuerdos esta luna. <b>🔴 Rojo:</b> miedo, gritos, empujones, control, sexo forzado, amenazas, quita de plata → ve a 🛟 Seguridad + 🟣 Violencia del calendario <b>hoy</b>.</p>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parGoEspacio1">📓 Hacer mi chequeo semanal</button>' +
      '<button type="button" class="btn su-337714" id="parGoViolence">🟣 Abrir Violencia (ayuda)</button></div></div>' +
    '</div>' +

    /* HABLAR */
    '<div id="parHablar" class="hidden">' +
      '<div class="si-card"><h4>🗣️ La frase que abre (CNV en 4 pasos)</h4><p>Escribe tu frase antes de hablar. Llévala en el celu o en papel: con emoción, la memoria falla.</p>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parCopyCNV">📋 Copiar plantilla</button></div>' +
      '<p class="muted">“El [fecha], cuando [hecho concreto], me sentí [sentir] porque necesito [necesidad]. ¿Podrías [pedido concreto y medible]? Lo revisamos el [fecha].”</p></div>' +
      '<div class="help-grid su-da12f2">' + cnvHTML + '</div>' +
      '<div class="si-card"><h4>🧹 Limpia tu frase</h4><p>' + esc(CNV_ERRORES) + '</p></div>' +
      '<div class="si-card"><h4>🪑 La silla de la escucha (20 min)</h4><p>El 80% de las peleas eternas son por no sentirse escuchado, no por el tema.</p></div>' +
      '<div class="help-grid su-da12f2">' + escuchaHTML + '</div>' +
      '<div class="si-card"><h4>🧰 Reparar después de meter la pata</h4><p>Pedir perdón bien vale más que mil regalos.</p></div>' +
      '<div class="help-grid su-da12f2">' + repHTML + '</div>' +
      '<div class="si-card"><h4>🗓️ Ritual semanal (20 min, mismo día)</h4><p>1) 3 gratitudes cada uno (“gracias por…”). 2) Un tema pendiente con frase CNV. 3) Un panorama de la semana. 4) Cierre amable. Sin pantallas. Si un tema necesita más de 20 min: se agenda, no se estira.</p>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parGoConvivHablar">🗣️ Ver Conversar + acta (vecinal, sirve igual)</button></div></div>' +
    '</div>' +

    /* ACUERDOS */
    '<div id="parAcuerdos" class="hidden">' +
      '<div class="si-card"><h4>🧰 Acuerdos que sostienen (escríbelos)</h4><p>Lo hablado se olvida; lo escrito se revisa. Guarda tu acta abajo en 📓 Espacio o en papel en la casa.</p>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parCopyActa">📋 Copiar plantilla de acta</button></div></div>' +
      '<div class="help-grid su-da12f2">' + acuHTML + '</div>' +
      '<div class="si-card"><h4>⏸️ Regla de la pausa</h4><p>Si sube la voz, late rápido el corazón o aparecen ganas de insultar/romper: <b>pausa pactada</b> (“pausa, volvemos 20:30”), cada quien a su rincón a calmarse, y se retoma a la hora dicha. Pausa no es abandono: se vuelve. Si no se puede volver sin gritar 3 veces seguidas → ayuda externa.</p></div>' +
      SOS_HTML +
    '</div>' +

    /* INTIMIDAD */
    '<div id="parIntimidad" class="hidden">' +
      '<div class="si-card"><h4>🔥 Intimidad con respeto (guía educativa)</h4><p>La intimidad sana se habla, se acuerda y se cuida. Si algo duele, da miedo o se impone, no es intimidad: es alerta (ver 🛟 Seguridad). Dudas de salud: matrona/CESFAM con confidencialidad.</p></div>' +
      '<div class="help-grid su-da12f2">' + intHTML + '</div>' +
      '<div class="si-card"><h4>💡 Ideas de cercanía (elijan 1 por semana)</h4><p>Caminata al borde costero · mate sin pantallas · bailar una cueca · masaje de pies 10 min · carta de 5 líneas · ducha tibia conversada · mirar fotos viejas · cocinar algo rico juntos. Lo simple repetido enamora más que lo caro una vez.</p>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parGoFerti">🌱 Abrir Fertilidad</button>' +
      '<button type="button" class="btn su-337714" id="parGoCiclo">🌸 Abrir Ciclo</button>' +
      '<button type="button" class="btn su-337714" id="parGoClima">🔥 Abrir Climaterio</button></div></div>' +
    '</div>' +

    /* PROYECTOS */
    '<div id="parProyectos" class="hidden">' +
      '<div class="si-card"><h4>🏡 Proyecto común en 1 luna</h4><p>Una pareja sin proyecto se vuelve administración de la casa. Un proyecto chico por luna mantiene el “nosotros”.</p></div>' +
      '<div class="help-grid su-da12f2">' + proyHTML + '</div>' +
      '<div class="si-card"><h4>🎯 Plantilla de meta compartida</h4><p>“Esta luna queremos [meta concreta]. Yo hago [parte A] los [días]; tú haces [parte B] los [días]. Revisamos el [fecha]. Si nos atrasamos, ajustamos sin culpar.” Cópiala a 📓 Espacio.</p>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parGoFinanzas">💰 Abrir Finanzas</button>' +
      '<button type="button" class="btn su-337714" id="parGoConstel">🌳 Abrir Constelaciones</button></div></div>' +
    '</div>' +

    /* ESPACIO */
    '<div id="parEspacio" class="hidden">' +
      '<div class="si-card"><h4>📓 Nuestro chequeo semanal (1–5)</h4><p>Marca cada uno del 1 (mal) al 5 (bien) según tu semana. Si algo está en 1–2 dos semanas seguidas: conversen con frase CNV o pidan ayuda. <b>Si “respeto” está en 1–2 con miedo: ve a 🛟 Seguridad hoy.</b></p><div id="parChecks"></div></div>' +
      '<div class="si-card"><h4>🌙 Ritual de luna (2 min)</h4><p id="parLunaLine">Márcala según tu luna actual.</p>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parRitualGrat">💛 Gratitud dicha hoy ✅</button>' +
      '<button type="button" class="btn su-337714" id="parRitualCita">🗓️ Cita semanal agendada ✅</button>' +
      '<button type="button" class="btn su-337714" id="parRitualActa">📝 Acta leída en voz alta ✅</button></div>' +
      '<p class="muted" id="parRitualMsg">Esta luna: 0/3 gestos.</p></div>' +
      '<div class="si-card"><h4>🎯 Metas de la luna (máx 3, compartidas)</h4>' +
      '<div class="dlg-actions su-8a0a91"><input id="parMetaIn" class="su-337714 su-2f7ab6" placeholder="Ej: avisar hora de llegada toda la semana" maxlength="140" aria-label="Nueva meta de pareja">' +
      '<button type="button" class="btn su-337714" id="parMetaAdd">➕ Agregar</button></div><div id="parMetas"></div></div>' +
      '<div class="si-card"><h4>📝 Acta de acuerdos (privada)</h4>' +
      '<div class="dlg-actions su-8a0a91"><input id="parActaTema" class="su-337714 su-eb6218" placeholder="Tema (ej: tareas y plata de marzo)" maxlength="120" aria-label="Tema del acta">' +
      '<input id="parActaTxt" class="su-337714 su-191596" placeholder="Acuerdo (ej: yo cocino lun-mié, tú jue-vie…)" maxlength="280" aria-label="Texto del acuerdo">' +
      '<button type="button" class="btn su-337714" id="parActaAdd">➕ Guardar acta</button></div><div id="parActas"></div></div>' +
      '<div class="si-card"><h4>💭 Diario (solo mío, privado)</h4>' +
      '<div id="parEmos" class="dlg-actions su-8a0a91"></div>' +
      '<div class="dlg-actions su-8a0a91"><input id="parDiarioIn" class="su-337714 su-7b1dd1" placeholder="Hoy con mi pareja me sentí… (1 línea)" maxlength="280" aria-label="Línea de diario">' +
      '<button type="button" class="btn su-337714" id="parDiarioAdd">➕ Guardar</button></div><div id="parDiario"></div>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parExport">📤 Exportar mi registro</button>' +
      '<button type="button" class="btn su-337714" id="parShare">🔗 Compartir resumen</button>' +
      '<button type="button" class="btn su-337714" id="parClear">🧹 Borrar todo</button></div></div>' +
      '<div class="si-card"><h4>🔗 Sigue en tu calendario</h4><p class="muted">Puentes directos a lo que más usa esta etapa.</p>' +
      '<div class="dlg-actions su-8a0a91"><button type="button" class="btn su-337714" id="parGoPsico">🪞 Autoconocimiento</button>' +
      '<button type="button" class="btn su-337714" id="parGoBreath">🌬️ Respiración</button>' +
      '<button type="button" class="btn su-337714" id="parGoGrat">📓 Gratitud</button>' +
      '<button type="button" class="btn su-337714" id="parGoDuelo">🕊️ Duelo</button></div></div>' +
    '</div>' +

    '<div class="dlg-actions"><button type="button" data-close class="btn">Cerrar</button></div></form>';
  document.body.appendChild(d);
  d.querySelectorAll('[data-close]').forEach(function (b) { b.onclick = function () { try { d.close(); } catch (e) {} }; });
  wireDialog(d);
  renderAll();
  return d;
}

function switchTab(name) {
  TAB_IDS.forEach(function (t) {
    var p = $('par' + t), b = $('tabPareja' + t);
    if (p) p.classList.toggle('hidden', t !== name);
    if (b) { b.classList.toggle('btn-accent', t === name); b.setAttribute('aria-selected', t === name ? 'true' : 'false'); }
  });
}

function openTab(name) {
  var d = $('parejaDialog') || buildDialog();
  switchTab(name);
  openDlg('parejaDialog');
}

/* ---------------- RENDER ESPACIO ---------------- */
function renderChecks() {
  var box = $('parChecks');
  if (!box) return;
  var s = store();
  box.innerHTML = '';
  CHEQUEO_ITEMS.forEach(function (it) {
    var v = s.checks[it.id] || 0;
    var row = document.createElement('div');
    row.className = 'habit-item su-e84fc1';
    var left = document.createElement('span');
    left.innerHTML = '<b class="su-6cb285">' + esc(it.n) + '</b><br><span class="muted su-11a508">' + esc(it.txt) + '</span><br><span class="muted">Hoy: ' + (v ? v + '/5' : '—') + '</span>';
    var btns = document.createElement('span');
    btns.className = 'su-30e741';
    btns.style.display = 'flex'; btns.style.gap = '4px'; btns.style.flexWrap = 'wrap';
    for (var i = 1; i <= 5; i++) {
      (function (n) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'btn' + (v === n ? ' btn-accent' : ''); b.textContent = String(n);
        b.setAttribute('aria-label', it.n + ' ' + n + ' de 5');
        b.onclick = function () { try { store().checks[it.id] = n; save('Chequeo guardado'); renderChecks(); } catch (e) {} };
        btns.appendChild(b);
      })(i);
    }
    row.appendChild(left); row.appendChild(btns); box.appendChild(row);
  });
}

function renderMetas() {
  var box = $('parMetas');
  if (!box) return;
  var s = store();
  box.innerHTML = s.metas.length ? '' : '<p class="muted">Sin metas esta luna. Agrega 1 compartida (ej: “caminata juntos 2 veces”).</p>';
  s.metas.forEach(function (m, i) {
    var row = document.createElement('div');
    row.className = 'habit-item su-e84fc1';
    var left = document.createElement('span');
    left.innerHTML = '<b class="su-6cb285">' + (m.done ? '✅ ' : '🎯 ') + esc(m.txt) + '</b><br><span class="muted su-11a508">' + esc(m.fecha || '') + '</span>';
    var acts = document.createElement('span');
    acts.style.display = 'flex'; acts.style.gap = '4px';
    var ok = document.createElement('button'); ok.type = 'button'; ok.className = 'btn'; ok.textContent = m.done ? '↩' : '✅'; ok.title = m.done ? 'Reabrir' : 'Cumplida';
    ok.onclick = function () { s.metas[i].done = !s.metas[i].done; save(); renderMetas(); };
    var del = document.createElement('button'); del.type = 'button'; del.className = 'btn'; del.textContent = '🗑'; del.title = 'Borrar';
    del.onclick = function () { s.metas.splice(i, 1); save(); renderMetas(); };
    acts.appendChild(ok); acts.appendChild(del);
    row.appendChild(left); row.appendChild(acts); box.appendChild(row);
  });
}

function renderActas() {
  var box = $('parActas');
  if (!box) return;
  var s = store();
  box.innerHTML = s.actas.length ? '' : '<p class="muted">Sin actas. Guarda tu primer acuerdo chico (tema + acuerdo + fecha de revisión).</p>';
  s.actas.slice().reverse().forEach(function (a) {
    var row = document.createElement('div');
    row.className = 'si-card';
    row.innerHTML = '<h4>📝 ' + esc(a.tema || 'Acuerdo') + '</h4><p>' + esc(a.txt || '') + '</p><p class="muted">' + esc(a.fecha || '') + '</p>';
    var del = document.createElement('button');
    del.type = 'button'; del.className = 'btn'; del.textContent = '🗑 Borrar';
    del.onclick = function () { var ix = s.actas.indexOf(a); if (ix >= 0) s.actas.splice(ix, 1); save(); renderActas(); };
    row.appendChild(del); box.appendChild(row);
  });
}

function renderDiario() {
  var box = $('parDiario');
  if (!box) return;
  var s = store();
  box.innerHTML = s.diario.length ? '' : '<p class="muted">Vacío. Una línea por día ordena más que mil vueltas en la cabeza.</p>';
  s.diario.slice(-8).reverse().forEach(function (e) {
    var row = document.createElement('div');
    row.className = 'habit-item su-e84fc1';
    var left = document.createElement('span');
    left.innerHTML = '<b class="su-6cb285">' + esc(e.emo || '💭') + ' · ' + esc(e.fecha || '') + '</b><br><span class="su-11a508">' + esc(e.txt || '') + '</span>';
    var del = document.createElement('button');
    del.type = 'button'; del.className = 'btn'; del.textContent = '🗑';
    del.onclick = function () { var ix = s.diario.indexOf(e); if (ix >= 0) s.diario.splice(ix, 1); save(); renderDiario(); };
    row.appendChild(left); row.appendChild(del); box.appendChild(row);
  });
}

function renderEmos(sel) {
  var box = $('parEmos');
  if (!box) return;
  box.innerHTML = '';
  EMOS.forEach(function (e) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn' + (sel === e ? ' btn-accent' : '');
    b.textContent = e; b.style.width = 'auto';
    b.onclick = function () { renderEmos(e); };
    box.appendChild(b);
  });
  box.dataset.sel = sel || '';
}

function ritualKey() {
  var l = lunaDeHoy();
  return 'L' + (l ? l.luna : '0');
}
function renderRitual() {
  var msg = $('parRitualMsg'), line = $('parLunaLine');
  if (!msg) return;
  var s = store();
  var k = ritualKey();
  var r = s.checks.__ritual || {};
  var cur = r[k] || {};
  var n = (cur.grat ? 1 : 0) + (cur.cita ? 1 : 0) + (cur.acta ? 1 : 0);
  msg.textContent = 'Esta luna (' + k + '): ' + n + '/3 gestos.';
  if (line) {
    var l = lunaDeHoy();
    line.textContent = l ? ('Estás en Luna ' + l.luna + ' día ' + l.dia + ': ideal para ' + (l.dia <= 7 ? 'aterrar y chequear.' : l.dia <= 14 ? 'hablar el tema pendiente.' : l.dia <= 21 ? 'acordar y disfrutar.' : 'revisar y soltar.')) : 'Marca tu luna actual con el calendario.';
  }
  ['Grat', 'Cita', 'Acta'].forEach(function (t) {
    var b = $('parRitual' + t);
    if (b) b.classList.toggle('btn-accent', !!(cur[t.toLowerCase()]));
  });
}
function toggleRitual(k) {
  try {
    var s = store();
    if (!s.checks.__ritual) s.checks.__ritual = {};
    var rk = ritualKey();
    if (!s.checks.__ritual[rk]) s.checks.__ritual[rk] = {};
    s.checks.__ritual[rk][k] = !s.checks.__ritual[rk][k];
    save('Ritual guardado'); renderRitual();
  } catch (e) {}
}

function renderAll() {
  renderChecks(); renderMetas(); renderActas(); renderDiario(); renderRitual();
  if ($('parEmos') && !$('parEmos').children.length) renderEmos('');
}

/* ---------------- WIRE ---------------- */
function wireDialog(d) {
  TAB_IDS.forEach(function (t) {
    var b = d.querySelector('#tabPareja' + t);
    if (b) b.onclick = function () { switchTab(t); };
  });
  var q = function (id, fn) { var x = d.querySelector('#' + id); if (x) x.onclick = fn; };
  q('parGoEspacio1', function () { switchTab('Espacio'); });
  q('parGoViolence', function () { gotoBtn('btnViolence'); });
  q('parGoConvivHablar', function () { gotoBtn('btnConvivHablar'); });
  q('parGoFerti', function () { gotoBtn('btnFerti'); });
  q('parGoCiclo', function () { gotoBtn('btnMenstrual'); });
  q('parGoClima', function () { gotoBtn('btnClimaterio'); });
  q('parGoFinanzas', function () { gotoBtn('btnFinance'); });
  q('parGoConstel', function () { gotoBtn('btnConstelaciones'); });
  q('parGoPsico', function () { gotoBtn('btnPsico'); });
  q('parGoBreath', function () { gotoBtn('btnBreath'); });
  q('parGoGrat', function () { gotoBtn('btnGratitud'); });
  q('parGoDuelo', function () { gotoBtn('btnDueloFull'); });
  q('parCopyCNV', function () {
    var t = 'El [fecha], cuando [hecho concreto], me sentí [sentir] porque necesito [necesidad]. ¿Podrías [pedido concreto]? Lo revisamos el [fecha].';
    try { if (navigator.clipboard) navigator.clipboard.writeText(t); } catch (e) {}
    alert('Plantilla copiada. Completa los [corchetes] con tu caso.');
  });
  q('parCopyActa', function () {
    var t = 'ACTA DE PAREJA — [fecha]\nTema: ...\nAcuerdo 1: ... (quién/cuándo)\nAcuerdo 2: ...\nRevisamos el: ...\nFirmas: ... y ...';
    try { if (navigator.clipboard) navigator.clipboard.writeText(t); } catch (e) {}
    alert('Plantilla copiada. Pégala abajo en tu acta.');
  });
  q('parRitualGrat', function () { toggleRitual('grat'); });
  q('parRitualCita', function () { toggleRitual('cita'); });
  q('parRitualActa', function () { toggleRitual('acta'); });
  q('parMetaAdd', function () {
    var inp = $('parMetaIn'); if (!inp) return;
    var t = clean(inp.value, 140).trim();
    if (!t) return alert('Escribe la meta primero');
    if (store().metas.length >= 12) return alert('Máx 12 metas: cumple o borra una antes');
    store().metas.push({ txt: t, fecha: todayKey(), done: false });
    inp.value = ''; save('Meta guardada'); renderMetas();
  });
  q('parActaAdd', function () {
    var te = $('parActaTema'), tx = $('parActaTxt');
    var tema = te ? clean(te.value, 120).trim() : '';
    var txt = tx ? clean(tx.value, 280).trim() : '';
    if (!txt) return alert('Escribe el acuerdo primero');
    store().actas.push({ tema: tema || 'Acuerdo', txt: txt, fecha: todayKey() });
    if (te) te.value = ''; if (tx) tx.value = '';
    save('Acta guardada'); renderActas();
  });
  q('parDiarioAdd', function () {
    var inp = $('parDiarioIn'); if (!inp) return;
    var t = clean(inp.value, 280).trim();
    if (!t) return alert('Escribe 1 línea primero');
    var emoBox = $('parEmos');
    var emo = (emoBox && emoBox.dataset.sel) || '💭';
    store().diario.push({ emo: emo, txt: t, fecha: todayKey() });
    inp.value = ''; save('Diario guardado'); renderDiario(); renderEmos('');
  });
  q('parExport', function () {
    var s = store();
    var t = '💞 Pareja — mi registro privado (' + todayKey() + ')\n\nChequeo: ' +
      CHEQUEO_ITEMS.map(function (it) { return it.n + '=' + (s.checks[it.id] || '—'); }).join(' · ') +
      '\n\nMetas:\n' + (s.metas.map(function (m) { return '• ' + (m.done ? '[x] ' : '[ ] ') + m.txt; }).join('\n') || '—') +
      '\n\nActas:\n' + (s.actas.map(function (a) { return '• ' + a.fecha + ' · ' + a.tema + ': ' + a.txt; }).join('\n') || '—') +
      '\n\nDiario:\n' + (s.diario.map(function (e) { return '• ' + e.fecha + ' ' + e.emo + ' ' + e.txt; }).join('\n') || '—');
    share('Mi registro de pareja', t);
  });
  q('parShare', function () {
    var s = store();
    var t = '💞 Esta luna con mi pareja: ' +
      CHEQUEO_ITEMS.map(function (it) { return it.n + ' ' + (s.checks[it.id] || '—') + '/5'; }).join(' · ') +
      '. Seguimos cuidándonos 🌱';
    share('Cómo vamos', t);
  });
  q('parClear', function () {
    if (!confirm('¿Borrar chequeo, metas, actas y diario de pareja? (No se puede deshacer)')) return;
    try { var u = userData(); if (u) u.pareja = { checks: {}, metas: [], diario: [], actas: [] }; } catch (e) {}
    save('Borrado'); renderAll();
  });
}

/* ---------------- SETUP: integra en Hogar ---------------- */
var BTNS = [
  { id: 'btnParejaGuia', label: '💞 Guía Pareja', tab: 'Guia', sub: 'pareja', kw: 'pareja relacion pololeo convivencia matrimonio amor novio novia esposo esposa compañero compañera vinculo celos comunicacion' },
  { id: 'btnParejaHablar', label: '🗣️ Hablar en pareja', tab: 'Hablar', sub: 'pareja', kw: 'pareja comunicacion conversar cnv escucha dialogo pelea discusion reparar perdon hablar' },
  { id: 'btnParejaAcuerdos', label: '🧰 Acuerdos', tab: 'Acuerdos', sub: 'pareja', kw: 'pareja acuerdos conflictos tareas plata reparto acta pausa reglas limites convivencia' },
  { id: 'btnParejaIntimidad', label: '🔥 Intimidad', tab: 'Intimidad', sub: 'pareja', kw: 'pareja intimidad sexualidad deseo consentimiento placer cercania erotismo libido' },
  { id: 'btnParejaProyectos', label: '🏡 Proyectos', tab: 'Proyectos', sub: 'pareja', kw: 'pareja proyectos casa arriendo hijos plata metas futuro mapa plan' },
  { id: 'btnParejaBitacora', label: '📓 Bitácora pareja', tab: 'Espacio', sub: 'pareja', kw: 'pareja bitacora chequeo diario metas acta ritual luna seguimiento privado' }
];
var SUB_LABEL = { id: 'pareja', label: '💞 Pareja y Vínculos' };

function ensureSection() {
  var box = document.querySelector('.action-group[data-group="hogar"] .group-btns');
  if (!box) return;
  var lab = box.querySelector('.sub-label[data-sub="' + SUB_LABEL.id + '"]');
  if (!lab) {
    lab = document.createElement('span');
    lab.className = 'sub-label'; lab.setAttribute('data-sub', SUB_LABEL.id); lab.textContent = SUB_LABEL.label;
    box.appendChild(lab);
  } else if (!lab.textContent || lab.textContent.indexOf('Pareja') < 0) {
    lab.textContent = SUB_LABEL.label;
  }
  BTNS.forEach(function (b) {
    var el = document.getElementById(b.id);
    if (!el) {
      el = document.createElement('button');
      el.id = b.id; el.className = 'btn'; el.type = 'button';
      box.appendChild(el);
    }
    el.textContent = b.label;
    el.setAttribute('data-keywords', b.kw);
    try { el.setAttribute('data-sub', b.sub); el.dataset.sub = b.sub; } catch (eS) {}
  });
  try {
    var anchor = lab.nextSibling;
    BTNS.forEach(function (b) {
      var el = document.getElementById(b.id);
      if (!el) return;
      box.insertBefore(el, anchor);
    });
    box.insertBefore(lab, document.getElementById(BTNS[0].id));
  } catch (eO) {}
  BTNS.forEach(function (b) {
    var el2 = document.getElementById(b.id);
    if (el2) el2.onclick = function () { openTab(b.tab); };
  });
}

function registerVisibility() {
  try {
    if (typeof ALL_BTNS !== 'undefined') {
      BTNS.forEach(function (b) { if (ALL_BTNS.indexOf(b.id) < 0) ALL_BTNS.push(b.id); });
    }
  } catch (e) {}
  try {
    if (typeof BTN_HOME !== 'undefined') {
      BTNS.forEach(function (b) { BTN_HOME[b.id] = ['hogar', 'pareja']; });
    }
  } catch (e) {}
  try {
    if (typeof BTN_ORDER !== 'undefined') {
      BTN_ORDER['hogar|pareja'] = BTNS.map(function (b) { return b.id; });
    }
  } catch (e) {}
  try {
    if (typeof PRESETS !== 'undefined') {
      Object.keys(PRESETS).forEach(function (p) {
        if (PRESETS[p] && p !== 'esencial') {
          BTNS.forEach(function (b) { PRESETS[p][b.id] = true; });
        }
      });
      if (PRESETS.esencial) BTNS.forEach(function (b) { PRESETS.esencial[b.id] = true; });
    }
  } catch (e) {}
  /* Búsqueda cruzada: que “pareja” aparezca desde secciones vecinas */
  try {
    addKw('btnViolence', 'pareja control celos miedo gritos amenaza');
    addKw('btnConvivHablar', 'pareja dialogo acta conversar');
    addKw('btnFerti', 'pareja fertilidad embarazo planificar');
    addKw('btnMenstrual', 'pareja ciclo');
    addKw('btnFinance', 'pareja plata gastos presupuesto comun');
    addKw('btnConstelaciones', 'pareja ordenes amor sistema');
    addKw('btnDueloFull', 'pareja duelo separacion termino');
    addKw('btnPsicologia', 'pareja terapia vinculo apego');
    addKw('btnAdolescencia', 'pareja pololeo consentimiento');
    addKw('btnJuventud', 'pareja convivir');
    addKw('btnAdultez', 'pareja renegociar');
    addKw('btnClimaterio', 'pareja deseo climaterio');
  } catch (e2) {}
  try { if (typeof updateGroupCounts === 'function') updateGroupCounts(); } catch (e) {}
  try { if (typeof applyVisibility === 'function') applyVisibility(); } catch (e) {}
  try { if (typeof reordenarAcciones === 'function') reordenarAcciones(); } catch (e) {}
}

function setup() {
  ensureSection();
  registerVisibility();
  buildDialogIfNeeded();
  renderAll();
  try { if (typeof updateGroupCounts === 'function') updateGroupCounts(); } catch (e) {}
}

function buildDialogIfNeeded() {
  try { if (!$('parejaDialog')) buildDialog(); } catch (e) {}
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(setup, 450); });
else setTimeout(setup, 450);
setTimeout(function () { try { ensureSection(); registerVisibility(); } catch (e) {} }, 2000);

/* API pública (puente desde otras secciones) */
try {
  window.abrirPareja = function (tab) {
    var name = tab && TAB_IDS.indexOf(tab) >= 0 ? tab : 'Guia';
    openTab(name);
    return false;
  };
} catch (eW) {}

})();
