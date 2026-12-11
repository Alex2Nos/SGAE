// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/17-render-secretaria-lists.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método buildPrintHeader: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildPrintHeader(title) {
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#buildPrintHeader-1", [`${escapeHTML(MAP_CONFIG.institution)}`, `${escapeHTML(title)}`]);
}


// [BÁSICO] Función/método printAttendanceList: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function printAttendanceList(activityId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('listas.descargar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(activityId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!act) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ Selecciona un grupo.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const roster = getGroupRoster(act.id);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cols = SYSTEM_CONFIG.printListColumns;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const dateCells = Array.from({ length: cols }, () => '<td class="date-col"></td>').join('');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const blankRows = Array.from({ length: 5 }, (_, i) =>
        `<tr><td>${roster.length + i + 1}</td><td></td><td></td>${dateCells}</tr>`).join('');

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    printDocument(SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#printAttendanceList-1", [`${buildPrintHeader('Lista de asistencia')}`, `${escapeHTML(act.name)}`, `${escapeHTML(act.group)}`, `${escapeHTML(act.schedule)}`, `${formatPeriod(act.period)}`, `${escapeHTML(act.teacher)}`, `${escapeHTML(act.location)}`, `${Array.from({ length: cols }, () => '<th class="date-col">Fecha<br>____</th>').join('')}`, `${roster.map((enr, i) => `<tr><td>${i + 1}</td><td>${enr.nc}</td><td>${escapeHTML(findStudent(enr.nc)?.name || '')}</td>${dateCells}</tr>`).join('')}`, `${blankRows}`, `${roster.length}`]));
}


// [BÁSICO] Función/método downloadGroupList: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function downloadGroupList(activityId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('listas.descargar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(activityId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!act) return;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = getGroupRoster(act.id).map(enr => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const pct = getAttendancePct(enr);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const result = computeFinalGrade(act.id, enr);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return [enr.nc, findStudent(enr.nc)?.name || '', findStudent(enr.nc)?.career || '', act.name, act.group, act.schedule,
            pct === null ? '' : pct + '%', result.value ?? 'Pendiente'];
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    downloadExcel(`lista_${act.name.replace(/[^\wÁÉÍÓÚÑáéíóúñ]+/g, '_')}_${act.group}.xlsx`,
        ['Matrícula', 'Estudiante', 'Carrera', 'Actividad', 'Grupo', 'Horario', 'Asistencia', 'Calificación final'], rows);
}




// [BÁSICO] Función/método renderSecretariaLists: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderSecretariaLists() {
    // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const select = document.getElementById('sec-list-group');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('sec-list-tbody');
    // [PRO] Consulta SQL: SELECT pide columnas; FROM indica tabla; JOIN relaciona registros; WHERE filtra. INSERT/UPDATE/DELETE modifican datos. No alteres la autorización o filtros de identificación. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecut…
    if (!select || !tbody) return;

    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const grupos = await peticionSQL('/api/secretaria/grupos');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!grupos.length) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-1", []);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return;
        }
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const valorAnterior = select.value;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        select.innerHTML = grupos.map(g => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const estado = g.estado_grupo === 'Activo' ? '' : ` [${g.estado_grupo}]`;
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return `<option value="${g.id_grupo}">${escapeHTML(g.nombre_actividad)} · ${escapeHTML(g.nombre_grupo)} · ${escapeHTML(g.periodo)}${estado}</option>`;
        }).join('');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (valorAnterior && [...select.options].some(o => o.value === valorAnterior))
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            select.value = valorAnterior;
    } catch (e) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-2", [`${escapeHTML(e.message)}`]);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const idGrupo = select.value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!idGrupo) return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-3", []);

    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const alumnos = await peticionSQL(`/api/secretaria/listas/${idGrupo}`);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const info = document.getElementById('sec-list-info');
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (info) info.textContent = `${alumnos.length} estudiante${alumnos.length !== 1 ? 's' : ''} inscrito${alumnos.length !== 1 ? 's' : ''} · SQL Server`;

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const estadoClass = {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            'Inscrito':      'badge-success',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            'Acreditado':    'badge-info',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            'No acreditado': 'badge-danger',
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            'Pendiente':     'badge-warning'
        };

        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        tbody.innerHTML = alumnos.length ? alumnos.map((al, i) => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cls = estadoClass[al.estado] || 'badge-secondary';
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            const admision = al.estado_admision && al.estado_admision !== 'Sin validar'
                ? `<small class="muted" style="display:block;margin-top:2px;">${escapeHTML(al.estado_admision)}</small>` : '';
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const extra = [
                al.turno && al.turno !== '—' ? escapeHTML(al.turno) : null,
                al.semestre ? `Sem. ${al.semestre}` : null
            ].filter(Boolean).join(' · ');
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#fragmento-1", [`${i + 1}`, `${escapeHTML(al.matricula)}`, `${escapeHTML(al.nombre)}`, `${escapeHTML(al.carrera || '—')}`, `${extra ? `<small class="muted" style="display:block;">${extra}</small>` : ''}`, `${cls}`, `${escapeHTML(al.estado)}`, `${admision}`]);
        }).join('')
            : SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-4", []);

    } catch (error) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderSecretariaLists-5", [`${escapeHTML(error.message)}`]);
    }
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const MOVEMENT_TYPES = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    entrada: { label: 'Entrada (compra o donación)',      
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
apply: (item, n) => { item.qty += n; } },
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    prestamo: { label: 'Salida por préstamo',      
// [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
check: (item, n) => item.qty - item.loan >= n, error: 'No hay suficientes unidades disponibles.',      
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
apply: (item, n) => { item.loan += n; } },
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    devolucion: { label: 'Devolución de préstamo', check: (item, n) => item.loan >= n, error: 'No hay tantas unidades en préstamo.',      
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
apply: (item, n) => { item.loan -= n; } },
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    baja: { label: 'Baja por daño o pérdida',      
// [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
check: (item, n) => item.qty - item.loan >= n, error: 'Solo se pueden dar de baja unidades disponibles.',      
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
apply: (item, n) => { item.qty -= n; } }
};


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let movementItemId = null;


// [BÁSICO] Función/método openMovementForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openMovementForm(itemId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('inventario.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const item = inventoryState.find(i => i.id === itemId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!item) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    movementItemId = itemId;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('movement-form').reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearFormErrors('movement-form');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('movement-title').textContent = `Movimiento · ${item.name}`;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('movement-stock').textContent =
        `Existencia: ${item.qty} · En préstamo: ${item.loan} · Disponible: ${item.qty - item.loan}`;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('movement-type').innerHTML = Object.entries(MOVEMENT_TYPES)
        .map(([key, t]) => `<option value="${key}">${t.label}</option>`).join('');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-movement');
}


// [BÁSICO] Función/método handleMovementSubmit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleMovementSubmit(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('inventario.gestionar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const item = inventoryState.find(i => i.id === movementItemId);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const type = MOVEMENT_TYPES[document.getElementById('movement-type').value];
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const qty = Number(document.getElementById('movement-qty').value);

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!setFieldError('movement-qty', Number.isInteger(qty) && qty > 0 ? '' : 'Escribe una cantidad entera mayor a 0.')) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (type.check && !type.check(item, qty)) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        setFieldError('movement-qty', type.error);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    type.apply(item, qty);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    inventoryMovements.unshift({
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        date: todayISO(),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        itemId: item.id,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        type: document.getElementById('movement-type').value,
        qty,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        note: document.getElementById('movement-note').value.trim(),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        by: currentUser?.name || ''
    });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    closeModal('modal-movement');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Inventario', `${MOVEMENT_TYPES[inventoryMovements[0].type].label} · ${item.name} · ${inventoryMovements[0].qty}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('✅ Movimiento registrado.');
}


// [BÁSICO] Función/método renderInventoryMovements: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderInventoryMovements() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('inventory-moves-tbody');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = inventoryMovements.slice(0, 12);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    tbody.innerHTML = rows.length ? rows.map(m => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const item = inventoryState.find(i => i.id === m.itemId);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const sign = ['entrada', 'devolucion'].includes(m.type) ? '+' : '−';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#fragmento-2", [`${formatDate(m.date)}`, `${escapeHTML(item?.name || m.itemId)}`, `${MOVEMENT_TYPES[m.type].label}`, `${sign}`, `${m.qty}`, `${escapeHTML(m.note || '—')}`, `${escapeHTML(m.by || '—')}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/17-render-secretaria-lists#renderInventoryMovements-1", []);
}



// [BÁSICO] Función/método getCurrentPeriodEnrollments: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getCurrentPeriodEnrollments() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return enrollmentsState.filter(e => e.period === SYSTEM_CONFIG.currentPeriod);
}


// [BÁSICO] Función/método countByGender: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function countByGender(list) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const women = list.filter(e => findStudent(e.nc)?.gender === 'F').length;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const men = list.filter(e => findStudent(e.nc)?.gender === 'M').length;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return { women, men, total: list.length };
}


// [BÁSICO] Función/método sumRows: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function sumRows(rows, label) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!rows.length) return [label];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return [label, ...rows[0].slice(1).map((_, c) => rows.reduce((n, r) => n + (Number(r[c + 1]) || 0), 0))];
}


// [BÁSICO] Función/método buildCategoryTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildCategoryTable(columns, rowFor) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const families = getActivityFamilies();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const sections = ACTIVITY_CATEGORIES.map(cat => {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const rows = families.filter(f => f.category === cat.id).map(rowFor);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return { title: cat.label, rows, subtotal: sumRows(rows, 'Subtotal') };
    }).filter(sec => sec.rows.length);
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return { columns, sections, total: sumRows(sections.map(sec => sec.subtotal), 'Total general') };
}