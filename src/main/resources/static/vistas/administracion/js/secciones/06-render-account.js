// [BÁSICO] Código de administracion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/administracion/js/secciones/06-render-account.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Función/método renderAccount: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderAccount() {
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const c = await api('/admin/cuenta');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let perfil = null;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!isTrue(c.requiereCambio)) {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try { perfil = await api('/auth/mi-perfil'); } catch (_) {   }
    }
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    $('page-body').innerHTML = head('Cuenta de Administración', 'Mis datos y seguridad', 'Datos de tu propia cuenta y cambio de contraseña.') +
        SGAEVistaHTML.render("vistas/administracion/secciones/06-render-account#renderAccount-1", [`${isTrue(c.requiereCambio) ? '<span class="tag tmp">Contraseña temporal</span>' : ''}`, `${esc(c.usuario)}`, `${esc(c.rol)}`, `${esc(fecha(c.creado))}`, `${esc(fecha(c.ultimoAcceso))}`, window.SGAECorreoSeguridad.resumenPerfil(perfil)]);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAECorreoSeguridad.prepararPerfil($('admin-profile-form'), perfil, $('admin-profile-summary'));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(!isTrue(c.requiereCambio))window.SGAECorreoSeguridad?.render($('admin-correo-seguridad'));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAEFormularios.verClave($('pwd-form'));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(!isTrue(c.requiereCambio))window.SGAEFormularios.dialogo($('pwd-form'),'Cambiar contraseña');
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('pwd-form').addEventListener('submit', async e => {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        e.preventDefault();
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if ($('p-nueva').value !== $('p-nueva2').value) { window.SGAEFormularios.aviso(e.target,'Las contraseñas nuevas no coinciden.'); return; }
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja error…
        try { const r = await api('/admin/cuenta/contrasena', { method: 'POST', body: JSON.stringify({ actual: $('p-actual').value, nueva: $('p-nueva').value }) }); if(isTrue(c.requiereCambio)){location.reload();return;} await renderAccount(); notify(r.mensaje); }
        catch (err) { window.SGAEFormularios.aviso(e.target,err.message); }
    });
}

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
SGAEVistaHTML.alListo(init);
