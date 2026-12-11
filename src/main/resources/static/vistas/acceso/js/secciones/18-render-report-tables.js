// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/18-render-report-tables.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const REPORTS = {
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    genero: {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        title: 'Estudiantes inscritos por actividad',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        description: 'Cuántos estudiantes hay en cada actividad: mujeres, hombres y total.',
                 
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
build: () => {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const valid = getCurrentPeriodEnrollments().filter(e => ROSTER_STATUSES.includes(e.status));
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return buildCategoryTable(['Actividad', 'Mujeres', 'Hombres', 'Total inscritos'], f => {
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const c = countByGender(valid.filter(e => e.activityName === f.name));
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return [f.name, c.women, c.men, c.total];
            });
        }
    },
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    resultados: {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        title: 'Resultados por actividad',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        description: 'Grupos, inscritos, acreditados, no acreditados y bajas del periodo.',
                 
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
build: () => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const current = getCurrentPeriodEnrollments();
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return buildCategoryTable(['Actividad', 'Grupos', 'Inscritos', 'Acreditados', 'No acreditados', 'Bajas'], f => {
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const recs = current.filter(e => e.activityName === f.name);
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const count = st => recs.filter(e => e.status === st).length;
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return [f.name, f.groups.length, recs.filter(e => ROSTER_STATUSES.includes(e.status)).length,
                    count('Acreditado'), count('No acreditado'), count('Baja')];
            });
        }
    },
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    tipo: {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        title: 'Inscritos por tipo de grupo',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        description: 'Extraescolar o selectivo. Un estudiante solo puede tener uno de los dos en el semestre.',
                 
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
build: () => {
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const valid = getCurrentPeriodEnrollments().filter(e => ROSTER_STATUSES.includes(e.status));
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const pending = getCurrentPeriodEnrollments().filter(e => e.status === 'Pendiente' && e.groupType === GROUP_TYPES.SELECTIVO);
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const sections = ACTIVITY_CATEGORIES.map(cat => {
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const inCat = valid.filter(e => e.category === cat.id);
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const rows = Object.values(GROUP_TYPES).map(type => {
                    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                    const c = countByGender(inCat.filter(e => (e.groupType || GROUP_TYPES.EXTRAESCOLAR) === type));
                    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                    return [type, c.women, c.men, c.total];
                });
                // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return { title: cat.label, rows, subtotal: sumRows(rows, 'Subtotal') };
            });
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                columns: ['Tipo de grupo', 'Mujeres', 'Hombres', 'Total inscritos'],
                sections,
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
                total: sumRows(sections.map(sec => sec.subtotal), 'Total general'),
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                note: pending.length ? `Además hay ${pending.length} solicitud(es) a selectivo en revisión que todavía no se cuentan.` : ''
            };
        }
    },
    // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
    abandono: {
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        title: 'Causas de abandono',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        description: 'Bajas del periodo agrupadas por la causa que se registró.',
                 
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
build: () => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const abandon = getAbandonData();
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const rows = abandon.map(r => [r.reason, r.count, `${Math.round(r.count / r.total * 100)}%`, r.activities.join(', ')]);
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                columns: ['Causa', 'Bajas', 'Porcentaje', 'Actividades'],
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                sections: [{ title: null, rows, subtotal: null }],
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                total: rows.length ? ['Total', abandon[0].total, '100%', ''] : null,
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                empty: 'No hay bajas registradas en el periodo.'
            };
        }
    }
};


// [BÁSICO] Función/método getAbandonData: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getAbandonData() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const drops = getCurrentPeriodEnrollments().filter(e => e.status === 'Baja');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const map = {};
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    drops.forEach(e => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const reason = e.dropReason || 'Sin causa registrada';
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (!map[reason]) map[reason] = { reason, count: 0, activities: new Set() };
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        map[reason].count++;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        map[reason].activities.add(e.activityName);
    });
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return Object.values(map).sort((a, b) => b.count - a.count).map(r => ({ ...r, activities: [...r.activities], total: drops.length }));
}


// [BÁSICO] Función/método reportCell: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function reportCell(value, tag = 'td') {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const isNumber = typeof value === 'number' || /^\d+%$/.test(String(value));
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return `<${tag}${isNumber ? ' class="text-center"' : ''}>${escapeHTML(value ?? '')}</${tag}>`;
}


// [BÁSICO] Función/método buildReportTableHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildReportTableHTML(table, forPrint) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cols = table.columns.length;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rowClass = { section: forPrint ? 'cat' : 'module-row', subtotal: forPrint ? 'sub' : 'subtotal-row', total: forPrint ? 'sub' : 'total-row' };
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const hasRows = table.sections.some(sec => sec.rows.length);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const body = !hasRows
        ? `<tr><td colspan="${cols}" class="empty-state">${table.empty || 'Sin datos en el periodo.'}</td></tr>`
        : table.sections.map(sec => `
            ${sec.title ? `<tr class="${rowClass.section}"><td colspan="${cols}">${escapeHTML(sec.title)}</td></tr>` : ''}
            ${sec.rows.map(r => `<tr>${r.map(v => reportCell(v)).join('')}</tr>`).join('')}
            ${sec.subtotal ? `<tr class="${rowClass.subtotal}">${sec.subtotal.map(v => reportCell(v)).join('')}</tr>` : ''}`).join('') +
          (table.total ? `<tr class="${rowClass.total}">${table.total.map(v => reportCell(v)).join('')}</tr>` : '');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
    return SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#buildReportTableHTML-1", [`${forPrint ? 'print-table report' : 'data-table report-table'}`, `${table.columns.map((c, i) => `<th${i ? ' class="text-center"' : ''}>${escapeHTML(c)}</th>`).join('')}`, `${body}`, `${table.note ? `<p class="muted" style="margin-top: 0.5rem;">${escapeHTML(table.note)}</p>` : ''}`]);
}


// [BÁSICO] Función/método renderReportTables: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderReportTables() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const box = document.getElementById('report-cards');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!box) return;

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    box.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-1", []);

    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const datosGenero = await peticionSQL('/api/secretaria/reportes/genero');

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let filasGenero = '';
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalMujeres = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalHombres = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalNoBinarios = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalOtros = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalSinDato = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalGeneral = 0;

        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        datosGenero.forEach(d => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantMujeres = Number(d.mujeres) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantHombres = Number(d.hombres) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantNoBinarios = Number(d.no_binarios) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantOtros = Number(d.otros) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantSinDato = Number(d.sin_dato) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantTotal = Number(d.total) || 0;

            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalMujeres += cantMujeres;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalHombres += cantHombres;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalNoBinarios += cantNoBinarios;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalOtros += cantOtros;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalSinDato += cantSinDato;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalGeneral += cantTotal;

            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            filasGenero += SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#fragmento-1", [`${escapeHTML(d.actividad)}`, `${cantMujeres}`, `${cantHombres}`, `${cantNoBinarios}`, `${cantOtros}`, `${cantSinDato}`, `${cantTotal}`]);
        });

        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        filasGenero += SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-2", [`${totalMujeres}`, `${totalHombres}`, `${totalNoBinarios}`, `${totalOtros}`, `${totalSinDato}`, `${totalGeneral}`]);

        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        box.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-3", [`${filasGenero || SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-4", [])}`]);

    } catch (error) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        box.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#renderReportTables-5", [`${escapeHTML(error.message)}`]);
    }
}


// [BÁSICO] Función/método exportReporteGenero: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function exportReporteGenero() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('reportes.generar')) return;

    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const datosGenero = await peticionSQL('/api/secretaria/reportes/genero');

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const headers = ['Actividad', 'Mujeres', 'Hombres', 'No binarios', 'Otros', 'Sin dato', 'Total inscritos'];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const rows = [];

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalMujeres = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalHombres = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalNoBinarios = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalOtros = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalSinDato = 0;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let totalGeneral = 0;

        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        datosGenero.forEach(d => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantMujeres = Number(d.mujeres) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantHombres = Number(d.hombres) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantNoBinarios = Number(d.no_binarios) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantOtros = Number(d.otros) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantSinDato = Number(d.sin_dato) || 0;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const cantTotal = Number(d.total) || 0;

            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalMujeres += cantMujeres;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalHombres += cantHombres;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalNoBinarios += cantNoBinarios;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalOtros += cantOtros;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalSinDato += cantSinDato;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            totalGeneral += cantTotal;

            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            rows.push([d.actividad, cantMujeres, cantHombres, cantNoBinarios, cantOtros, cantSinDato, cantTotal]);
        });

        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        rows.push(['Total general', totalMujeres, totalHombres, totalNoBinarios, totalOtros, totalSinDato, totalGeneral]);

        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        downloadExcel('reporte_alumnos_por_actividad.xlsx', headers, rows, 'Reporte de Inscritos por Actividad');

    } catch (error) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`Error al exportar el reporte: ${error.message}`);
    }
}

// [BÁSICO] Función/método buildReportSheet: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildReportSheet(report) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const table = report.build();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows = [[report.title],
        [`${MAP_CONFIG.institution} · Depto. de Actividades Extraescolares`],
        [`Periodo ${formatPeriod(SYSTEM_CONFIG.currentPeriod)} · Generado el ${formatDate(todayISO())}`], [], table.columns];
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const styles = ['title', 'subtitle', 'subtitle', undefined, 'header'];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    table.sections.forEach(sec => {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (sec.title) { rows.push([sec.title]); styles.push('section'); }
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        sec.rows.forEach(r => { rows.push(r); styles.push(undefined); });
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (sec.subtotal) { rows.push(sec.subtotal); styles.push('subtotal'); }
    });
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (table.total) { rows.push(table.total); styles.push('total'); }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (table.note) { rows.push([], [table.note]); styles.push(undefined, 'subtitle'); }
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const widths = table.columns.map((c, i) => i === 0 ? 34 : (c === 'Actividades' ? 50 : 16));
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return { name: report.title, rows, styles, widths };
}


// [BÁSICO] Función/método downloadReport: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function downloadReport(format, key) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('reportes.generar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const selected = key ? [REPORTS[key]] : Object.values(REPORTS);
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (format === 'PDF') {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            printDocument(buildReportPrintHTML(selected));
        } else {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const name = key ? slugify(REPORTS[key].title) : 'reporte_completo';
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            downloadBlob(createXLSX(selected.map(buildReportSheet)), `${name}_${SYSTEM_CONFIG.currentPeriod}.xlsx`);
        }
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        logEvent('Reporte', `${key ? REPORTS[key].title : 'Reporte completo'} en ${format}`);
    } catch (error) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ No se pudo generar el reporte: ${error.message}`);
    }
}


// [BÁSICO] Función/método buildReportPrintHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function buildReportPrintHTML(reports) {
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
    return SGAEVistaHTML.render("vistas/acceso/secciones/18-render-report-tables#buildReportPrintHTML-1", [`${buildPrintHeader(`${reports.length === 1 ? reports[0].title : 'Reporte del periodo'} · ${formatPeriod(SYSTEM_CONFIG.currentPeriod)}`)}`, `${formatLongDate(todayISO())}`, `${reports.map(r => `${reports.length > 1 ? `<h3>${escapeHTML(r.title)}</h3>` : ''}${buildReportTableHTML(r.build(), true)}`).join('')}`]);
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let viewedCertificateId = null;


// [BÁSICO] Función/método toggleAllCertificates: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function toggleAllCertificates(checked) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    document.querySelectorAll('.cert-check').forEach(cb => { cb.checked = checked; });
}


// [BÁSICO] Función/método getSelectedCertificateIds: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getSelectedCertificateIds() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o …
    return [...document.querySelectorAll('.cert-check:checked')].map(cb => cb.value);
}