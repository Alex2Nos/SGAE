/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/administracion/js/secciones/06-render-account.js
 * PARA QUÉ SIRVE: Acciones de administracion: 06 render account. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L34–47 | Función renderAccount | Prepara o actualiza lo que se muestra en pantalla. | Entradas: | llamadas: api, $, head, SGAEVistaHTML.render, isTrue, esc, fecha, window.SGAECorreoSeguridad?.render, window.SGAEFormularios.verClave, window.SGAEFormularios.dialogo, $('pwd-form').addEventListener, e.preventDefault | controles/rutas: /admin/cuenta, vistas/administracion/secciones/06-render-account#renderAccount-1, submit, /admin/cuenta/contrasena | Buscar también: src/main/resources/static/vistas/administracion/pestanas/plantillas/secciones/06-render-account.html:27 (Plantilla)
 */




'use strict';


/* =====================================================================
   6) MI CUENTA
   ===================================================================== */

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderAccount()
 * ARCHIVO REAL: src/main/resources/static/vistas/administracion/js/secciones/06-render-account.js
 * MENÚ: administracion -> «Mi cuenta» (clave cuenta). cuenta/seguridad compartida: /compartido/js/mi-cuenta.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de cuenta. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderAccount() {
    const c = await api('/admin/cuenta');
    $('page-body').innerHTML = head('Personal', 'Mi cuenta', 'Datos de tu acceso y cambio de contraseña.') +
        SGAEVistaHTML.render("vistas/administracion/secciones/06-render-account#renderAccount-1", [`${isTrue(c.requiereCambio) ? '<span class="tag tmp">Contraseña temporal</span>' : ''}`, `${esc(c.usuario)}`, `${esc(c.rol)}`, `${esc(fecha(c.creado))}`, `${esc(fecha(c.ultimoAcceso))}`]);
    if(!isTrue(c.requiereCambio))window.SGAECorreoSeguridad?.render($('admin-correo-seguridad'));
    window.SGAEFormularios.verClave($('pwd-form'));
    if(!isTrue(c.requiereCambio))window.SGAEFormularios.dialogo($('pwd-form'),'Cambiar contraseña');
    $('pwd-form').addEventListener('submit', async e => {
        e.preventDefault();
        if ($('p-nueva').value !== $('p-nueva2').value) { window.SGAEFormularios.aviso(e.target,'Las contraseñas nuevas no coinciden.'); return; }
        try { const r = await api('/admin/cuenta/contrasena', { method: 'POST', body: JSON.stringify({ actual: $('p-actual').value, nueva: $('p-nueva').value }) }); if(isTrue(c.requiereCambio)){location.reload();return;} await renderAccount(); notify(r.mensaje); }
        catch (err) { window.SGAEFormularios.aviso(e.target,err.message); }
    });
}

SGAEVistaHTML.alListo(init);
