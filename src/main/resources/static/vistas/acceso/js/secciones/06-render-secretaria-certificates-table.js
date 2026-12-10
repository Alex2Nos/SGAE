/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/secciones/06-render-secretaria-certificates-table.js
 * PARA QUÉ SIRVE: Acciones de acceso: 06 render secretaria certificates table. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L48–54 | Función getMissingData | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: enr | llamadas: findStudent, missing.push, getAttendancePct | controles/rutas:
 * L70–78 | Función renderSecretariaCertificatesTable | Prepara o actualiza lo que se muestra en pantalla. | Entradas: | llamadas: document.getElementById, SGAEVistaHTML.render | controles/rutas: sec-certificates-tbody, vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaCertificatesTable-1, sec-kpi-certificates | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/06-render-secretaria-certificates-table.html:30 (Plantilla); src/main/resources/static/vistas/acceso/index.html:1258 (Control); src/main/resources/static/vistas/acceso/index.html:1258 (HTML)
 * L71 | Control sec-certificates-tbody | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:1302 (Control); src/main/resources/static/vistas/acceso/index.html:1302 (HTML)
 * L76 | Control sec-kpi-certificates | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:1258 (Control); src/main/resources/static/vistas/acceso/index.html:1258 (HTML)
 * L90–93 | Función renderSecretariaValidationTable | Prepara o actualiza lo que se muestra en pantalla. | Entradas: | llamadas: document.getElementById, SGAEVistaHTML.render | controles/rutas: sec-validation-tbody, vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaValidationTable-1 | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/06-render-secretaria-certificates-table.html:32 (Plantilla); src/main/resources/static/vistas/acceso/index.html:1367 (Control); src/main/resources/static/vistas/acceso/index.html:1367 (HTML)
 * L91 | Control sec-validation-tbody | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:1367 (Control); src/main/resources/static/vistas/acceso/index.html:1367 (HTML)
 * L101–127 | Función renderSecretariaStudentsTable | Prepara o actualiza lo que se muestra en pantalla. | Entradas: | llamadas: document.getElementById, SGAEVistaHTML.render, peticionSQL, alumnos.map(st => { // Contamos cuántas actividades tiene el estudiante const count = enrollmentsState.filter(e => e.nc === st.nc).length; return SGAEVistaHTML.render ("vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-1", [`${st.nc}`, `${escapeHTML(st.name)}`, `${escapeHTML(st.career || '—')}`, `${GENDERS[st.gender] || st.gender || '—'}`, `${escapeHTML(st.turno || 'Sin turno')}`, `${escapeHTML(st.periodo || 'Sin periodo')}`, `${st.estado === 'Baja' ? '(Baja)' : ''}`, `${count}`, `${(currentRole === 'departamento' || currentRole === 'secretaria') && st.idSql ? SGAEVistaHTML.render ("vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-2", [`${st.idSql}`, `${st.idSql}`]) : ''}`]); }).join, alumnos.map, enrollmentsState.filter, escapeHTML | controles/rutas: sec-students-tbody, vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-1, /api/estudiantes, , vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-1, vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-2, vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-2, vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-3 | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/06-render-secretaria-certificates-table.html:34 (Plantilla); src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/06-render-secretaria-certificates-table.html:36 (Plantilla); src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/06-render-secretaria-certificates-table.html:48 (Plantilla)
 * L102 | Control sec-students-tbody | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:1395 (HTML); src/main/resources/static/vistas/acceso/index.html:1395 (Control)
 * L109 | Ruta /api/estudiantes | Solicitud al servidor; mantenga los nombres y datos acordados.
 * L150–152 | Función viewCertificate | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: enrollmentId | llamadas: window.location.assign | controles/rutas:
 * L159–198 | Función handleCreateStudent | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: event | llamadas: event.preventDefault, event.currentTarget.reportValidity, requirePermission, document.getElementById('stu-nc').value.trim, document.getElementById, document.getElementById('stu-name').value.trim, document.getElementById('stu-paterno').value.trim, document.getElementById('stu-materno').value.trim, Number, peticionSQL, JSON.stringify, closeModal | controles/rutas: stu-nc, stu-name, stu-paterno, stu-materno, stu-career, stu-gender, stu-turno, stu-periodo | Buscar también: src/main/resources/static/vistas/acceso/index.html:2448 (Campo); src/main/resources/static/vistas/acceso/index.html:2448 (HTML); src/main/resources/static/vistas/acceso/index.html:2453 (HTML)
 * L166 | Control stu-nc | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2448 (HTML); src/main/resources/static/vistas/acceso/index.html:2448 (Campo); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:160 (Control)
 * L167 | Control stu-name | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2453 (Campo); src/main/resources/static/vistas/acceso/index.html:2453 (HTML); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:161 (Control)
 * L168 | Control stu-paterno | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2456 (HTML); src/main/resources/static/vistas/acceso/index.html:2456 (Campo); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:162 (Uso en JS)
 * L169 | Control stu-materno | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2458 (Campo); src/main/resources/static/vistas/acceso/index.html:2458 (HTML); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:163 (Uso en JS)
 * L170 | Control stu-career | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2462 (Campo); src/main/resources/static/vistas/acceso/index.html:2462 (HTML); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:123 (Control)
 * L171 | Control stu-gender | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2468 (HTML); src/main/resources/static/vistas/acceso/index.html:2468 (Campo); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:124 (Uso en JS)
 * L172 | Control stu-turno | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2473 (HTML); src/main/resources/static/vistas/acceso/index.html:2473 (Campo); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:102 (Uso en JS)
 * L173 | Control stu-periodo | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2475 (HTML); src/main/resources/static/vistas/acceso/index.html:2475 (Campo); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:95 (Uso en JS)
 * L178 | Ruta /api/estudiantes | Solicitud al servidor; mantenga los nombres y datos acordados.
 * L178 | Ruta /api/estudiantes/${id} | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/alumnos/EstudianteController.java:61 (Ruta Java Put); src/main/java/sgae/modulos/alumnos/EstudianteController.java:75 (Ruta Java Delete)
 * L210–213 | Función exportHistoryExcel | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: requirePermission, window.location.assign | controles/rutas:
 * L219–222 | Función exportCertificatesExcel | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: requirePermission, window.location.assign | controles/rutas:
 */




'use strict';


/**
 * Lista de datos faltantes de una inscripción (UC-08 p3).
 * @returns {string[]}
 */

// GUÍA: Consulta o preparación de obtener faltantes datos. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Entradas: enr.
function getMissingData(enr) {
    const missing = [];
    if (!findStudent(enr.nc)) missing.push('alumno en padrón');
    if (enr.finalGrade === null) missing.push('calificación final');
    if (getAttendancePct(enr) === null) missing.push('asistencia');
    return missing;
}

/** Inscripciones que la Secretaria puede validar (ya cursando o concluidas). */



/** Tabla de constancias (solo estudiantes acreditados). */
/**
 * Renderiza la tabla de constancias de los estudiantes acreditados.
 * Consulta el backend para verificar quién ya tiene folio y quién está pendiente.
 *
 * @returns {Promise<void>} Promesa que se resuelve al dibujar la tabla.
 */

// GUÍA: Prepara la presentación de secretaria constancias tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderSecretariaCertificatesTable() {
    const tbody = document.getElementById('sec-certificates-tbody');
    if (!tbody) return;

    // N01: la interfaz antigua usa un almacén local, incompatible con folios históricos y el libro real.
    tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaCertificatesTable-1", []);
    const kpi=document.getElementById('sec-kpi-certificates');if(kpi)kpi.innerText='—';

}
/** Tabla de validación de calificaciones y asistencia. */
/**
 * Renderiza la tabla de registros pendientes de validación.
 * Consume los datos del endpoint en Java y actualiza la interfaz gráfica
 * para reflejar el estado real de la base de datos.
 *
 * @returns {Promise<void>} Promesa que se resuelve cuando la tabla se ha dibujado.
 */

// GUÍA: Prepara la presentación de secretaria validation tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderSecretariaValidationTable() {
    const tbody=document.getElementById('sec-validation-tbody');
    if(tbody)tbody.innerHTML=SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaValidationTable-1", []);
}

/** Tabla del padrón de estudiantes. */
/** Tabla del padrón de estudiantes. */
/** Tabla del padrón de estudiantes. */

// GUÍA: Prepara la presentación de secretaria students tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderSecretariaStudentsTable() {
    const tbody = document.getElementById('sec-students-tbody');
    if (!tbody) return;

    tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-1", []);

    try {
        // Consumimos el Endpoint POO (GET /api/estudiantes)
        const alumnos = await peticionSQL('/api/estudiantes');

        // Sincronizamos el estado global (para que el resto del sistema sepa quiénes son)
        studentsState = alumnos;

        tbody.innerHTML = alumnos.length ? alumnos.map(st => {
                // Contamos cuántas actividades tiene el estudiante
                const count = enrollmentsState.filter(e => e.nc === st.nc).length;

                return SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-1", [`${st.nc}`, `${escapeHTML(st.name)}`, `${escapeHTML(st.career || '—')}`, `${GENDERS[st.gender] || st.gender || '—'}`, `${escapeHTML(st.turno || 'Sin turno')}`, `${escapeHTML(st.periodo || 'Sin periodo')}`, `${st.estado === 'Baja' ? '(Baja)' : ''}`, `${count}`, `${(currentRole === 'departamento' || currentRole === 'secretaria') && st.idSql ?
                    SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-2", [`${st.idSql}`, `${st.idSql}`])
                    : ''}`]);
            }).join('')
            : SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-2", []);

    } catch (error) {
        tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-3", [`${escapeHTML(error.message)}`]);
    }
}
/** Marca un registro como validado si sus datos están completos. */
/** Marca un registro como validado en SQL Server. */



/**
 * Genera la constancia de terminación (UC-08). Requiere estatus Acreditado,
 * información validada y datos completos; si falta algo, informa qué falta.
 */
/**
 * Solicita al backend la generación de una constancia para una inscripción.
 *
 * @param {number} enrollmentId - ID de la inscripción a acreditar.
 * @returns {Promise<void>}
 */


/** Muestra la constancia en un modal listo para imprimir. */

// GUÍA: Auxiliar de view constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Puede cambiar la dirección del navegador.
// Entradas: enrollmentId.
function viewCertificate(enrollmentId) {
    window.location.assign('/vistas/secretaria/index.html');
}

/** Da de alta un estudiante en el padrón (carga de datos). */

// GUÍA: Auxiliar de procesar crear estudiante: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/estudiantes/${id}, /api/estudiantes.
// Entradas: event.
async function handleCreateStudent(event) {
    event.preventDefault();
    if(!event.currentTarget.reportValidity()) return;
    if (!requirePermission('datos.cargar')) return;

    // 1. Armamos el objeto
    const alumno = {
        nc: document.getElementById('stu-nc').value.trim(),
        name: document.getElementById('stu-name').value.trim(),
        paterno: document.getElementById('stu-paterno').value.trim(),
        materno: document.getElementById('stu-materno').value.trim(),
        career: document.getElementById('stu-career').value,
        gender: document.getElementById('stu-gender').value,
        turnoId: Number(document.getElementById('stu-turno').value) || null,
        periodoId: Number(document.getElementById('stu-periodo').value) || null
    };

    try {
        const id = editingStudentId; // Variable global que definimos antes
        const url = id ? `/api/estudiantes/${id}` : '/api/estudiantes';
        const method = id ? 'PUT' : 'POST';

        await peticionSQL(url, {
            method: method,
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify(alumno)
        });

        editingStudentId = null; // Limpiamos el ID
        closeModal('modal-student'); // Cerramos ventana
        event.target.reset(); // Limpiamos formulario

        // Refrescamos la tabla inmediatamente
        await renderSecretariaStudentsTable();

        notify(`✅ Estudiante ${method === 'PUT' ? 'actualizado' : 'registrado'} correctamente.`);
    } catch(e) {
        notify('❌ Error al guardar: ' + e.message);
    }
}

/** Exporta todo el historial de actividades a Excel (UC-10). */
/**
 * Exporta el historial completo de actividades a un archivo de Excel.
 * Consume los datos reales desde el backend en lugar de usar la memoria local.
 *
 * @returns {Promise<void>}
 */

// GUÍA: Auxiliar de exportar historial excel: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Puede cambiar la dirección del navegador.
async function exportHistoryExcel() {
    if (!requirePermission('historial.exportar')) return;
    window.location.assign('/vistas/secretaria/index.html');
}

/** Exporta las constancias generadas a Excel (UC-10). */

// GUÍA: Auxiliar de exportar constancias excel: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Puede cambiar la dirección del navegador.
function exportCertificatesExcel() {
    if (!requirePermission('historial.exportar')) return;
    window.location.assign('/vistas/secretaria/index.html');
}

/* ==========================================================================
   9. VISTA ESTUDIANTE
   ========================================================================== */

/** Constancia seleccionada por el estudiante (si tiene más de una). */
let selectedStudentCertificateId = null;