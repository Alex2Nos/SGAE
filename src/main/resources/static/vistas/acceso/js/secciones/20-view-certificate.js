/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Acceso e Invitados: view constancia. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/acceso/js/secciones/20-view-certificate.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: viewCertificate.
 */




'use strict';



/* Selector "Ubicación en el mapa" del formulario de actividades */
SGCCVistaHTML.alListo(() => {
    const point = document.getElementById('act-map-point');
    if (point && !point.options.length) point.innerHTML = mapPointOptionsHTML('');
});

/**
 * Abre el modal con el diseño oficial de la constancia para su impresión.
 *
 * @param {Object} datos - Objeto con la información de la constancia obtenida de la base de datos.
 */

// GUÍA: Auxiliar de view constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: datos.
function viewCertificate(datos) {
    const container = document.getElementById('sec-certificate-container');
    if (!container) return;

    // Construcción del HTML de la constancia con los datos reales
    container.innerHTML = SGCCVistaHTML.render("vistas/acceso/secciones/20-view-certificate#viewCertificate-1", [`${escapeHTML(datos.alumno).toUpperCase()}`, `${datos.matricula}`, `${escapeHTML(datos.carrera)}`, `${escapeHTML(datos.actividad)}`, `${datos.calificacion}`, `${datos.fechaGeneracion}`, `${datos.folio}`]);

    // Abre el modal que ya existe en tu index.html
    openModal('modal-certificate');
}
