/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Administración: mostrar cuenta. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/administracion/js/secciones/06-render-account.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderAccount.
 */




'use strict';


/* =====================================================================
   6) MI CUENTA
   ===================================================================== */

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderAccount()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/secciones/06-render-account.js
 * MENÚ: administracion -> «Mi cuenta» (clave cuenta). cuenta/seguridad compartida: /compartido/js/mi-cuenta.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Personal > Mi cuenta [cuenta] | renderAccount
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de cuenta. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderAccount() {
    const c = await api('/admin/cuenta');
    $('page-body').innerHTML = head('Personal', 'Mi cuenta', 'Datos de tu acceso y cambio de contraseña.') +
        SGCCVistaHTML.render("vistas/administracion/secciones/06-render-account#renderAccount-1", [`${isTrue(c.requiereCambio) ? '<span class="tag tmp">Contraseña temporal</span>' : ''}`, `${esc(c.usuario)}`, `${esc(c.rol)}`, `${esc(fecha(c.creado))}`, `${esc(fecha(c.ultimoAcceso))}`]);
    if(!isTrue(c.requiereCambio))window.SGCCCorreoSeguridad?.render($('admin-correo-seguridad'));
    window.SGCCFormularios.verClave($('pwd-form'));
    if(!isTrue(c.requiereCambio))window.SGCCFormularios.dialogo($('pwd-form'),'Cambiar contraseña');
    $('pwd-form').addEventListener('submit', async e => {
        e.preventDefault();
        if ($('p-nueva').value !== $('p-nueva2').value) { window.SGCCFormularios.aviso(e.target,'Las contraseñas nuevas no coinciden.'); return; }
        try { const r = await api('/admin/cuenta/contrasena', { method: 'POST', body: JSON.stringify({ actual: $('p-actual').value, nueva: $('p-nueva').value }) }); if(isTrue(c.requiereCambio)){location.reload();return;} await renderAccount(); notify(r.mensaje); }
        catch (err) { window.SGCCFormularios.aviso(e.target,err.message); }
    });
}

SGCCVistaHTML.alListo(init);
