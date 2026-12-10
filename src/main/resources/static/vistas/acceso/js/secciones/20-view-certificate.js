/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/secciones/20-view-certificate.js
 * PARA QUÉ SIRVE: Acciones de acceso: 20 view certificate. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L24 | Control act-map-point | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2302 (HTML); src/main/resources/static/vistas/acceso/index.html:2302 (Campo); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:193 (Uso en JS)
 * L37–46 | Función viewCertificate | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: datos | llamadas: document.getElementById, SGAEVistaHTML.render, escapeHTML(datos.alumno).toUpperCase, escapeHTML, openModal | controles/rutas: sec-certificate-container, vistas/acceso/secciones/20-view-certificate#viewCertificate-1 | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/20-view-certificate.html:18 (Plantilla); src/main/resources/static/vistas/acceso/index.html:2495 (Control); src/main/resources/static/vistas/acceso/index.html:2495 (HTML)
 * L38 | Control sec-certificate-container | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2495 (Control); src/main/resources/static/vistas/acceso/index.html:2495 (HTML); src/main/resources/static/vistas/acceso/js/secciones/19-render-activity-log.js:129 (Control)
 */




'use strict';



/* Selector "Ubicación en el mapa" del formulario de actividades */
SGAEVistaHTML.alListo(() => {
    const point = document.getElementById('act-map-point');
    if (point && !point.options.length) point.innerHTML = mapPointOptionsHTML('');
});

/**
 * Abre el modal con el diseño oficial de la constancia para su impresión.
 *
 * @param {Object} datos - Objeto con la información de la constancia obtenida de la base de datos.
 */

// GUÍA: Auxiliar de view constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: datos.
function viewCertificate(datos) {
    const container = document.getElementById('sec-certificate-container');
    if (!container) return;

    // Construcción del HTML de la constancia con los datos reales
    container.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/20-view-certificate#viewCertificate-1", [`${escapeHTML(datos.alumno).toUpperCase()}`, `${datos.matricula}`, `${escapeHTML(datos.carrera)}`, `${escapeHTML(datos.actividad)}`, `${datos.calificacion}`, `${datos.fechaGeneracion}`, `${datos.folio}`]);

    // Abre el modal que ya existe en tu index.html
    openModal('modal-certificate');
}
