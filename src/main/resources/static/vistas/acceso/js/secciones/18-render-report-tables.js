/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 18 render report tables. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/18-render-report-tables.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   build, count, getAbandonData, reportCell, buildReportTableHTML, renderReportTables
 *   exportReporteGenero, buildReportSheet, downloadReport, buildReportPrintHTML, toggleAllCertificates, getSelectedCertificateIds
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   report-cards, .cert-check, .cert-check:checked
 */




'use strict';


/**
 * Catálogo de reportes. Para agregar uno nuevo basta con agregar una entrada.
 * - title: título de la tabla (también nombre de la hoja de Excel).
 * - description: texto de ayuda en pantalla.
 * - build(): regresa la tabla.
 */
const REPORTS = {
    genero: {
        title: 'Estudiantes inscritos por actividad',
        description: 'Cuántos estudiantes hay en cada actividad: mujeres, hombres y total.',
                 
build: () => {
            const valid = getCurrentPeriodEnrollments().filter(e => ROSTER_STATUSES.includes(e.status));
            return buildCategoryTable(['Actividad', 'Mujeres', 'Hombres', 'Total inscritos'], f => {
                const c = countByGender(valid.filter(e => e.activityName === f.name));
                return [f.name, c.women, c.men, c.total];
            });
        }
    },
    resultados: {
        title: 'Resultados por actividad',
        description: 'Grupos, inscritos, acreditados, no acreditados y bajas del periodo.',
                 
build: () => {
            const current = getCurrentPeriodEnrollments();
            return buildCategoryTable(['Actividad', 'Grupos', 'Inscritos', 'Acreditados', 'No acreditados', 'Bajas'], f => {
                const recs = current.filter(e => e.activityName === f.name);
                // GUÍA: Auxiliar de contar: revisar la transformación de entradas y el resultado utilizado por el módulo.
                // Entradas: st.
                const count = st => recs.filter(e => e.status === st).length;
                return [f.name, f.groups.length, recs.filter(e => ROSTER_STATUSES.includes(e.status)).length,
                    count('Acreditado'), count('No acreditado'), count('Baja')];
            });
        }
    },
    tipo: {
        title: 'Inscritos por tipo de grupo',
        description: 'Extraescolar o selectivo. Un estudiante solo puede tener uno de los dos en el semestre.',
                 
build: () => {
            const valid = getCurrentPeriodEnrollments().filter(e => ROSTER_STATUSES.includes(e.status));
            const pending = getCurrentPeriodEnrollments().filter(e => e.status === 'Pendiente' && e.groupType === GROUP_TYPES.SELECTIVO);
            const sections = ACTIVITY_CATEGORIES.map(cat => {
                const inCat = valid.filter(e => e.category === cat.id);
                const rows = Object.values(GROUP_TYPES).map(type => {
                    const c = countByGender(inCat.filter(e => (e.groupType || GROUP_TYPES.EXTRAESCOLAR) === type));
                    return [type, c.women, c.men, c.total];
                });
                return { title: cat.label, rows, subtotal: sumRows(rows, 'Subtotal') };
            });
            return {
                columns: ['Tipo de grupo', 'Mujeres', 'Hombres', 'Total inscritos'],
                sections,
                total: sumRows(sections.map(sec => sec.subtotal), 'Total general'),
                note: pending.length ? `Además hay ${pending.length} solicitud(es) a selectivo en revisión que todavía no se cuentan.` : ''
            };
        }
    },
    abandono: {
        title: 'Causas de abandono',
        description: 'Bajas del periodo agrupadas por la causa que se registró.',
                 
build: () => {
            const abandon = getAbandonData();
            const rows = abandon.map(r => [r.reason, r.count, `${Math.round(r.count / r.total * 100)}%`, r.activities.join(', ')]);
            return {
                columns: ['Causa', 'Bajas', 'Porcentaje', 'Actividades'],
                sections: [{ title: null, rows, subtotal: null }],
                total: rows.length ? ['Total', abandon[0].total, '100%', ''] : null,
                empty: 'No hay bajas registradas en el periodo.'
            };
        }
    }
};

/** @returns {Array<{reason, count, activities, total}>} causas de abandono del periodo. */

// GUÍA: Consulta o preparación de obtener abandon datos. Revisar los criterios de selección y el resultado que usa la función llamadora.
function getAbandonData() {
    const drops = getCurrentPeriodEnrollments().filter(e => e.status === 'Baja');
    const map = {};
    drops.forEach(e => {
        const reason = e.dropReason || 'Sin causa registrada';
        if (!map[reason]) map[reason] = { reason, count: 0, activities: new Set() };
        map[reason].count++;
        map[reason].activities.add(e.activityName);
    });
    return Object.values(map).sort((a, b) => b.count - a.count).map(r => ({ ...r, activities: [...r.activities], total: drops.length }));
}

/** Celda de tabla: los números van centrados. */

// GUÍA: Auxiliar de reporte cell: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: value, tag = 'td'.
function reportCell(value, tag = 'td') {
    const isNumber = typeof value === 'number' || /^\d+%$/.test(String(value));
    return `<${tag}${isNumber ? ' class="text-center"' : ''}>${escapeHTML(value ?? '')}</${tag}>`;
}

/**
 * HTML de la tabla (se usa en pantalla y en el PDF).
 * @param {object} table - Resultado de REPORTS[x].build()
 * @param {boolean} forPrint - true: clases de la hoja impresa
 */

// GUÍA: Auxiliar de construir reporte tabla HTML: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: table, forPrint.
function buildReportTableHTML(table, forPrint) {
    const cols = table.columns.length;
    const rowClass = { section: forPrint ? 'cat' : 'module-row', subtotal: forPrint ? 'sub' : 'subtotal-row', total: forPrint ? 'sub' : 'total-row' };
    const hasRows = table.sections.some(sec => sec.rows.length);
    const body = !hasRows
        ? SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#html-local-1", [`${cols}`, `${table.empty || 'Sin datos en el periodo.'}`])
        : table.sections.map(sec => `
            ${sec.title ? SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#html-local-2", [`${rowClass.section}`, `${cols}`, `${escapeHTML(sec.title)}`]) : ''}
            ${sec.rows.map(r => SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#html-local-3", [`${r.map(v => reportCell(v)).join('')}`])).join('')}
            ${sec.subtotal ? SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#html-local-4", [`${rowClass.subtotal}`, `${sec.subtotal.map(v => reportCell(v)).join('')}`]) : ''}`).join('') +
          (table.total ? SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#html-local-5", [`${rowClass.total}`, `${table.total.map(v => reportCell(v)).join('')}`]) : '');
    return SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#buildReportTableHTML-1", [`${forPrint ? 'print-table report' : 'data-table report-table'}`, `${table.columns.map((c, i) => `<th${i ? ' class="text-center"' : ''}>${escapeHTML(c)}</th>`).join('')}`, `${body}`, `${table.note ? SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#html-local-6", [`${escapeHTML(table.note)}`]) : ''}`]);
}

/** Dibuja todas las tablas de la página de reportes (cada una con Excel y PDF). */
/**
 * Renderiza el panel de reportes obteniendo los datos agrupados desde el backend.
 * Actualmente conecta el reporte de distribución por género.
 *
 * @returns {Promise<void>} Promesa que se resuelve cuando los reportes se han dibujado.
 */
/**
 * Renderiza el panel de reportes obteniendo los datos agrupados desde el backend.
 * Actualmente conecta el reporte de distribución por género e incluye
 * la opción para exportar la información a un archivo de Excel.
 *
 * @returns {Promise<void>} Promesa que se resuelve cuando los reportes se han dibujado.
 */

// GUÍA: Prepara la presentación de reporte tables. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderReportTables() {
    const box = document.getElementById('report-cards');
    if (!box) return;

    box.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-1", []);

    try {
        const datosGenero = await peticionSQL('/api/secretaria/reportes/genero');

        let filasGenero = '';
        let totalMujeres = 0;
        let totalHombres = 0;
        let totalNoBinarios = 0;
        let totalOtros = 0;
        let totalSinDato = 0;
        let totalGeneral = 0;

        datosGenero.forEach(d => {
            // Convertimos a número de forma segura para evitar errores de suma
            const cantMujeres = Number(d.mujeres) || 0;
            const cantHombres = Number(d.hombres) || 0;
            const cantNoBinarios = Number(d.no_binarios) || 0;
            const cantOtros = Number(d.otros) || 0;
            const cantSinDato = Number(d.sin_dato) || 0;
            const cantTotal = Number(d.total) || 0;

            totalMujeres += cantMujeres;
            totalHombres += cantHombres;
            totalNoBinarios += cantNoBinarios;
            totalOtros += cantOtros;
            totalSinDato += cantSinDato;
            totalGeneral += cantTotal;

            filasGenero += SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#fragmento-1", [`${escapeHTML(d.actividad)}`, `${cantMujeres}`, `${cantHombres}`, `${cantNoBinarios}`, `${cantOtros}`, `${cantSinDato}`, `${cantTotal}`]);
        });

        filasGenero += SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-2", [`${totalMujeres}`, `${totalHombres}`, `${totalNoBinarios}`, `${totalOtros}`, `${totalSinDato}`, `${totalGeneral}`]);

        box.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-3", [`${filasGenero || SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-4", [])}`]);

    } catch (error) {
        box.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-5", [`${escapeHTML(error.message)}`]);
    }
}

/**
 * Exporta el reporte de estudiantes inscritos por actividad a un archivo de Excel.
 * Consulta los datos más recientes al backend, calcula los totales y genera el documento
 * utilizando la librería interna de generación de archivos.
 *
 * @returns {Promise<void>}
 */

// GUÍA: Auxiliar de exportar reporte genero: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/secretaria/reportes/genero.
async function exportReporteGenero() {
    if (!requirePermission('reportes.generar')) return;

    try {
        // Consultar los datos frescos de la base de datos
        const datosGenero = await peticionSQL('/api/secretaria/reportes/genero');

        // Preparar los encabezados y las filas
        const headers = ['Actividad', 'Mujeres', 'Hombres', 'No binarios', 'Otros', 'Sin dato', 'Total inscritos'];
        const rows = [];

        let totalMujeres = 0;
        let totalHombres = 0;
        let totalNoBinarios = 0;
        let totalOtros = 0;
        let totalSinDato = 0;
        let totalGeneral = 0;

        datosGenero.forEach(d => {
            const cantMujeres = Number(d.mujeres) || 0;
            const cantHombres = Number(d.hombres) || 0;
            const cantNoBinarios = Number(d.no_binarios) || 0;
            const cantOtros = Number(d.otros) || 0;
            const cantSinDato = Number(d.sin_dato) || 0;
            const cantTotal = Number(d.total) || 0;

            totalMujeres += cantMujeres;
            totalHombres += cantHombres;
            totalNoBinarios += cantNoBinarios;
            totalOtros += cantOtros;
            totalSinDato += cantSinDato;
            totalGeneral += cantTotal;

            rows.push([d.actividad, cantMujeres, cantHombres, cantNoBinarios, cantOtros, cantSinDato, cantTotal]);
        });

        // Agregar la fila de totales al final
        rows.push(['Total general', totalMujeres, totalHombres, totalNoBinarios, totalOtros, totalSinDato, totalGeneral]);

        // Llamar a la función existente que genera el archivo
        downloadExcel('reporte_alumnos_por_actividad.xlsx', headers, rows, 'Reporte de Inscritos por Actividad');

    } catch (error) {
        notify(`Error al exportar el reporte: ${error.message}`);
    }
}
/**
 * Filas de Excel de un reporte, con el estilo de cada fila (ver js/excel.js).
 * @returns {{rows: Array, styles: string[], widths: number[]}}
 */

// GUÍA: Auxiliar de construir reporte sheet: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: report.
function buildReportSheet(report) {
    const table = report.build();
    const rows = [[report.title],
        [`${MAP_CONFIG.institution} · Depto. de Actividades Extraescolares`],
        [`Periodo ${formatPeriod(SYSTEM_CONFIG.currentPeriod)} · Generado el ${formatDate(todayISO())}`], [], table.columns];
    const styles = ['title', 'subtitle', 'subtitle', undefined, 'header'];
    table.sections.forEach(sec => {
        if (sec.title) { rows.push([sec.title]); styles.push('section'); }
        sec.rows.forEach(r => { rows.push(r); styles.push(undefined); });
        if (sec.subtotal) { rows.push(sec.subtotal); styles.push('subtotal'); }
    });
    if (table.total) { rows.push(table.total); styles.push('total'); }
    if (table.note) { rows.push([], [table.note]); styles.push(undefined, 'subtitle'); }
    const widths = table.columns.map((c, i) => i === 0 ? 34 : (c === 'Actividades' ? 50 : 16));
    return { name: report.title, rows, styles, widths };
}

/**
 * Descarga un reporte (o todos) en Excel o PDF (UC-11).
 * PDF: se abre el diálogo de impresión → "Guardar como PDF".
 * @param {'PDF'|'Excel'} format
 * @param {string} [key] - Clave en REPORTS; sin clave = reporte completo
 */

// GUÍA: Auxiliar de descargar reporte: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: format, key.
function downloadReport(format, key) {
    if (!requirePermission('reportes.generar')) return;
    const selected = key ? [REPORTS[key]] : Object.values(REPORTS);
    try {
        if (format === 'PDF') {
            printDocument(buildReportPrintHTML(selected));
        } else {
            const name = key ? slugify(REPORTS[key].title) : 'reporte_completo';
            downloadBlob(createXLSX(selected.map(buildReportSheet)), `${name}_${SYSTEM_CONFIG.currentPeriod}.xlsx`);
        }
        logEvent('Reporte', `${key ? REPORTS[key].title : 'Reporte completo'} en ${format}`);
    } catch (error) {
        notify(`❌ No se pudo generar el reporte: ${error.message}`);
    }
}

/** HTML imprimible (se guarda como PDF desde el diálogo de impresión). */

// GUÍA: Auxiliar de construir reporte imprimir HTML: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: reports.
function buildReportPrintHTML(reports) {
    return SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#buildReportPrintHTML-1", [`${buildPrintHeader(`${reports.length === 1 ? reports[0].title : 'Reporte del periodo'} · ${formatPeriod(SYSTEM_CONFIG.currentPeriod)}`)}`, `${formatLongDate(todayISO())}`, `${reports.map(r => `${reports.length > 1 ? SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#html-local-7", [`${escapeHTML(r.title)}`]) : ''}${buildReportTableHTML(r.build(), true)}`).join('')}`]);
}

/* ---------- 23.10 Secretaría: constancias por bloque ---------- */

/** Constancia que se está viendo en la ventana emergente. */
let viewedCertificateId = null;

/** Marca o desmarca todas las constancias visibles. */

// GUÍA: Auxiliar de alternar all constancias: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: .cert-check.
// Entradas: checked.
function toggleAllCertificates(checked) {
    document.querySelectorAll('.cert-check').forEach(cb => { cb.checked = checked; });
}

/** @returns {string[]} IDs de inscripción seleccionados en la tabla. */

// GUÍA: Consulta o preparación de obtener seleccionados constancia ids. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Busca elementos: .cert-check:checked.
function getSelectedCertificateIds() {
    return [...document.querySelectorAll('.cert-check:checked')].map(cb => cb.value);
}