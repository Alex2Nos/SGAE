// [BÁSICO] Código de administracion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/administracion/js/secciones/03-open-user-form.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método openUserForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openUserForm() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(window.SGAEPaginas?.abrir('administracion','usuarios','registrar',{}))return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    openForm('Nueva cuenta', SGAEVistaHTML.render("vistas/administracion/secciones/03-open-user-form#openUserForm-1", [`${roleOptions(null)}`, `${(window.SGAEIconos?.TITULOS||[]).map(([a,c])=>`<option value="${a}">${c} (${a})</option>`).join('')}`]),
        // [BÁSICO] Instrucción arrowfunction: realiza el paso que aparece en esta línea dentro del bloque.
        async () => {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if ($('f-clave').value !== $('f-clave2').value) throw new Error('Las contraseñas no coinciden.');
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            const datos = { usuario: $('f-usuario').value.trim(), idRol: $('f-rol').value, contrasena: $('f-clave').value, requiereCambio: $('f-cambio').checked, correo:$('f-correo').value.trim(), metodo:$('f-metodo').value, diferirCorreo:$('f-envio-correo').value === 'despues' };
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (esRolDocente($('f-rol').value)) {
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
                if ($('f-empleado').value) datos.idEmpleado = $('f-empleado').value;
                else Object.assign(datos, { nombres: $('f-nombres').value.trim(), primerApellido: $('f-ap1').value.trim(), segundoApellido: $('f-ap2').value.trim(), titulo: $('f-titulo').value.trim(), numeroEmpleado: $('f-numemp').value.trim(), telefono: $('f-tel').value.trim() });
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if (!datos.idEmpleado && (!datos.nombres || !datos.primerApellido)) throw new Error('Indica nombre(s) y primer apellido del docente, o elige un empleado existente.');
            }
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const resultado = await api('/admin/usuarios', { method: 'POST', body: JSON.stringify(datos) });
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if (resultado?.correoDiferido) return resultado.mensaje;
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return esRolDocente(datos.idRol)
                ? 'Cuenta Docente creada. Jefatura ya puede asignarle grupos. Se envió la verificación al correo.'
                : 'Cuenta creada. Se envió un código de seis dígitos al correo; la persona debe iniciar sesión y verificarlo desde Mi cuenta.';
        });
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
ajustarDocente = async () => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const visible = esRolDocente($('f-rol').value);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        $('f-docente').style.display = visible ? '' : 'none';
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (visible && !$('f-empleado').dataset.cargado) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            $('f-empleado').dataset.cargado = '1';
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try {
                // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const libres = await api('/admin/usuarios/empleados-sin-cuenta');
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
                $('f-empleado').insertAdjacentHTML('beforeend', libres.map(e => `<option value="${Number(e.id)}">${esc([e.titulo, e.nombres, e.primerApellido, e.segundoApellido].filter(Boolean).join(' '))}${e.numero ? ' · ' + esc(e.numero) : ''}</option>`).join(''));
            } catch (err) {   }
        }
    };
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('f-rol').addEventListener('change', ajustarDocente);
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    $('f-empleado').addEventListener('change', () => { $('f-docente-nuevo').style.display = $('f-empleado').value ? 'none' : ''; });
}

// [BÁSICO] Función/método esRolDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function esRolDocente(idRol) { return S.roles.some(r => Number(r.id) === Number(idRol) && r.nombre === 'Docente'); }

// [BÁSICO] Función/método openCorreoForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openCorreoForm(u) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(window.SGAEPaginas?.abrir('administracion','usuarios','correo',{id:String(u.id)}))return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    openForm(`Correo y recuperación · ${u.usuario}`, SGAEVistaHTML.render("vistas/administracion/secciones/03-open-user-form#openCorreoForm-1", [`${esc(u.correo || '')}`, `${isTrue(u.correoVerificado) ? 'verificado' : 'pendiente de verificación'}`]),
        // [BÁSICO] Instrucción arrowfunction: realiza el paso que aparece en esta línea dentro del bloque.
        async () => {
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const x=await api(`/admin/usuarios/${u.id}/recuperacion`, {method:'PUT',body:JSON.stringify({correo:$('f-correo').value.trim(),metodo:$('f-metodo').value})});
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return x.mensaje;
        });
}


// [BÁSICO] Función/método openRoleForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openRoleForm(u) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(window.SGAEPaginas?.abrir('administracion','usuarios','editar-rol',{id:String(u.id)}))return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    openForm(`Cambiar rol · ${u.usuario}`, SGAEVistaHTML.render("vistas/administracion/secciones/03-open-user-form#openRoleForm-1", [`${roleOptions(u.idRol)}`]),
        // [BÁSICO] Instrucción arrowfunction: realiza el paso que aparece en esta línea dentro del bloque.
        async () => {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if (Number($('f-rol').value) === Number(u.idRol)) return 'Sin cambios.';
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
            await api(`/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify({ idRol: $('f-rol').value }) });
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return 'Rol actualizado.';
        });
}

// [BÁSICO] Función/método openResetForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openResetForm(u) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(window.SGAEPaginas?.abrir('administracion','usuarios','restablecer',{id:String(u.id)}))return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    openForm(`Restablecer contraseña · ${u.usuario}`, SGAEVistaHTML.render("vistas/administracion/secciones/03-open-user-form#openResetForm-1", []),
        // [BÁSICO] Instrucción arrowfunction: realiza el paso que aparece en esta línea dentro del bloque.
        async () => {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const pass = $('f-clave').value;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if (pass.length < 10 || pass.length > 128 || !/[A-Za-z]/.test(pass) || !/[0-9]/.test(pass) || pass === u.usuario)
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                throw new Error('Usa mínimo 10 caracteres y máximo 72 bytes UTF-8 con letras y números, diferente del usuario.');
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if (pass !== $('f-clave2').value) throw new Error('Las contraseñas no coinciden.');
            // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            const r = await api(`/admin/usuarios/${u.id}/contrasena`, { method: 'POST', body: JSON.stringify({ nueva: pass }) });
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return r.mensaje;
        });
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const MOTIVOS_BAJA = ['Cambio de titular del cargo', 'Término de contrato o de asignación', 'Suspensión temporal', 'Baja definitiva', 'Seguridad: acceso sospechoso o contraseña expuesta', 'Otro'];