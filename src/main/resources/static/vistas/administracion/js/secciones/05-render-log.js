/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Administración: mostrar bitácora. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/administracion/js/secciones/05-render-log.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderLog, loadLog, renderStatus, metric, renderBackups.
 */

/* SGCC V20.30.6 | Hallazgos: I06, I15 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';


/* =====================================================================
   3) BITÁCORA (solo lectura)
   ===================================================================== */

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderLog()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/secciones/05-render-log.js
 * MENÚ: administracion -> «Bitácora» (clave bitacora). tabla e historial de operaciones; filtro en loadLog.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/* UI13.17 | Edita filtros en pestanas/bitacora/listado.html. Las filas/columnas se generan en loadLog(). Nunca conviertas la bitácora en un formulario editable. */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Auditoría > Bitácora [bitacora] | renderLog
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de bitácora. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderLog() {
    const f = await api('/admin/bitacora/filtros');
    $('page-body').innerHTML = head('Auditoría', 'Bitácora del sistema', 'Registro de operaciones. Nadie puede editarlo ni borrarlo. Usa los filtros de fecha y usuario para acotar la consulta.',
        SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderLog-1", [])) +
        await SGCCPlantillas.renderPortal('administracion','bitacora/listado',{acciones:f.acciones.map(a => `<option>${esc(a)}</option>`).join(''), tablas:f.tablas.map(t => `<option>${esc(t)}</option>`).join('')});
    $('log-filters').addEventListener('submit', e => { e.preventDefault(); loadLog(); });
    $('l-clear').onclick = () => { $('log-filters').reset(); loadLog(); };
    $('export-log').onclick = () => downloadCSV(S.log, [['fecha', 'Fecha'], ['usuario', 'Usuario'], ['rol', 'Rol'], ['accion', 'Acción'], ['tabla', 'Tabla'], ['registro', 'Registro'], ['detalle', 'Detalle'], ['ip', 'IP']], 'sgcc_bitacora');
    await loadLog();
}

let logPeticion=0;
// GUÍA: Consulta o preparación de cargar bitácora. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function loadLog() {
    const vigente=++logPeticion, tabla=$('log-table');
    S.log=[];if($('export-log'))$('export-log').disabled=true;
    const p = new URLSearchParams();
    [['usuario', 'l-usuario'], ['accion', 'l-accion'], ['tabla', 'l-tabla'], ['desde', 'l-desde'], ['hasta', 'l-hasta']]
        .forEach(([k, id]) => { const v = $(id).value.trim(); if (v) p.set(k, v); });
    $('log-table').innerHTML = '<div class="loading">Consultando…</div>';
    try {
        const resultado = await api('/admin/bitacora?' + p.toString());
        if(vigente!==logPeticion || $('log-table')!==tabla)return;
        S.log=resultado;if($('export-log'))$('export-log').disabled=false;
        $('log-count').textContent = `${S.log.length} movimiento(s)`;
        $('log-table').innerHTML = S.log.length ? SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#loadLog-1", []) +
            S.log.map(l => SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#fragmento-1", [`${esc(fecha(l.fecha))}`, `${esc(l.usuario || 'No consta (histórico)')}`, `${esc(l.rol || 'No consta (histórico)')}`, `${esc(l.accion)}`, `${esc(l.tabla || '—')}`, `${esc(l.registro || '—')}`, `${esc(l.detalle)}`, `${esc(l.detalle || '—')}`, `${esc(l.ip || '—')}`])).join('') +
            '</tbody></table>' : SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#loadLog-2", []);
    } catch (e) { if(vigente!==logPeticion || $('log-table')!==tabla)return; $('log-table').innerHTML = `<div class="notice error">${esc(e.message)}</div>`; }
}

/* =====================================================================
   4) ESTADO DEL SISTEMA
   ===================================================================== */

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderStatus()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/secciones/05-render-log.js
 * MENÚ: administracion -> «Estado del sistema» (clave estado). estado, etiquetas y métricas.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Servidor > Estado del sistema [estado] | renderStatus
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de estado. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderStatus() {
    const s = await api('/admin/estado');
    const bd = s.baseDatos || {};
    const ok = isTrue(bd.conectada);
    const diag = s.diagnostico || {};
    // GUÍA: Auxiliar de metric: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: label, value.
    const      
metric = (label, value) => `<div class="metric"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`;
    let html = head('Servidor', 'Estado del sistema', 'Datos técnicos de la aplicación y de SQL Server.', SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-1", []));
    html += `<div class="cards">${metric('Base de datos', ok ? 'Conectada' : 'Sin conexión')}${metric('Tablas', bd.tablas ?? '—')}${metric('Tamaño (MB)', bd.tamanoMB ?? '—')}${metric('Último respaldo', fecha(s.ultimoRespaldo))}</div>`;
    if (!ok) html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-2", [`${esc(bd.error)}`]);
    // V20.6: actualizaciones de la base que se pueden aplicar desde aquí (sin sqlcmd).
    const act = ok ? await api('/admin/actualizaciones').catch(() => null) : null;
    if (act && (act.pendientes || []).length) {
        html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-3", [`${act.pendientes.map(x => SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#fragmento-2", [`${esc(x.titulo)}`, `${esc(x.detalle)}`, `${esc(x.clave)}`])).join('')}`]);
    } else if (act && !(act.migracionesManuales||[]).length) {
        html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-4", []);
    }
    if(act && (act.migracionesManuales||[]).length){
        html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-5", [`${(act.migracionesManuales||[]).map(x=>`<p class="panel-desc"><strong>${esc(x.titulo)}:</strong> ${esc(x.detalle)}</p>`).join('')}`]);
    }
    html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-6", [`${esc(bd.base || '—')}`, `${esc(bd.servidor || '—')}`, `${esc(bd.version || '—')}`, `${esc(bd.edicion || '—')}`]);
    const a = s.aplicacion || {};
    html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-7", [`${esc(a.springBoot || '—')}`, `${esc(a.java || '—')}`, `${esc(a.tiempoActivo || '—')}`, `${esc(a.horaServidor || '—')}`]);
    if (ok) {
        const faltan = [...(diag.tablasFaltantes || []), ...(diag.columnasFaltantes || [])];
        html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-8", [`${isTrue(diag.correcto) ? '<span class="status-ok">● Completa</span>' : '<span class="status-bad">● Incompleta</span>'}`, `${isTrue(diag.correcto) ? `Las ${esc(diag.tablasEsperadas)} tablas y columnas que usa esta versión existen en la base.` :
            SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-9", [`${faltan.map(esc).join(', ')}`])}`]);
        html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-10", []) +
            (s.cuentas || []).map(c => `<tr><td>${esc(c.rol)}</td><td>${esc(c.activas ?? 0)}</td><td>${esc(c.inactivas ?? 0)}</td></tr>`).join('') + '</tbody></table></div></div>';
    }
    $('page-body').innerHTML = html;
    $('refresh-status').onclick = () => go('estado');
    document.querySelectorAll('[data-actualizar]').forEach(b => b.onclick = async () => {
        if (!confirm('¿Actualizar la base de datos ahora? Se agregan tablas y columnas del inventario; no se borra información.')) return;
        b.disabled = true; b.textContent = 'Actualizando…';
        try { const r = await api(`/admin/actualizaciones/${b.dataset.actualizar}`, { method: 'POST' }); await go('estado'); notify(r.mensaje); }
        catch (e) { notify(e.message, true); b.disabled = false; b.textContent = 'Actualizar base de datos'; }
    });
}

/* =====================================================================
   5) RESPALDOS
   ===================================================================== */

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderBackups()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/secciones/05-render-log.js
 * MENÚ: administracion -> «Respaldos» (clave respaldos). vista de respaldos: nombres y botones.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Servidor > Respaldos [respaldos] | renderBackups
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de backups. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderBackups() {
    const r = await api('/admin/respaldos');
    let html = head('Servidor', 'Respaldos de la base de datos',
        'Genera un respaldo completo de solo copia en la carpeta de respaldos de SQL Server. La restauración se hace en el servidor con el procedimiento documentado, no desde la app.',
        SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-1", []));
    html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-2", [`${esc(r.carpeta || '—')}`]);
    html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-3", []) + (!isTrue(r.historialDisponible)
        ? SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-4", [])
        : r.historial.length ? SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-5", []) +
            r.historial.map(h => SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#fragmento-3", [`${esc(fecha(h.fecha))}`, `${esc(h.tipo)}`, `${esc(h.tamanoMB)}`, `${isTrue(h.copiaIndependiente) ? 'Sí' : 'No'}`, `${esc(h.archivo)}`, `${esc(h.archivo)}`])).join('') +
            '</tbody></table></div>' : SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-6", [])) + '</div>';
    html += SGCCVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-7", []);
    $('page-body').innerHTML = html;
    $('do-backup').disabled = !r.habilitado;
    if (!r.habilitado) $('do-backup').title = 'Habilitar con SGCC_ADMIN_BACKUPS_ENABLED=true';
    $('do-backup').onclick = async () => {
        if (S.busy) return;
        if (!confirm('¿Generar un respaldo completo de la base de datos ahora?')) return;
        S.busy = true; $('do-backup').disabled = true; $('do-backup').textContent = 'Generando…';
        try { const x = await api('/admin/respaldos', { method: 'POST' }); await renderBackups(); notify(`${x.mensaje} ${x.archivo}`); }
        catch (e) { notify(e.message, true); $('do-backup').disabled = false; $('do-backup').textContent = 'Generar respaldo ahora'; }
        finally { S.busy = false; }
    };
}