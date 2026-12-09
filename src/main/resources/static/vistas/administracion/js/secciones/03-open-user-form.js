/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Administración: abrir usuario formulario. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/administracion/js/secciones/03-open-user-form.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: openUserForm, ajustarDocente, esRolDocente, openCorreoForm, openRoleForm, openResetForm.
 */

/* V20.28.8: las claves nuevas respetan el límite BCrypt de 72 bytes UTF-8; no es un límite de caracteres. */



'use strict';


/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: MODAL CREAR/EDITAR USUARIO: etiquetas y campos aquí; roles/validaciones en servicios de Administración, no solo en HTML. */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Cuentas y accesos [usuarios] | openUserForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir usuario formulario. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function openUserForm() {
    if(window.SGCCPaginas?.abrir('administracion','usuarios','registrar',{}))return;
    openForm('Nueva cuenta', SGCCVistaHTML.render("vistas/administracion/secciones/03-open-user-form#openUserForm-1", [`${roleOptions(null)}`, `${(window.SGCCIconos?.TITULOS||[]).map(([a,c])=>`<option value="${a}">${c} (${a})</option>`).join('')}`]),
        async () => {
            if ($('f-clave').value !== $('f-clave2').value) throw new Error('Las contraseñas no coinciden.');
            const datos = { usuario: $('f-usuario').value.trim(), idRol: $('f-rol').value, contrasena: $('f-clave').value, requiereCambio: $('f-cambio').checked, correo:$('f-correo').value.trim(), metodo:$('f-metodo').value, diferirCorreo:$('f-envio-correo').value === 'despues' };
            if (esRolDocente($('f-rol').value)) {
                if ($('f-empleado').value) datos.idEmpleado = $('f-empleado').value;
                else Object.assign(datos, { nombres: $('f-nombres').value.trim(), primerApellido: $('f-ap1').value.trim(), segundoApellido: $('f-ap2').value.trim(), titulo: $('f-titulo').value.trim(), numeroEmpleado: $('f-numemp').value.trim(), telefono: $('f-tel').value.trim() });
                if (!datos.idEmpleado && (!datos.nombres || !datos.primerApellido)) throw new Error('Indica nombre(s) y primer apellido del docente, o elige un empleado existente.');
            }
            const resultado = await api('/admin/usuarios', { method: 'POST', body: JSON.stringify(datos) });
            if (resultado?.correoDiferido) return resultado.mensaje;
            return esRolDocente(datos.idRol)
                ? 'Cuenta Docente creada. Jefatura ya puede asignarle grupos. Se envió la verificación al correo.'
                : 'Cuenta creada. Se envió un código de seis dígitos al correo; la persona debe iniciar sesión y verificarlo desde Mi cuenta.';
        });
    // Rol Docente: pide los datos del personal para enlazar la cuenta con dbo.empleado
    // GUÍA: Auxiliar de ajustar docente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
    const      
ajustarDocente = async () => {
        const visible = esRolDocente($('f-rol').value);
        $('f-docente').style.display = visible ? '' : 'none';
        if (visible && !$('f-empleado').dataset.cargado) {
            $('f-empleado').dataset.cargado = '1';
            try {
                const libres = await api('/admin/usuarios/empleados-sin-cuenta');
                $('f-empleado').insertAdjacentHTML('beforeend', libres.map(e => `<option value="${Number(e.id)}">${esc([e.titulo, e.nombres, e.primerApellido, e.segundoApellido].filter(Boolean).join(' '))}${e.numero ? ' · ' + esc(e.numero) : ''}</option>`).join(''));
            } catch (err) { /* sin lista: se registra como docente nuevo */ }
        }
    };
    $('f-rol').addEventListener('change', ajustarDocente);
    $('f-empleado').addEventListener('change', () => { $('f-docente-nuevo').style.display = $('f-empleado').value ? 'none' : ''; });
}

// GUÍA: Comprobación de es rol docente. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: idRol.
function esRolDocente(idRol) { return S.roles.some(r => Number(r.id) === Number(idRol) && r.nombre === 'Docente'); }

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Cuentas y accesos [usuarios] | openCorreoForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir correo formulario. Conservar el contexto y los identificadores utilizados.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: u.
function openCorreoForm(u) {
    if(window.SGCCPaginas?.abrir('administracion','usuarios','correo',{id:String(u.id)}))return;
    openForm(`Correo y recuperación · ${u.usuario}`, SGCCVistaHTML.render("vistas/administracion/secciones/03-open-user-form#openCorreoForm-1", [`${esc(u.correo || '')}`, `${isTrue(u.correoVerificado) ? 'verificado' : 'pendiente de verificación'}`]),
        async () => {
            const x=await api(`/admin/usuarios/${u.id}/recuperacion`, {method:'PUT',body:JSON.stringify({correo:$('f-correo').value.trim(),metodo:$('f-metodo').value})});
            return x.mensaje;
        });
}


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Cuentas y accesos [usuarios] | openRoleForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir rol formulario. Conservar el contexto y los identificadores utilizados.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: u.
function openRoleForm(u) {
    if(window.SGCCPaginas?.abrir('administracion','usuarios','editar-rol',{id:String(u.id)}))return;
    openForm(`Cambiar rol · ${u.usuario}`, SGCCVistaHTML.render("vistas/administracion/secciones/03-open-user-form#openRoleForm-1", [`${roleOptions(u.idRol)}`]),
        async () => {
            if (Number($('f-rol').value) === Number(u.idRol)) return 'Sin cambios.';
            await api(`/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify({ idRol: $('f-rol').value }) });
            return 'Rol actualizado.';
        });
}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Accesos > Cuentas y accesos [usuarios] | openResetForm
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir restablecer formulario. Conservar el contexto y los identificadores utilizados.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: u.
function openResetForm(u) {
    if(window.SGCCPaginas?.abrir('administracion','usuarios','restablecer',{id:String(u.id)}))return;
    openForm(`Restablecer contraseña · ${u.usuario}`, SGCCVistaHTML.render("vistas/administracion/secciones/03-open-user-form#openResetForm-1", []),
        async () => {
            const pass = $('f-clave').value;
            if (pass.length < 10 || pass.length > 128 || !/[A-Za-z]/.test(pass) || !/[0-9]/.test(pass) || pass === u.usuario)
                throw new Error('Usa mínimo 10 caracteres y máximo 72 bytes UTF-8 con letras y números, diferente del usuario.');
            if (pass !== $('f-clave2').value) throw new Error('Las contraseñas no coinciden.');
            const r = await api(`/admin/usuarios/${u.id}/contrasena`, { method: 'POST', body: JSON.stringify({ nueva: pass }) });
            return r.mensaje;
        });
}
const MOTIVOS_BAJA = ['Cambio de titular del cargo', 'Término de contrato o de asignación', 'Suspensión temporal', 'Baja definitiva', 'Seguridad: acceso sospechoso o contraseña expuesta', 'Otro'];