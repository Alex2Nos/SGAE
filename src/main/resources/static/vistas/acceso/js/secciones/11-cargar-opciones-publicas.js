// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/11-cargar-opciones-publicas.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const FIELD_RULES = {
         
// [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
required: v => v.trim() ? '' : 'Este campo es obligatorio.',
         
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
name: v => NAME_PATTERN.test(v.trim()) ? '' : 'Usa solo letras (mínimo 2 caracteres).',
         
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
surname: v => v.trim().length <= 80 && SURNAME_PATTERN.test(v.trim()) ? '' : 'El apellido debe contener solo letras y tener máximo 80 caracteres.',
         
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
email: v => EMAIL_PATTERN.test(v.trim()) ? '' : 'Escribe un correo válido, ej. nombre@correo.com',
         
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
nc: v => NC_PATTERN.test(v.trim()) ? '' : 'La matrícula debe tener exactamente 8 dígitos.',
         
// [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
username: v => USERNAME_PATTERN.test(v.trim()) ? '' : 'De 4 a 20 caracteres: letras, números, punto o guion bajo.',
         
// [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
password: v => getPasswordIssues(v).length ? 'La contraseña no cumple todos los requisitos.' : ''
};


// [BÁSICO] Función/método setFieldError: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function setFieldError(inputId, message, markValid = true) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const input = document.getElementById(inputId);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const error = document.getElementById(`${inputId}-error`);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (input) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        input.classList.toggle('is-invalid', Boolean(message));
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        input.classList.toggle('is-valid', markValid && !message && input.type !== 'checkbox' && String(input.value).trim() !== '');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (error) error.textContent = message || '';
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return !message;
}


// [BÁSICO] Función/método checkField: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function checkField(inputId, rules, extraCheck) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const value = document.getElementById(inputId).value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (!rules.includes('required') && !value.trim()) return setFieldError(inputId, '');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const rule of rules) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const message = FIELD_RULES[rule](value);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (message) return setFieldError(inputId, message);
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (extraCheck) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const message = extraCheck(value.trim());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if (message) return setFieldError(inputId, message);
    }
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return setFieldError(inputId, '');
}


// [BÁSICO] Función/método clearFormErrors: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function clearFormErrors(formId) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const form = document.getElementById(formId);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    form.querySelectorAll('.form-control, input[type=checkbox]').forEach(input => {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        input.classList.remove('is-invalid', 'is-valid');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        input.removeAttribute('aria-invalid');
    });
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    form.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
}


// [BÁSICO] Función/método focusFirstInvalid: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function focusFirstInvalid(formId) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const first = document.querySelector(`#${formId} .is-invalid`);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (first) first.focus();
}


// [BÁSICO] Función/método updatePasswordMeter: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function updatePasswordMeter(inputId, listId) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const issues = getPasswordIssues(document.getElementById(inputId).value);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    document.querySelectorAll(`#${listId} li`).forEach(li => {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        li.classList.toggle('ok', !issues.includes(li.dataset.rule));
    });
}


// [BÁSICO] Función/método togglePasswordVisibility: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function togglePasswordVisibility(inputId, button) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const input = document.getElementById(inputId);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const show = input.type === 'password';
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    input.type = show ? 'text' : 'password';
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    button.textContent = show ? 'Ocultar' : 'Mostrar';
}


// [BÁSICO] Función/método isUsernameTaken: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function isUsernameTaken(username, exceptId) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return usersState.some(u => u.id !== exceptId && u.username.toLowerCase() === username.trim().toLowerCase());
}


// [BÁSICO] Función/método isEmailTaken: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function isEmailTaken(email, exceptId) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return usersState.some(u => u.id !== exceptId && u.email.toLowerCase() === email.trim().toLowerCase());
}


// [BÁSICO] Función/método isNcTakenByAccount: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function isNcTakenByAccount(nc, exceptId) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return usersState.some(u => u.id !== exceptId && u.nc === nc.trim());
}


// [BÁSICO] Función/método cargarOpcionesPublicas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarOpcionesPublicas() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const carrera=document.getElementById('reg-career');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const genero=document.getElementById('reg-gender');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!carrera || !genero) return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    carrera.innerHTML='<option value="">Cargando carreras…</option>';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    genero.innerHTML='<option value="">Cargando géneros…</option>';
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const [c,g] = await Promise.all([
            peticionSQL('/api/catalogos/carreras'),peticionSQL('/api/catalogos/generos')
        ]);
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        carrera.innerHTML='<option value="">Selecciona tu carrera…</option>'+
            c.map(x=>`<option value="${escapeHTML(x.codigo)}">${escapeHTML(x.nombre)}</option>`).join('');
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const opciones='<option value="">— Prefiero no responder —</option>'+
            g.map(x=>`<option value="${escapeHTML(x.codigo)}">${escapeHTML(x.nombre)}</option>`).join('');
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        genero.innerHTML=opciones;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const generoUsuario=document.getElementById('user-gender');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(generoUsuario){
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const seleccionado=generoUsuario.value;
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            generoUsuario.innerHTML=opciones;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            generoUsuario.value=[...generoUsuario.options].some(o=>o.value===seleccionado)?seleccionado:'';
        }
    } catch (_) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        carrera.innerHTML='<option value="">Catálogo no disponible</option>';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        genero.innerHTML='<option value="">Catálogo no disponible</option>';
    }
}


// [BÁSICO] Función/método populateTeacherOptions: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function populateTeacherOptions() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const teachers = [...new Set(activitiesState.map(a => a.teacher))].sort();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('teacher-options').innerHTML = teachers.map(t => `<option value="${escapeHTML(t)}">`).join('');
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const REGISTER_FIELDS = {
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  'reg-nc': () => checkField('reg-nc', ['required', 'nc']),
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  'reg-codigo': () => checkField('reg-codigo', ['required']),
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  'reg-password': () => checkField('reg-password', ['required']),
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  'reg-password2': () => checkField('reg-password2', ['required']),
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  'reg-terms': () => setFieldError('reg-terms', document.getElementById('reg-terms').checked ? '' : 'Debes aceptar para continuar.', false)
};


// [BÁSICO] Función/método resetRegisterForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function resetRegisterForm() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('register-form').reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearFormErrors('register-form');
    // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    updatePasswordMeter('reg-password', 'reg-password-rules');
}


// [BÁSICO] Función/método handleRegister: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function handleRegister(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('El autorregistro no está habilitado. Solicita al Departamento que verifique tu identidad y active tu cuenta.');
}


// [BÁSICO] Función/método openForgotPassword: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openForgotPassword() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('forgot-form').reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearFormErrors('forgot-form');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('forgot-result').classList.add('hidden');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-forgot');
}


// [BÁSICO] Función/método handleForgotPassword: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function handleForgotPassword(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (!checkField('forgot-user', ['required'])) return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const result = document.getElementById('forgot-result');
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r=await fetch('/api/auth/recuperacion/solicitar',{method:'POST',headers:{'Content-Type':'application/json'},
           // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
           body:JSON.stringify({identificador:document.getElementById('forgot-user').value.trim()})});
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const data=await r.json().catch(()=>({}));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!r.ok)throw new Error(data.mensaje||'No se pudo solicitar recuperación.');
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        result.textContent=data.mensaje;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        result.classList.remove('hidden','alert-error');result.classList.add('alert-success');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('forgot-codigo-seccion')?.setAttribute('open','');
    }catch(e){result.textContent=e.message;result.classList.remove('hidden','alert-success');result.classList.add('alert-error');}
}

// [BÁSICO] Función/método handleForgotCode: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function handleForgotCode(event){
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const usuario=document.getElementById('forgot-user').value.trim();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const codigo=document.getElementById('forgot-code').value.trim();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const clave=document.getElementById('forgot-new-password').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const confirmar=document.getElementById('forgot-confirm-password').value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(clave!==confirmar){
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        document.getElementById('forgot-result').textContent='Las contraseñas no coinciden.';
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        document.getElementById('forgot-result').classList.remove('hidden','alert-success');document.getElementById('forgot-result').classList.add('alert-error');return;
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(!usuario||!/^\d{6}$/.test(codigo)||clave.length<10||new TextEncoder().encode(clave).length>72||!/[A-Za-z]/.test(clave)||!/\d/.test(clave)){
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        document.getElementById('forgot-result').textContent='Escribe usuario/correo, código de 6 dígitos y contraseña de al menos 10 caracteres y máximo 72 bytes UTF-8.';
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        document.getElementById('forgot-result').classList.remove('hidden','alert-success');document.getElementById('forgot-result').classList.add('alert-error');return;
    }
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r=await fetch('/api/auth/recuperacion/restablecer',{method:'POST',headers:{'Content-Type':'application/json'},
           // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
           body:JSON.stringify({identificador:usuario,codigo,nueva:clave})});
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const data=await r.json().catch(()=>({}));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!r.ok)throw new Error(data.mensaje||'Error al restablecer.');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        document.getElementById('forgot-result').textContent=data.mensaje;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('forgot-result').classList.remove('hidden','alert-error');document.getElementById('forgot-result').classList.add('alert-success');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        document.getElementById('forgot-new-password').value='';
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
        document.getElementById('forgot-confirm-password').value='';
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('forgot-code').value='';
    }catch(e){document.getElementById('forgot-result').textContent=e.message;document.getElementById('forgot-result').classList.remove('hidden','alert-success');document.getElementById('forgot-result').classList.add('alert-error');}
}