/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 17 render secretaria lists. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/17-render-secretaria-lists.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   buildPrintHeader, printAttendanceList, downloadGroupList, renderSecretariaLists, apply, check
 *   openMovementForm, handleMovementSubmit, renderInventoryMovements, getCurrentPeriodEnrollments, countByGender, sumRows
 *   buildCategoryTable
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   sec-list-group, sec-list-tbody, sec-list-info, movement-form
 *   movement-title, movement-stock, movement-type, movement-qty
 *   movement-note, inventory-moves-tbody
 */




'use strict';


/** Encabezado institucional de los documentos impresos. */

// GUÍA: Auxiliar de construir imprimir header: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: title.
function buildPrintHeader(title) {
    return SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#buildPrintHeader-1", [`${escapeHTML(MAP_CONFIG.institution)}`, `${escapeHTML(title)}`]);
}

/**
 * Lista de asistencia para imprimir (requisitos 20 y 21: el pase de lista se
 * hace en papel). Incluye columnas vacías para las fechas y renglones extra.
 * @param {string} activityId
 */

// GUÍA: Auxiliar de imprimir asistencia lista: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: activityId.
function printAttendanceList(activityId) {
    if (!requirePermission('listas.descargar')) return;
    const act = findActivity(activityId);
    if (!act) {
        notify('⚠️ Selecciona un grupo.');
        return;
    }
    const roster = getGroupRoster(act.id);
    const cols = SYSTEM_CONFIG.printListColumns;
    const dateCells = Array.from({ length: cols }, () => '<td class="date-col"></td>').join('');
    const blankRows = Array.from({ length: 5 }, (_, i) =>
        SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#html-local-1", [`${roster.length + i + 1}`, `${dateCells}`])).join('');

    printDocument(SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#printAttendanceList-1", [`${buildPrintHeader('Lista de asistencia')}`, `${escapeHTML(act.name)}`, `${escapeHTML(act.group)}`, `${escapeHTML(act.schedule)}`, `${formatPeriod(act.period)}`, `${escapeHTML(act.teacher)}`, `${escapeHTML(act.location)}`, `${Array.from({ length: cols }, () => '<th class="date-col">Fecha<br>____</th>').join('')}`, `${roster.map((enr, i) => SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#html-local-2", [`${i + 1}`, `${enr.nc}`, `${escapeHTML(findStudent(enr.nc)?.name || '')}`, `${dateCells}`])).join('')}`, `${blankRows}`, `${roster.length}`]));
}

/** Descarga la lista de un grupo en Excel (UC-12). */

// GUÍA: Auxiliar de descargar grupo lista: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: activityId.
function downloadGroupList(activityId) {
    if (!requirePermission('listas.descargar')) return;
    const act = findActivity(activityId);
    if (!act) return;
    const rows = getGroupRoster(act.id).map(enr => {
        const pct = getAttendancePct(enr);
        const result = computeFinalGrade(act.id, enr);
        return [enr.nc, findStudent(enr.nc)?.name || '', findStudent(enr.nc)?.career || '', act.name, act.group, act.schedule,
            pct === null ? '' : pct + '%', result.value ?? 'Pendiente'];
    });
    downloadExcel(`lista_${act.name.replace(/[^\wÁÉÍÓÚÑáéíóúñ]+/g, '_')}_${act.group}.xlsx`,
        ['Matrícula', 'Estudiante', 'Carrera', 'Actividad', 'Grupo', 'Horario', 'Asistencia', 'Calificación final'], rows);
}

/* ---------- 23.7 Secretaría: listas por grupo ---------- */

/** Llena el selector de grupos y muestra la lista del grupo elegido. */
/* ---------- 23.7 Secretaría: listas por grupo ---------- */


// GUÍA: Prepara la presentación de secretaria lists. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderSecretariaLists() {
    const select = document.getElementById('sec-list-group');
    const tbody = document.getElementById('sec-list-tbody');
    if (!select || !tbody) return;

    // 1. Llenar el selector de grupos desde SQL Server (recarga siempre para reflejar cambios)
    try {
        const grupos = await peticionSQL('/api/secretaria/grupos');
        if (!grupos.length) {
            tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-1", []);
            return;
        }
        const valorAnterior = select.value;
        select.innerHTML = grupos.map(g => {
            const estado = g.estado_grupo === 'Activo' ? '' : ` [${g.estado_grupo}]`;
            return SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#html-local-3", [`${g.id_grupo}`, `${escapeHTML(g.nombre_actividad)}`, `${escapeHTML(g.nombre_grupo)}`, `${escapeHTML(g.periodo)}`, `${estado}`]);
        }).join('');
        // Restaurar selección previa si sigue disponible
        if (valorAnterior && [...select.options].some(o => o.value === valorAnterior))
            select.value = valorAnterior;
    } catch (e) {
        tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-2", [`${escapeHTML(e.message)}`]);
        return;
    }

    // 2. Consultar los estudiantes del grupo seleccionado
    const idGrupo = select.value;
    if (!idGrupo) return;
    tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-3", []);

    try {
        const alumnos = await peticionSQL(`/api/secretaria/listas/${idGrupo}`);
        const info = document.getElementById('sec-list-info');
        if (info) info.textContent = `${alumnos.length} estudiante${alumnos.length !== 1 ? 's' : ''} inscrito${alumnos.length !== 1 ? 's' : ''} · SQL Server`;

        // 3. Badge de estado: color según tipo
        const estadoClass = {
            'Inscrito':      'badge-success',
            'Acreditado':    'badge-info',
            'No acreditado': 'badge-danger',
            'Pendiente':     'badge-warning'
        };

        tbody.innerHTML = alumnos.length ? alumnos.map((al, i) => {
            const cls = estadoClass[al.estado] || 'badge-secondary';
            const admision = al.estado_admision && al.estado_admision !== 'Sin validar'
                ? SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#html-local-4", [`${escapeHTML(al.estado_admision)}`]) : '';
            const extra = [
                al.turno && al.turno !== '—' ? escapeHTML(al.turno) : null,
                al.semestre ? `Sem. ${al.semestre}` : null
            ].filter(Boolean).join(' · ');
            return SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#fragmento-1", [`${i + 1}`, `${escapeHTML(al.matricula)}`, `${escapeHTML(al.nombre)}`, `${escapeHTML(al.carrera || '—')}`, `${extra ? SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#html-local-5", [`${extra}`]) : ''}`, `${cls}`, `${escapeHTML(al.estado)}`, `${admision}`]);
        }).join('')
            : SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-4", []);

    } catch (error) {
        tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-5", [`${escapeHTML(error.message)}`]);
    }
}

/* ---------- 23.8 Inventario: entradas y salidas ---------- */

/** Tipos de movimiento y su efecto en las existencias. */
const MOVEMENT_TYPES = {
    entrada: { label: 'Entrada (compra o donación)',      
apply: (item, n) => { item.qty += n; } },
    prestamo: { label: 'Salida por préstamo',      
check: (item, n) => item.qty - item.loan >= n, error: 'No hay suficientes unidades disponibles.',      
apply: (item, n) => { item.loan += n; } },
    devolucion: { label: 'Devolución de préstamo', check: (item, n) => item.loan >= n, error: 'No hay tantas unidades en préstamo.',      
apply: (item, n) => { item.loan -= n; } },
    baja: { label: 'Baja por daño o pérdida',      
check: (item, n) => item.qty - item.loan >= n, error: 'Solo se pueden dar de baja unidades disponibles.',      
apply: (item, n) => { item.qty -= n; } }
};


/** Artículo cuyo movimiento se está registrando. */
let movementItemId = null;

/** Abre el formulario de movimiento de un artículo. */

// GUÍA: Control de acceso a la interfaz o flujo: abrir movement formulario. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Busca elementos: movement-form, movement-title, movement-stock, movement-type.
// Entradas: itemId.
function openMovementForm(itemId) {
    if (!requirePermission('inventario.gestionar')) return;
    const item = inventoryState.find(i => i.id === itemId);
    if (!item) return;
    movementItemId = itemId;
    document.getElementById('movement-form').reset();
    clearFormErrors('movement-form');
    document.getElementById('movement-title').textContent = `Movimiento · ${item.name}`;
    document.getElementById('movement-stock').textContent =
        `Existencia: ${item.qty} · En préstamo: ${item.loan} · Disponible: ${item.qty - item.loan}`;
    document.getElementById('movement-type').innerHTML = Object.entries(MOVEMENT_TYPES)
        .map(([key, t]) => SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#html-local-6", [`${key}`, `${t.label}`])).join('');
    openModal('modal-movement');
}

/** Valida y aplica el movimiento. */

// GUÍA: Auxiliar de procesar movement enviar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: movement-type, movement-qty, movement-note.
// Entradas: event.
function handleMovementSubmit(event) {
    event.preventDefault();
    if (!requirePermission('inventario.gestionar')) return;
    const item = inventoryState.find(i => i.id === movementItemId);
    const type = MOVEMENT_TYPES[document.getElementById('movement-type').value];
    const qty = Number(document.getElementById('movement-qty').value);

    if (!setFieldError('movement-qty', Number.isInteger(qty) && qty > 0 ? '' : 'Escribe una cantidad entera mayor a 0.')) return;
    if (type.check && !type.check(item, qty)) {
        setFieldError('movement-qty', type.error);
        return;
    }

    type.apply(item, qty);
    inventoryMovements.unshift({
        date: todayISO(),
        itemId: item.id,
        type: document.getElementById('movement-type').value,
        qty,
        note: document.getElementById('movement-note').value.trim(),
        by: currentUser?.name || ''
    });
    closeModal('modal-movement');
    renderAll();
    logEvent('Inventario', `${MOVEMENT_TYPES[inventoryMovements[0].type].label} · ${item.name} · ${inventoryMovements[0].qty}`);
    notify('✅ Movimiento registrado.');
}

/** Tabla de los movimientos más recientes. */

// GUÍA: Prepara la presentación de inventario movements. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderInventoryMovements() {
    const tbody = document.getElementById('inventory-moves-tbody');
    const rows = inventoryMovements.slice(0, 12);
    tbody.innerHTML = rows.length ? rows.map(m => {
        const item = inventoryState.find(i => i.id === m.itemId);
        const sign = ['entrada', 'devolucion'].includes(m.type) ? '+' : '−';
        return SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#fragmento-2", [`${formatDate(m.date)}`, `${escapeHTML(item?.name || m.itemId)}`, `${MOVEMENT_TYPES[m.type].label}`, `${sign}`, `${m.qty}`, `${escapeHTML(m.note || '—')}`, `${escapeHTML(m.by || '—')}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderInventoryMovements-1", []);
}

/* ---------- 23.9 Reportes en tablas (Excel y PDF) ----------
   Cada reporte se define una sola vez como una TABLA:
     { columns, sections: [{ title, rows, subtotal }], total }
   y con esa misma definición se dibuja en pantalla, se imprime en PDF y se
   descarga en Excel. Las secciones son las categorías del catálogo:
   "Actividades culturales y cívicas" y "Actividades deportivas".
   Solo cuentan los estudiantes con inscripción válida en el periodo
   (Inscrito, Acreditado o No acreditado); las solicitudes pendientes de un
   selectivo no se cuentan hasta que el estudiante es aceptado. */

/** @returns {object[]} inscripciones del periodo actual */

// GUÍA: Consulta o preparación de obtener actual periodo inscripciones. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getCurrentPeriodEnrollments() {
    return enrollmentsState.filter(e => e.period === SYSTEM_CONFIG.currentPeriod);
}

/** Cuenta mujeres, hombres y total de una lista de inscripciones. */

// GUÍA: Auxiliar de contar by gender: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: list.
function countByGender(list) {
    const women = list.filter(e => findStudent(e.nc)?.gender === 'F').length;
    const men = list.filter(e => findStudent(e.nc)?.gender === 'M').length;
    return { women, men, total: list.length };
}

/** Suma columna por columna (la primera columna es la etiqueta). */

// GUÍA: Auxiliar de sum filas: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: rows, label.
function sumRows(rows, label) {
    if (!rows.length) return [label];
    return [label, ...rows[0].slice(1).map((_, c) => rows.reduce((n, r) => n + (Number(r[c + 1]) || 0), 0))];
}

/**
 * Arma una tabla con una sección por categoría, subtotales y total general.
 * @param {string[]} columns
 * @param {function(object): Array} rowFor - Fila de una actividad (recibe la familia)
 */

// GUÍA: Auxiliar de construir category tabla: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: columns, rowFor.
function buildCategoryTable(columns, rowFor) {
    const families = getActivityFamilies();
    const sections = ACTIVITY_CATEGORIES.map(cat => {
        const rows = families.filter(f => f.category === cat.id).map(rowFor);
        return { title: cat.label, rows, subtotal: sumRows(rows, 'Subtotal') };
    }).filter(sec => sec.rows.length);
    return { columns, sections, total: sumRows(sections.map(sec => sec.subtotal), 'Total general') };
}