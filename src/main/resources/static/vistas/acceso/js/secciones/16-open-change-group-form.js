// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/16-open-change-group-form.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método enrollInActivity: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function enrollInActivity(activityId) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('inscripcion.registrar')) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(activityId);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nc = getCurrentStudentNc();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!act || !nc) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const block = getEnrollmentBlock(nc, act);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (block) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ ${block.long}`);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    pendingEnrollActivityId = activityId;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('enroll-summary').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#enrollInActivity-1", [`${buildActivityLogo(act.name, 'sm')}`, `${escapeHTML(act.name)}`, `${buildScheduleChip(act.schedule, true)}`, `${escapeHTML(act.group)}`, `${buildGroupTypeBadge(act)}`, `${act.type === GROUP_TYPES.SELECTIVO ? SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#enrollInActivity-2", []) : ''}`, `${escapeHTML(act.location)}`, `${escapeHTML(act.teacher)}`, `${formatPeriod(act.period)}`]);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('enroll-email').checked = true;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('enroll-email-label').textContent = `Enviarme la confirmación a mi correo (${currentUser.email})`;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-enroll');
}


// [BÁSICO] Función/método confirmEnrollment: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function confirmEnrollment() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(pendingEnrollActivityId);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nc = getCurrentStudentNc();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!act || !nc) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const block = getEnrollmentBlock(nc, act);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (block) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        closeModal('modal-enroll');
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`❌ ${block.long}`);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderAll();
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const isSelective = act.type === GROUP_TYPES.SELECTIVO;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const emailConfirmation = document.getElementById('enroll-email').checked;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (currentUser && currentUser.role === 'alumno' && act.idSql) {
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const data = await peticionSQL('/api/mis-inscripciones', {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                method: 'POST',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                headers: { 'Content-Type': 'application/json' },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                body: JSON.stringify({ id_grupo: act.idSql })
            });
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const status = data.estado || (isSelective ? 'Pendiente' : 'Inscrito');
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            lastEnrollmentId = 'ENR-' + String(data.id).padStart(3, '0');
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const receipt = `INS-${SYSTEM_CONFIG.currentPeriod}-${String(data.id).padStart(4, '0')}`;
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const emailNote = emailConfirmation && currentUser.email
                ? SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#confirmEnrollment-1", [`${escapeHTML(currentUser.email)}`])
                : '';
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            document.getElementById('enroll-done-content').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#confirmEnrollment-2", [`${status === 'Inscrito' ? '¡Quedaste inscrito!' : 'Solicitud enviada'}`, `${status === 'Inscrito'
                        ? 'Tu lugar quedó apartado. Preséntate el día y la hora de tu grupo.'
                        : isSelective
                            ? 'El Departamento revisará tu admisión al selectivo. Mientras tanto no puedes inscribirte a una extraescolar; si no eres aceptado, podrás elegir una.'
                            : 'El Departamento revisará tu solicitud.'}`, `${escapeHTML(act.name)}`, `${buildScheduleChip(act.schedule, true)}`, `${escapeHTML(act.group)}`, `${escapeHTML(act.location)}`, `${receipt}`, `${emailNote}`]);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            closeModal('modal-enroll');
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await Promise.all([cargarActividadesSQL(), cargarInscripcionesSQL()]);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            renderAll();
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            logEvent('Inscripción', `${nc} → ${act.name}, grupo ${act.group}`);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            openModal('modal-enroll-done');
        } catch(err) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            closeModal('modal-enroll');
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`❌ ${err.message}`);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const status = (isSelective || SYSTEM_CONFIG.requireApproval) ? 'Pendiente' : 'Inscrito';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const enr = createEnrollmentRecord({
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        id: generateNextId(enrollmentsState, 'ENR-', 3),
        nc,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        activityId: act.id,
        status,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        requestDate: todayISO()
    });
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    enr.receipt = `INS-${SYSTEM_CONFIG.currentPeriod}-${String(enrollmentSequence++).padStart(4, '0')}`;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.emailConfirmation = emailConfirmation;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enrollmentsState.push(enr);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (status === 'Inscrito') act.taken++;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    lastEnrollmentId = enr.id;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const emailNote = enr.emailConfirmation
        ? SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#confirmEnrollment-3", [`${escapeHTML(currentUser.email)}`])
        : '';

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('enroll-done-content').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#confirmEnrollment-4", [`${status === 'Inscrito' ? '¡Quedaste inscrito!' : 'Solicitud enviada'}`, `${status === 'Inscrito'
                ? 'Tu lugar quedó apartado. Preséntate el día y la hora de tu grupo.'
                : isSelective
                    ? 'El Departamento revisará tu admisión al selectivo. Mientras tanto no puedes inscribirte a una extraescolar; si no eres aceptado, podrás elegir una.'
                    : 'El Departamento revisará tu solicitud.'}`, `${escapeHTML(act.name)}`, `${buildScheduleChip(act.schedule, true)}`, `${escapeHTML(act.group)}`, `${escapeHTML(act.location)}`, `${enr.receipt}`, `${emailNote}`]);

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    closeModal('modal-enroll');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Inscripción', `${findStudent(nc)?.name || nc} → ${act.name}, grupo ${act.group}`);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-enroll-done');
}


// [BÁSICO] Función/método printEnrollmentReceipt: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function printEnrollmentReceipt() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const enr = findEnrollment(lastEnrollmentId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!enr) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const student = findStudent(enr.nc);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    printDocument(SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#printEnrollmentReceipt-1", [`${buildPrintHeader('Comprobante de inscripción')}`, `${escapeHTML(student?.name || '')}`, `${enr.nc}`, `${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${escapeHTML(enr.schedule)}`, `${formatPeriod(enr.period)}`, `${formatDate(enr.requestDate)}`, `${enr.receipt || enr.id}`, `${enr.status}`]));
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let changeGroupEnrollmentId = null;


// [BÁSICO] Función/método openChangeGroupForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openChangeGroupForm(enrollmentId) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const enr = findEnrollment(enrollmentId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!enr || !canManageEnrollment(enr)) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (enr.status !== 'Inscrito' || enr.period !== SYSTEM_CONFIG.currentPeriod) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ Solo se puede cambiar de grupo una inscripción vigente.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    changeGroupEnrollmentId = enrollmentId;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const options = activitiesState.filter(a => a.name === enr.activityName && a.id !== enr.activityId &&
        (a.type || GROUP_TYPES.EXTRAESCOLAR) === (enr.groupType || GROUP_TYPES.EXTRAESCOLAR));
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('change-group-summary').textContent =
        `${enr.activityName} · actualmente en el grupo ${enr.group} (${enr.schedule}). Elige el nuevo grupo:`;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
    document.getElementById('change-group-options').innerHTML = options.length ? options.map(act => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const block = getEnrollmentBlock(enr.nc, act, enr.id);
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#fragmento-1", [`${block ? 'is-disabled' : ''}`, `${act.id}`, `${block ? 'disabled' : ''}`, `${buildScheduleChip(act.schedule)}`, `${escapeHTML(act.group)}`, `${act.taken}`, `${act.capacity}`, `${block ? ` · ${block.short}` : ''}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#openChangeGroupForm-1", []);

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    setFieldError('change-group', '', false);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-change-group');
}


// [BÁSICO] Función/método handleChangeGroupSubmit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function handleChangeGroupSubmit(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const enr = findEnrollment(changeGroupEnrollmentId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!enr || !canManageEnrollment(enr)) return;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const selected = document.querySelector('input[name="new-group"]:checked');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!selected) {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        document.getElementById('change-group-error').textContent = 'Elige un grupo.';
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const target = findActivity(selected.value);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const block = getEnrollmentBlock(enr.nc, target, enr.id);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (block) {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        document.getElementById('change-group-error').textContent = block.long;
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const from = enr.group;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (enr.idSql && target.idSql) {
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await peticionSQL(`/api/mis-inscripciones/${enr.idSql}/grupo`, {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                method: 'PUT',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                headers: { 'Content-Type': 'application/json' },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                body: JSON.stringify({ id_grupo_nuevo: target.idSql })
            });
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            closeModal('modal-change-group');
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await Promise.all([cargarActividadesSQL(), cargarInscripcionesSQL()]);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            renderAll();
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            logEvent('Cambio de grupo', `${enr.nc} · ${enr.activityName} ${from} → ${target.group}`);
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`✅ Cambio registrado en SQL Server: grupo ${target.group} (${target.schedule}).`);
        } catch(err) {
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            document.getElementById('change-group-error').textContent = err.message;
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const previous = findActivity(enr.activityId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (previous && previous.taken > 0) previous.taken--;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    target.taken++;

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    Object.assign(enr, { activityId: target.id, group: target.group, schedule: target.schedule });
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.history.push({ status: 'Cambio de grupo', date: todayISO(), note: `Grupo ${from} → ${target.group}` });

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    closeModal('modal-change-group');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Cambio de grupo', `${findStudent(enr.nc)?.name || enr.nc} · ${enr.activityName} ${from} → ${target.group}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify(`✅ Cambio realizado: ahora estás en el grupo ${target.group} (${target.schedule}).`);
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let dropEnrollmentId = null;


// [BÁSICO] Función/método canManageEnrollment: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function canManageEnrollment(enr) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (hasPermission('inscripciones.validar')) return true;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (hasPermission('inscripcion.registrar') && enr.nc === getCurrentStudentNc()) return true;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('⛔ No puedes modificar la inscripción de otro estudiante.');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return false;
}


// [BÁSICO] Función/método openDropForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function openDropForm(enrollmentId) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const enr = findEnrollment(enrollmentId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!enr || !canManageEnrollment(enr)) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (enr.status !== 'Inscrito') {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('⚠️ Solo se puede dar de baja una inscripción vigente.');
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    dropEnrollmentId = enrollmentId;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const student = findStudent(enr.nc);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('drop-form').reset();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    clearFormErrors('drop-form');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('drop-summary').textContent =
        `${student?.name || enr.nc} · ${enr.activityName}, grupo ${enr.group} (${enr.schedule}). El lugar quedará libre para otro estudiante.`;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('drop-reason').innerHTML = '<option value="">Selecciona la causa...</option>' +
        ABANDON_REASONS.map(r => `<option>${r}</option>`).join('');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-drop');
}


// [BÁSICO] Función/método handleDropSubmit: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function handleDropSubmit(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const enr = findEnrollment(dropEnrollmentId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!enr || !canManageEnrollment(enr)) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if (!checkField('drop-reason', ['required'])) return;

    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const reason = document.getElementById('drop-reason').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const note   = document.getElementById('drop-note').value.trim();
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const motivo = note ? `${reason} — ${note}` : reason;

    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (enr.idSql) {
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await peticionSQL(`/api/mis-inscripciones/${enr.idSql}/baja`, {
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                method: 'PUT',
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                headers: { 'Content-Type': 'application/json' },
                // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
                body: JSON.stringify({ motivo })
            });
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            closeModal('modal-drop');
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await Promise.all([cargarActividadesSQL(), cargarInscripcionesSQL()]);
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            renderAll();
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            logEvent('Baja', `${enr.nc} · ${enr.activityName} ${enr.group} · ${reason}`);
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify('✅ Baja registrada en SQL Server.');
        } catch(err) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify(`❌ ${err.message}`);
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const act = findActivity(enr.activityId);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (act && act.taken > 0) act.taken--;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.status = 'Baja';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.dropReason = reason;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.dropNote = note;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    enr.history.push({ status: 'Baja', date: todayISO(), note: reason });

    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    closeModal('modal-drop');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    logEvent('Baja', `${findStudent(enr.nc)?.name || enr.nc} · ${enr.activityName} ${enr.group} · ${reason}`);
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    notify('Baja registrada.');
}



// [BÁSICO] Función/método printDocument: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function printDocument(html) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const root = document.getElementById('print-root');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    root.innerHTML = html;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    document.body.classList.add('print-mode');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
cleanup = () => {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        document.body.classList.remove('print-mode');
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        root.innerHTML = '';
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        window.removeEventListener('afterprint', cleanup);
    };
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    window.addEventListener('afterprint', cleanup);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.print();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    setTimeout(cleanup, 1000);
}