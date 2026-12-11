// [BÁSICO] Código de administracion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/administracion/js/secciones/05-render-log.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Función/método renderLog: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderLog() {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const f = await api('/admin/bitacora/filtros');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('page-body').innerHTML = head('Auditoría', 'Bitácora del sistema', 'Registro de operaciones. Nadie puede editarlo ni borrarlo. Usa los filtros de fecha y usuario para acotar la consulta.',
        SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderLog-1", [])) +
        await SGAEPlantillas.renderPortal('administracion','bitacora/listado',{acciones:f.acciones.map(a => `<option>${esc(a)}</option>`).join(''), tablas:f.tablas.map(t => `<option>${esc(t)}</option>`).join('')});
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('log-filters').addEventListener('submit', e => { e.preventDefault(); loadLog(); });
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('l-clear').onclick = () => { $('log-filters').reset(); loadLog(); };
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('export-log').onclick = () => downloadCSV(S.log, [['fecha', 'Fecha'], ['usuario', 'Usuario'], ['rol', 'Rol'], ['accion', 'Acción'], ['tabla', 'Tabla'], ['registro', 'Registro'], ['detalle', 'Detalle'], ['ip', 'IP']], 'sgae_bitacora');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    await loadLog();
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let logPeticion=0;
// [BÁSICO] Función/método loadLog: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function loadLog() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const vigente=++logPeticion, tabla=$('log-table');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    S.log=[];if($('export-log'))$('export-log').disabled=true;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const p = new URLSearchParams();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    [['usuario', 'l-usuario'], ['accion', 'l-accion'], ['tabla', 'l-tabla'], ['desde', 'l-desde'], ['hasta', 'l-hasta']]
        .forEach(([k, id]) => { const v = $(id).value.trim(); if (v) p.set(k, v); });
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('log-table').innerHTML = '<div class="loading">Consultando…</div>';
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const resultado = await api('/admin/bitacora?' + p.toString());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(vigente!==logPeticion || $('log-table')!==tabla)return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        S.log=resultado;if($('export-log'))$('export-log').disabled=false;
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        $('log-count').textContent = `${S.log.length} movimiento(s)`;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        $('log-table').innerHTML = S.log.length ? SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#loadLog-1", []) +
            S.log.map(l => SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#fragmento-1", [`${esc(fecha(l.fecha))}`, `${esc(l.usuario || 'No consta (histórico)')}`, `${esc(l.rol || 'No consta (histórico)')}`, `${esc(l.accion)}`, `${esc(l.tabla || '—')}`, `${esc(l.registro || '—')}`, `${esc(l.detalle)}`, `${esc(l.detalle || '—')}`, `${esc(l.ip || '—')}`])).join('') +
            '</tbody></table>' : SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#loadLog-2", []);
    } catch (e) { if(vigente!==logPeticion || $('log-table')!==tabla)return; $('log-table').innerHTML = `<div class="notice error">${esc(e.message)}</div>`; }
}



// [BÁSICO] Función/método renderStatus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderStatus() {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const s = await api('/admin/estado');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const bd = s.baseDatos || {};
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ok = isTrue(bd.conectada);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const diag = s.diagnostico || {};
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
metric = (label, value) => `<div class="metric"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let html = head('Servidor', 'Estado del sistema', 'Datos técnicos de la aplicación y de SQL Server.', SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-1", []));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    html += `<div class="cards">${metric('Base de datos', ok ? 'Conectada' : 'Sin conexión')}${metric('Tablas', bd.tablas ?? '—')}${metric('Tamaño (MB)', bd.tamanoMB ?? '—')}${metric('Último respaldo', fecha(s.ultimoRespaldo))}</div>`;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!ok) html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-2", [`${esc(bd.error)}`]);
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = ok ? await api('/admin/actualizaciones').catch(() => null) : null;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (act && (act.pendientes || []).length) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-3", [`${act.pendientes.map(x => SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#fragmento-2", [`${esc(x.titulo)}`, `${esc(x.detalle)}`, `${esc(x.clave)}`])).join('')}`]);
    } else if (act && !(act.migracionesManuales||[]).length) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-4", []);
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(act && (act.migracionesManuales||[]).length){
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-5", [`${(act.migracionesManuales||[]).map(x=>`<p class="panel-desc"><strong>${esc(x.titulo)}:</strong> ${esc(x.detalle)}</p>`).join('')}`]);
    }
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-6", [`${esc(bd.base || '—')}`, `${esc(bd.servidor || '—')}`, `${esc(bd.version || '—')}`, `${esc(bd.edicion || '—')}`]);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const a = s.aplicacion || {};
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-7", [`${esc(a.springBoot || '—')}`, `${esc(a.java || '—')}`, `${esc(a.tiempoActivo || '—')}`, `${esc(a.horaServidor || '—')}`]);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (ok) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const faltan = [...(diag.tablasFaltantes || []), ...(diag.columnasFaltantes || [])];
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-8", [`${isTrue(diag.correcto) ? '<span class="status-ok">● Completa</span>' : '<span class="status-bad">● Incompleta</span>'}`, `${isTrue(diag.correcto) ? `Las ${esc(diag.tablasEsperadas)} tablas y columnas que usa esta versión existen en la base.` :
            SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-9", [`${faltan.map(esc).join(', ')}`])}`]);
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderStatus-10", []) +
            (s.cuentas || []).map(c => `<tr><td>${esc(c.rol)}</td><td>${esc(c.activas ?? 0)}</td><td>${esc(c.inactivas ?? 0)}</td></tr>`).join('') + '</tbody></table></div></div>';
    }
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('page-body').innerHTML = html;
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('refresh-status').onclick = () => go('estado');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll('[data-actualizar]').forEach(b => b.onclick = async () => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!confirm('¿Actualizar la base de datos ahora? Se agregan tablas y columnas del inventario; no se borra información.')) return;
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        b.disabled = true; b.textContent = 'Actualizando…';
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se r…
        try { const r = await api(`/admin/actualizaciones/${b.dataset.actualizar}`, { method: 'POST' }); await go('estado'); notify(r.mensaje); }
        catch (e) { notify(e.message, true); b.disabled = false; b.textContent = 'Actualizar base de datos'; }
    });
}



// [BÁSICO] Función/método renderBackups: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderBackups() {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r = await api('/admin/respaldos');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let html = head('Servidor', 'Respaldos de la base de datos',
        'Genera un respaldo completo de solo copia en la carpeta de respaldos de SQL Server. La restauración se hace en el servidor con el procedimiento documentado, no desde la app.',
        SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-1", []));
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-2", [`${esc(r.carpeta || '—')}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-3", []) + (!isTrue(r.historialDisponible)
        ? SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-4", [])
        : r.historial.length ? SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-5", []) +
            r.historial.map(h => SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#fragmento-3", [`${esc(fecha(h.fecha))}`, `${esc(h.tipo)}`, `${esc(h.tamanoMB)}`, `${isTrue(h.copiaIndependiente) ? 'Sí' : 'No'}`, `${esc(h.archivo)}`, `${esc(h.archivo)}`])).join('') +
            '</tbody></table></div>' : SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-6", [])) + '</div>';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    html += SGAEVistaHTML.render("vistas/administracion/secciones/05-render-log#renderBackups-7", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('page-body').innerHTML = html;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    $('do-backup').disabled = !r.habilitado;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!r.habilitado) $('do-backup').title = 'Habilitar con SGCC_ADMIN_BACKUPS_ENABLED=true';
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('do-backup').onclick = async () => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (S.busy) return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (!confirm('¿Generar un respaldo completo de la base de datos ahora?')) return;
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        S.busy = true; $('do-backup').disabled = true; $('do-backup').textContent = 'Generando…';
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se r…
        try { const x = await api('/admin/respaldos', { method: 'POST' }); await renderBackups(); notify(`${x.mensaje} ${x.archivo}`); }
        catch (e) { notify(e.message, true); $('do-backup').disabled = false; $('do-backup').textContent = 'Generar respaldo ahora'; }
        finally { S.busy = false; }
    };
}