/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Acceso e Invitados: mostrar secretaria constancias tabla. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/acceso/js/secciones/06-render-secretaria-certificates-table.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: getMissingData, renderSecretariaCertificatesTable, renderSecretariaValidationTable, renderSecretariaStudentsTable, viewCertificate, handleCreateStudent, exportHistoryExcel, exportCertificatesExcel.
 * Segmentos API: /api/estudiantes, /api/estudiantes/${id}.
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
    tbody.innerHTML = SGCCVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaCertificatesTable-1", []);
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
    if(tbody)tbody.innerHTML=SGCCVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaValidationTable-1", []);
}

/** Tabla del padrón de estudiantes. */
/** Tabla del padrón de estudiantes. */
/** Tabla del padrón de estudiantes. */

// GUÍA: Prepara la presentación de secretaria students tabla. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderSecretariaStudentsTable() {
    const tbody = document.getElementById('sec-students-tbody');
    if (!tbody) return;

    tbody.innerHTML = SGCCVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-1", []);

    try {
        // Consumimos el Endpoint POO (GET /api/estudiantes)
        const alumnos = await peticionSQL('/api/estudiantes');

        // Sincronizamos el estado global (para que el resto del sistema sepa quiénes son)
        studentsState = alumnos;

        tbody.innerHTML = alumnos.length ? alumnos.map(st => {
                // Contamos cuántas actividades tiene el estudiante
                const count = enrollmentsState.filter(e => e.nc === st.nc).length;

                return SGCCVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-1", [`${st.nc}`, `${escapeHTML(st.name)}`, `${escapeHTML(st.career || '—')}`, `${GENDERS[st.gender] || st.gender || '—'}`, `${escapeHTML(st.turno || 'Sin turno')}`, `${escapeHTML(st.periodo || 'Sin periodo')}`, `${st.estado === 'Baja' ? '(Baja)' : ''}`, `${count}`, `${(currentRole === 'departamento' || currentRole === 'secretaria') && st.idSql ?
                    SGCCVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-2", [`${st.idSql}`, `${st.idSql}`])
                    : ''}`]);
            }).join('')
            : SGCCVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-2", []);

    } catch (error) {
        tbody.innerHTML = SGCCVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-3", [`${escapeHTML(error.message)}`]);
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