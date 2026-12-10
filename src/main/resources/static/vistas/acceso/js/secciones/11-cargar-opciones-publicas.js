/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/secciones/11-cargar-opciones-publicas.js
 * PARA QUÉ SIRVE: Acciones de acceso: 11 cargar opciones publicas. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L81 | Función required | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: v.trim | controles/rutas:
 * L83 | Función name | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: NAME_PATTERN.test, v.trim | controles/rutas:
 * L85 | Función surname | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: v.trim, SURNAME_PATTERN.test | controles/rutas:
 * L87 | Función email | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: EMAIL_PATTERN.test, v.trim | controles/rutas:
 * L89 | Función nc | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: NC_PATTERN.test, v.trim | controles/rutas:
 * L91 | Función username | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: USERNAME_PATTERN.test, v.trim | controles/rutas:
 * L93 | Función password | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: v | llamadas: getPasswordIssues | controles/rutas:
 * L106–116 | Función setFieldError | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: inputId, message, markValid | llamadas: document.getElementById, input.classList.toggle, Boolean, String(input.value).trim, String, input.setAttribute | controles/rutas: ${inputId}-error
 * L129–141 | Función checkField | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: inputId, rules, extraCheck | llamadas: document.getElementById, rules.includes, value.trim, setFieldError, FIELD_RULES[rule], extraCheck | controles/rutas:
 * L148–155 | Función clearFormErrors | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: formId | llamadas: document.getElementById, form.querySelectorAll('.form-control, input[type=checkbox]').forEach, form.querySelectorAll, input.classList.remove, input.removeAttribute, form.querySelectorAll('.field-error').forEach | controles/rutas: .form-control, input[type=checkbox], .field-error
 * L150 | Control .form-control, input[type=checkbox] | Localiza este elemento en el documento HTML.
 * L154 | Control .field-error | Localiza este elemento en el documento HTML.
 * L161–164 | Función focusFirstInvalid | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: formId | llamadas: document.querySelector, first.focus | controles/rutas: #${formId} .is-invalid
 * L170–175 | Función updatePasswordMeter | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: inputId, listId | llamadas: getPasswordIssues, document.getElementById, document.querySelectorAll(`#${listId} li`).forEach, document.querySelectorAll, li.classList.toggle, issues.includes | controles/rutas: #${listId} li
 * L181–186 | Función togglePasswordVisibility | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: inputId, button | llamadas: document.getElementById | controles/rutas:
 * L192–194 | Función isUsernameTaken | Comprueba una condición que otras funciones utilizan. | Entradas: username, exceptId | llamadas: usersState.some, u.username.toLowerCase, username.trim().toLowerCase, username.trim | controles/rutas:
 * L199–201 | Función isEmailTaken | Comprueba una condición que otras funciones utilizan. | Entradas: email, exceptId | llamadas: usersState.some, u.email.toLowerCase, email.trim().toLowerCase, email.trim | controles/rutas:
 * L206–208 | Función isNcTakenByAccount | Comprueba una condición que otras funciones utilizan. | Entradas: nc, exceptId | llamadas: usersState.some, nc.trim | controles/rutas:
 * L218–245 | Función cargarOpcionesPublicas | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: document.getElementById, Promise.all, peticionSQL, c.map(x=>`<option value="${escapeHTML(x.codigo)}">${escapeHTML(x.nombre)}</option>`).join, c.map, escapeHTML, g.map(x=>`<option value="${escapeHTML(x.codigo)}">${escapeHTML(x.nombre)}</option>`).join, g.map, [...generoUsuario.options].some | controles/rutas: reg-career, reg-gender, /api/catalogos/carreras, /api/catalogos/generos, user-gender | Buscar también: src/main/resources/static/vistas/acceso/index.html:2165 (HTML); src/main/resources/static/vistas/acceso/index.html:2165 (Campo); src/main/resources/static/vistas/acceso/js/secciones/12-render-account-info.js:355 (Control)
 * L219 | Control reg-career | Localiza este elemento en el documento HTML.
 * L220 | Control reg-gender | Localiza este elemento en el documento HTML.
 * L226 | Ruta /api/catalogos/carreras | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/catalogos/CatalogoController.java:52 (Ruta Java Get)
 * L226 | Ruta /api/catalogos/generos | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/catalogos/CatalogoController.java:63 (Ruta Java Get)
 * L235 | Control user-gender | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2165 (HTML); src/main/resources/static/vistas/acceso/index.html:2165 (Campo); src/main/resources/static/vistas/acceso/js/secciones/12-render-account-info.js:355 (Control)
 * L251–254 | Función populateTeacherOptions | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: [...new Set(activitiesState.map(a => a.teacher))].sort, activitiesState.map, document.getElementById, teachers.map(t => `<option value="${escapeHTML(t)}">`).join, teachers.map, escapeHTML | controles/rutas: teacher-options | Buscar también: src/main/resources/static/vistas/acceso/index.html:2181 (HTML); src/main/resources/static/vistas/acceso/index.html:2181 (Control); src/main/resources/static/vistas/acceso/page-guest-catalog.html:965 (Control)
 * L253 | Control teacher-options | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2181 (HTML); src/main/resources/static/vistas/acceso/index.html:2181 (Control); src/main/resources/static/vistas/acceso/page-guest-catalog.html:965 (Control)
 * L264 | Función 'reg-nc' | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: checkField | controles/rutas:
 * L265 | Función 'reg-codigo' | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: checkField | controles/rutas:
 * L266 | Función 'reg-password' | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: checkField | controles/rutas:
 * L267 | Función 'reg-password2' | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: checkField | controles/rutas:
 * L268 | Control reg-terms | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:810 (Campo); src/main/resources/static/vistas/acceso/index.html:810 (HTML); src/main/resources/static/vistas/acceso/js/activacion.js:73 (Uso en JS)
 * L268 | Función 'reg-terms' | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: setFieldError, document.getElementById | controles/rutas: reg-terms | Buscar también: src/main/resources/static/vistas/acceso/index.html:810 (Campo); src/main/resources/static/vistas/acceso/index.html:810 (HTML); src/main/resources/static/vistas/acceso/js/activacion.js:73 (Uso en JS)
 * L275–279 | Función resetRegisterForm | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: document.getElementById('register-form').reset, document.getElementById, clearFormErrors, updatePasswordMeter | controles/rutas: register-form | Buscar también: src/main/resources/static/vistas/acceso/index.html:783 (HTML); src/main/resources/static/vistas/acceso/index.html:783 (Control); src/main/resources/static/vistas/acceso/js/activacion.js:83 (Control)
 * L276 | Control register-form | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:783 (HTML); src/main/resources/static/vistas/acceso/index.html:783 (Control); src/main/resources/static/vistas/acceso/js/activacion.js:83 (Control)
 * L288–295 | Función handleRegister | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: event | llamadas: event.preventDefault, notify | controles/rutas:
 * L301–306 | Función openForgotPassword | Abre el apartado, formulario o ventana indicado por su nombre. | Entradas: | llamadas: document.getElementById('forgot-form').reset, document.getElementById, clearFormErrors, document.getElementById('forgot-result').classList.add, openModal | controles/rutas: forgot-form, hidden, forgot-result | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/13-handle-user-form-submit.html:76 (HTML); src/main/resources/static/vistas/acceso/index.html:740 (HTML); src/main/resources/static/vistas/acceso/index.html:752 (HTML)
 * L302 | Control forgot-form | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2027 (HTML); src/main/resources/static/vistas/acceso/index.html:2027 (Control); src/main/resources/static/vistas/acceso/page-guest-catalog.html:811 (Control)
 * L304 | Control forgot-result | Localiza este elemento en el documento HTML.
 * L313–326 | Función handleForgotPassword | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: event | llamadas: event.preventDefault, checkField, document.getElementById, fetch, JSON.stringify, document.getElementById('forgot-user').value.trim, r.json().catch, r.json, result.classList.remove, result.classList.add, document.getElementById('forgot-codigo-seccion')?.setAttribute | controles/rutas: forgot-result, /api/auth/recuperacion/solicitar, forgot-user, open, forgot-codigo-seccion | Buscar también: src/main/resources/static/vistas/acceso/index.html:2032 (Campo); src/main/resources/static/vistas/acceso/index.html:2032 (HTML); src/main/resources/static/vistas/acceso/index.html:2035 (HTML)
 * L316 | Control forgot-result | Localiza este elemento en el documento HTML.
 * L318 | Ruta /api/auth/recuperacion/solicitar | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:90 (Ruta Java Post)
 * L319 | Control forgot-user | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2032 (Campo); src/main/resources/static/vistas/acceso/index.html:2032 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:816 (HTML)
 * L324 | Control forgot-codigo-seccion | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2035 (HTML); src/main/resources/static/vistas/acceso/index.html:2035 (Control); src/main/resources/static/vistas/acceso/page-guest-catalog.html:819 (Control)
 * L332–357 | Función handleForgotCode | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: event | llamadas: event.preventDefault, document.getElementById('forgot-user').value.trim, document.getElementById, document.getElementById('forgot-code').value.trim, document.getElementById('forgot-result').classList.remove, document.getElementById('forgot-result').classList.add, /^\d{6}$/.test, new TextEncoder().encode, /[A-Za-z]/.test, /\d/.test, fetch, JSON.stringify | controles/rutas: forgot-user, forgot-code, forgot-new-password, forgot-confirm-password, forgot-result, hidden, alert-error, /api/auth/recuperacion/restablecer, alert-success | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/13-handle-user-form-submit.html:76 (HTML); src/main/resources/static/vistas/acceso/index.html:740 (HTML); src/main/resources/static/vistas/acceso/index.html:752 (HTML)
 * L334 | Control forgot-user | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2032 (Campo); src/main/resources/static/vistas/acceso/index.html:2032 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:816 (HTML)
 * L335 | Control forgot-code | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2038 (HTML); src/main/resources/static/vistas/acceso/index.html:2038 (Campo); src/main/resources/static/vistas/acceso/page-guest-catalog.html:822 (HTML)
 * L336 | Control forgot-new-password | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2040 (HTML); src/main/resources/static/vistas/acceso/index.html:2040 (Campo); src/main/resources/static/vistas/acceso/page-guest-catalog.html:824 (HTML)
 * L337 | Control forgot-confirm-password | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2041 (HTML); src/main/resources/static/vistas/acceso/index.html:2041 (Campo); src/main/resources/static/vistas/acceso/page-guest-catalog.html:825 (HTML)
 * L339 | Control forgot-result | Localiza este elemento en el documento HTML.
 * L340 | Control forgot-result | Localiza este elemento en el documento HTML.
 * L343 | Control forgot-result | Localiza este elemento en el documento HTML.
 * L344 | Control forgot-result | Localiza este elemento en el documento HTML.
 * L347 | Ruta /api/auth/recuperacion/restablecer | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:103 (Ruta Java Post)
 * L351 | Control forgot-result | Localiza este elemento en el documento HTML.
 * L352 | Control forgot-result | Localiza este elemento en el documento HTML.
 * L353 | Control forgot-new-password | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2040 (HTML); src/main/resources/static/vistas/acceso/index.html:2040 (Campo); src/main/resources/static/vistas/acceso/page-guest-catalog.html:824 (HTML)
 * L354 | Control forgot-confirm-password | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2041 (HTML); src/main/resources/static/vistas/acceso/index.html:2041 (Campo); src/main/resources/static/vistas/acceso/page-guest-catalog.html:825 (HTML)
 * L355 | Control forgot-code | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:2038 (HTML); src/main/resources/static/vistas/acceso/index.html:2038 (Campo); src/main/resources/static/vistas/acceso/page-guest-catalog.html:822 (HTML)
 * L356 | Control forgot-result | Localiza este elemento en el documento HTML.
 */

/* V20.28.8: las claves nuevas respetan el límite BCrypt de 72 bytes UTF-8; no es un límite de caracteres. */



'use strict';


/** Reglas por nombre: cada una regresa '' si es válido o el mensaje de error. */
const FIELD_RULES = {
         
required: v => v.trim() ? '' : 'Este campo es obligatorio.',
         
name: v => NAME_PATTERN.test(v.trim()) ? '' : 'Usa solo letras (mínimo 2 caracteres).',
         
surname: v => v.trim().length <= 80 && SURNAME_PATTERN.test(v.trim()) ? '' : 'El apellido debe contener solo letras y tener máximo 80 caracteres.',
         
email: v => EMAIL_PATTERN.test(v.trim()) ? '' : 'Escribe un correo válido, ej. nombre@correo.com',
         
nc: v => NC_PATTERN.test(v.trim()) ? '' : 'La matrícula debe tener exactamente 8 dígitos.',
         
username: v => USERNAME_PATTERN.test(v.trim()) ? '' : 'De 4 a 20 caracteres: letras, números, punto o guion bajo.',
         
password: v => getPasswordIssues(v).length ? 'La contraseña no cumple todos los requisitos.' : ''
};

/**
 * Marca un campo como válido o inválido y muestra su mensaje.
 * @param {string} inputId
 * @param {string} message - '' si es válido
 * @param {boolean} [markValid=true] - false para no pintar de verde (ej. login)
 * @returns {boolean} true si el campo es válido
 */

// GUÍA: Auxiliar de establecer campo error: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: inputId, message, markValid = true.
function setFieldError(inputId, message, markValid = true) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(`${inputId}-error`);
    if (input) {
        input.classList.toggle('is-invalid', Boolean(message));
        input.classList.toggle('is-valid', markValid && !message && input.type !== 'checkbox' && String(input.value).trim() !== '');
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (error) error.textContent = message || '';
    return !message;
}

/**
 * Valida un campo con una lista de reglas y una verificación extra opcional.
 * Si el campo no es obligatorio y está vacío, se considera válido.
 * @param {string} inputId
 * @param {string[]} rules - Nombres de FIELD_RULES
 * @param {(value:string)=>string} [extraCheck] - Regla adicional (ej. duplicados)
 * @returns {boolean}
 */

// GUÍA: Comprobación de comprobar campo. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: inputId, rules, extraCheck.
function checkField(inputId, rules, extraCheck) {
    const value = document.getElementById(inputId).value;
    if (!rules.includes('required') && !value.trim()) return setFieldError(inputId, '');
    for (const rule of rules) {
        const message = FIELD_RULES[rule](value);
        if (message) return setFieldError(inputId, message);
    }
    if (extraCheck) {
        const message = extraCheck(value.trim());
        if (message) return setFieldError(inputId, message);
    }
    return setFieldError(inputId, '');
}

/** Limpia los errores y colores de todos los campos de un formulario. */

// GUÍA: Auxiliar de limpiar formulario errors: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: .form-control, input[type=checkbox], .field-error.
// Entradas: formId.
function clearFormErrors(formId) {
    const form = document.getElementById(formId);
    form.querySelectorAll('.form-control, input[type=checkbox]').forEach(input => {
        input.classList.remove('is-invalid', 'is-valid');
        input.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
}

/** Lleva el cursor al primer campo con error. */

// GUÍA: Auxiliar de focus first invalid: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: formId.
function focusFirstInvalid(formId) {
    const first = document.querySelector(`#${formId} .is-invalid`);
    if (first) first.focus();
}

/** Marca con ✓ los requisitos de contraseña que ya se cumplen. */

// GUÍA: Operación de actualizar contraseña meter. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Entradas: inputId, listId.
function updatePasswordMeter(inputId, listId) {
    const issues = getPasswordIssues(document.getElementById(inputId).value);
    document.querySelectorAll(`#${listId} li`).forEach(li => {
        li.classList.toggle('ok', !issues.includes(li.dataset.rule));
    });
}

/** Muestra u oculta el texto de una contraseña. */

// GUÍA: Auxiliar de alternar contraseña visibility: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: inputId, button.
function togglePasswordVisibility(inputId, button) {
    const input = document.getElementById(inputId);
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.textContent = show ? 'Ocultar' : 'Mostrar';
}

/** Verificaciones de datos únicos (exceptId permite editar el propio registro). */

// GUÍA: Comprobación de comprobar si username taken. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: username, exceptId.
function isUsernameTaken(username, exceptId) {
    return usersState.some(u => u.id !== exceptId && u.username.toLowerCase() === username.trim().toLowerCase());
}


// GUÍA: Comprobación de comprobar si email taken. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: email, exceptId.
function isEmailTaken(email, exceptId) {
    return usersState.some(u => u.id !== exceptId && u.email.toLowerCase() === email.trim().toLowerCase());
}


// GUÍA: Comprobación de comprobar si nc taken by cuenta. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: nc, exceptId.
function isNcTakenByAccount(nc, exceptId) {
    return usersState.some(u => u.id !== exceptId && u.nc === nc.trim());
}

/**
 * Opciones públicas de catálogo (solo lectura). Fuente: CatalogoController ->
 * CatalogoService -> dbo.carrera y dbo.genero_catalogo. El alta pública no
 * persiste cuentas; aquí solo se muestra información verificable del catálogo.
 */

// GUÍA: Consulta o preparación de cargar opciones publicas. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function cargarOpcionesPublicas() {
    const carrera=document.getElementById('reg-career');
    const genero=document.getElementById('reg-gender');
    if (!carrera || !genero) return;
    carrera.innerHTML='<option value="">Cargando carreras…</option>';
    genero.innerHTML='<option value="">Cargando géneros…</option>';
    try {
        const [c,g] = await Promise.all([
            peticionSQL('/api/catalogos/carreras'),peticionSQL('/api/catalogos/generos')
        ]);
        carrera.innerHTML='<option value="">Selecciona tu carrera…</option>'+
            c.map(x=>`<option value="${escapeHTML(x.codigo)}">${escapeHTML(x.nombre)}</option>`).join('');
        // V20.28: todas las opciones reales vienen del catálogo SQL, nunca de una pareja fija M/F.
        // Omitir equivale a NULL; no guardamos «Prefiero no responder» como género.
        const opciones='<option value="">— Prefiero no responder —</option>'+
            g.map(x=>`<option value="${escapeHTML(x.codigo)}">${escapeHTML(x.nombre)}</option>`).join('');
        genero.innerHTML=opciones;
        const generoUsuario=document.getElementById('user-gender');
        if(generoUsuario){
            const seleccionado=generoUsuario.value;
            generoUsuario.innerHTML=opciones;
            generoUsuario.value=[...generoUsuario.options].some(o=>o.value===seleccionado)?seleccionado:'';
        }
    } catch (_) {
        carrera.innerHTML='<option value="">Catálogo no disponible</option>';
        genero.innerHTML='<option value="">Catálogo no disponible</option>';
    }
}

/** Sugerencias de nombres de docentes (formularios de actividad y de usuario). */

// GUÍA: Auxiliar de populate docente opciones: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: teacher-options.
function populateTeacherOptions() {
    const teachers = [...new Set(activitiesState.map(a => a.teacher))].sort();
    document.getElementById('teacher-options').innerHTML = teachers.map(t => `<option value="${escapeHTML(t)}">`).join('');
}

/* ==========================================================================
   16. REGISTRO DE USUARIOS (ESTUDIANTES) Y RECUPERACIÓN DE CONTRASEÑA
   ========================================================================== */

/** Validación de cada campo del registro. */
// V20.12: no se capturan datos personales de nuevo en el portal.
// La identidad se toma del padrón validado y del código de activación.
const REGISTER_FIELDS = {
  'reg-nc': () => checkField('reg-nc', ['required', 'nc']),
  'reg-codigo': () => checkField('reg-codigo', ['required']),
  'reg-password': () => checkField('reg-password', ['required']),
  'reg-password2': () => checkField('reg-password2', ['required']),
  'reg-terms': () => setFieldError('reg-terms', document.getElementById('reg-terms').checked ? '' : 'Debes aceptar para continuar.', false)
};

/** Deja el formulario de registro vacío y sin errores. */

// GUÍA: Auxiliar de restablecer register formulario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: register-form.
function resetRegisterForm() {
    document.getElementById('register-form').reset();
    clearFormErrors('register-form');
    updatePasswordMeter('reg-password', 'reg-password-rules');
}

/**
 * Crea la cuenta del estudiante. Valida todos los campos; si la matrícula no
 * está en el padrón, la agrega con los datos capturados.
 */

// GUÍA: Auxiliar de procesar register: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: event.
function handleRegister(event) {
    event.preventDefault();
    // La lógica de activación V20.12 está en activacion.js; no se simula el alta.
    // CONTROL DE SEGURIDAD (V8): el registro legado solo creaba objetos en usersState
    // y studentsState, sin persistir ni verificar identidad. No debe mostrar éxito falso.
    // Para habilitarlo: primero implementar verificación institucional + API transaccional.
    notify('El autorregistro no está habilitado. Solicita al Departamento que verifique tu identidad y active tu cuenta.');
}

/** Abre la ventana de recuperación con el formulario limpio. */

// GUÍA: Control de acceso a la interfaz o flujo: abrir forgot contraseña. Conservar el contexto y los identificadores utilizados.
// Busca elementos: forgot-form, forgot-result.
function openForgotPassword() {
    document.getElementById('forgot-form').reset();
    clearFormErrors('forgot-form');
    document.getElementById('forgot-result').classList.add('hidden');
    openModal('modal-forgot');
}

/** Recuperación real: no revela si el usuario está registrado. */

// GUÍA: Auxiliar de procesar forgot contraseña: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: event.
async function handleForgotPassword(event) {
    event.preventDefault();
    if (!checkField('forgot-user', ['required'])) return;
    const result = document.getElementById('forgot-result');
    try {
        const r=await fetch('/api/auth/recuperacion/solicitar',{method:'POST',headers:{'Content-Type':'application/json'},
           body:JSON.stringify({identificador:document.getElementById('forgot-user').value.trim()})});
        const data=await r.json().catch(()=>({}));
        if(!r.ok)throw new Error(data.mensaje||'No se pudo solicitar recuperación.');
        result.textContent=data.mensaje;
        result.classList.remove('hidden','alert-error');result.classList.add('alert-success');
        document.getElementById('forgot-codigo-seccion')?.setAttribute('open','');
    }catch(e){result.textContent=e.message;result.classList.remove('hidden','alert-success');result.classList.add('alert-error');}
}
/** Para el método de código enviado al correo, sin exponer cuentas ni hashes. */

// GUÍA: Auxiliar de procesar forgot código: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: event.
async function handleForgotCode(event){
    event.preventDefault();
    const usuario=document.getElementById('forgot-user').value.trim();
    const codigo=document.getElementById('forgot-code').value.trim();
    const clave=document.getElementById('forgot-new-password').value;
    const confirmar=document.getElementById('forgot-confirm-password').value;
    if(clave!==confirmar){
        document.getElementById('forgot-result').textContent='Las contraseñas no coinciden.';
        document.getElementById('forgot-result').classList.remove('hidden','alert-success');document.getElementById('forgot-result').classList.add('alert-error');return;
    }
    if(!usuario||!/^\d{6}$/.test(codigo)||clave.length<10||new TextEncoder().encode(clave).length>72||!/[A-Za-z]/.test(clave)||!/\d/.test(clave)){
        document.getElementById('forgot-result').textContent='Escribe usuario/correo, código de 6 dígitos y contraseña de al menos 10 caracteres y máximo 72 bytes UTF-8.';
        document.getElementById('forgot-result').classList.remove('hidden','alert-success');document.getElementById('forgot-result').classList.add('alert-error');return;
    }
    try{
        const r=await fetch('/api/auth/recuperacion/restablecer',{method:'POST',headers:{'Content-Type':'application/json'},
           body:JSON.stringify({identificador:usuario,codigo,nueva:clave})});
        const data=await r.json().catch(()=>({}));
        if(!r.ok)throw new Error(data.mensaje||'Error al restablecer.');
        document.getElementById('forgot-result').textContent=data.mensaje;
        document.getElementById('forgot-result').classList.remove('hidden','alert-error');document.getElementById('forgot-result').classList.add('alert-success');
        document.getElementById('forgot-new-password').value='';
        document.getElementById('forgot-confirm-password').value='';
        document.getElementById('forgot-code').value='';
    }catch(e){document.getElementById('forgot-result').textContent=e.message;document.getElementById('forgot-result').classList.remove('hidden','alert-success');document.getElementById('forgot-result').classList.add('alert-error');}
}