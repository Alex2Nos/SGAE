/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 16 open change group form. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/16-open-change-group-form.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   enrollInActivity, confirmEnrollment, printEnrollmentReceipt, openChangeGroupForm, handleChangeGroupSubmit, canManageEnrollment
 *   openDropForm, handleDropSubmit, printDocument, cleanup
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   enroll-summary, enroll-email, enroll-email-label, enroll-done-content
 *   change-group-summary, change-group-options, input[name=, change-group-error
 *   drop-form, drop-summary, drop-reason, drop-note
 *   print-root
 */




'use strict';


/**
 * Paso 1 (UC-03 p9): muestra la pantalla de confirmación con el día y el
 * horario en grande antes de inscribir.
 * @param {string} activityId
 */

// GUÍA: Auxiliar de enroll in actividad: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: activityId.
function enrollInActivity(activityId) {
    if (!requirePermission('inscripcion.registrar')) return;
    const act = findActivity(activityId);
    const nc = getCurrentStudentNc();
    if (!act || !nc) return;

    const block = getEnrollmentBlock(nc, act);
    if (block) {
        notify(`❌ ${block.long}`);
        return;
    }

    pendingEnrollActivityId = activityId;
    document.getElementById('enroll-summary').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#enrollInActivity-1", [`${buildActivityLogo(act.name, 'sm')}`, `${escapeHTML(act.name)}`, `${buildScheduleChip(act.schedule, true)}`, `${escapeHTML(act.group)}`, `${buildGroupTypeBadge(act)}`, `${act.type === GROUP_TYPES.SELECTIVO ? SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#enrollInActivity-2", []) : ''}`, `${escapeHTML(act.location)}`, `${escapeHTML(act.teacher)}`, `${formatPeriod(act.period)}`]);
    document.getElementById('enroll-email').checked = true;
    document.getElementById('enroll-email-label').textContent = `Enviarme la confirmación a mi correo (${currentUser.email})`;
    openModal('modal-enroll');
}

/**
 * Paso 2 (UC-03 p10-p14): registra la inscripción y muestra la confirmación.
 * Guarda en SQL Server cuando el estudiante tiene sesión activa; de lo contrario
 * usa el estado en memoria (modo sin conexión / roles de demostración).
 */

// GUÍA: Auxiliar de confirm inscripción: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function confirmEnrollment() {
    const act = findActivity(pendingEnrollActivityId);
    const nc = getCurrentStudentNc();
    if (!act || !nc) return;

    // Se vuelve a revisar por si el cupo cambió mientras confirmaba
    const block = getEnrollmentBlock(nc, act);
    if (block) {
        closeModal('modal-enroll');
        notify(`❌ ${block.long}`);
        renderAll();
        return;
    }

    const isSelective = act.type === GROUP_TYPES.SELECTIVO;
    const emailConfirmation = document.getElementById('enroll-email').checked;

    // ── Conexión SQL ──────────────────────────────────────────────────────
    if (currentUser && currentUser.role === 'alumno' && act.idSql) {
        try {
            const data = await peticionSQL('/api/mis-inscripciones', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id_grupo: act.idSql })
            });
            const status = data.estado || (isSelective ? 'Pendiente' : 'Inscrito');
            lastEnrollmentId = 'ENR-' + String(data.id).padStart(3, '0');
            const receipt = `INS-${SYSTEM_CONFIG.currentPeriod}-${String(data.id).padStart(4, '0')}`;
            const emailNote = emailConfirmation && currentUser.email
                ? SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#confirmEnrollment-1", [`${escapeHTML(currentUser.email)}`])
                : '';
            document.getElementById('enroll-done-content').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#confirmEnrollment-2", [`${status === 'Inscrito' ? '¡Quedaste inscrito!' : 'Solicitud enviada'}`, `${status === 'Inscrito'
                        ? 'Tu lugar quedó apartado. Preséntate el día y la hora de tu grupo.'
                        : isSelective
                            ? 'El Departamento revisará tu admisión al selectivo. Mientras tanto no puedes inscribirte a una extraescolar; si no eres aceptado, podrás elegir una.'
                            : 'El Departamento revisará tu solicitud.'}`, `${escapeHTML(act.name)}`, `${buildScheduleChip(act.schedule, true)}`, `${escapeHTML(act.group)}`, `${escapeHTML(act.location)}`, `${receipt}`, `${emailNote}`]);
            closeModal('modal-enroll');
            await Promise.all([cargarActividadesSQL(), cargarInscripcionesSQL()]);
            renderAll();
            logEvent('Inscripción', `${nc} → ${act.name}, grupo ${act.group}`);
            openModal('modal-enroll-done');
        } catch(err) {
            closeModal('modal-enroll');
            notify(`❌ ${err.message}`);
        }
        return;
    }

    // ── Modo sin conexión (datos en memoria) ──────────────────────────────
    const status = (isSelective || SYSTEM_CONFIG.requireApproval) ? 'Pendiente' : 'Inscrito';
    const enr = createEnrollmentRecord({
        id: generateNextId(enrollmentsState, 'ENR-', 3),
        nc,
        activityId: act.id,
        status,
        requestDate: todayISO()
    });
    enr.receipt = `INS-${SYSTEM_CONFIG.currentPeriod}-${String(enrollmentSequence++).padStart(4, '0')}`;
    enr.emailConfirmation = emailConfirmation;
    enrollmentsState.push(enr);
    if (status === 'Inscrito') act.taken++;
    lastEnrollmentId = enr.id;

    const emailNote = enr.emailConfirmation
        ? SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#confirmEnrollment-3", [`${escapeHTML(currentUser.email)}`])
        : '';

    document.getElementById('enroll-done-content').innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#confirmEnrollment-4", [`${status === 'Inscrito' ? '¡Quedaste inscrito!' : 'Solicitud enviada'}`, `${status === 'Inscrito'
                ? 'Tu lugar quedó apartado. Preséntate el día y la hora de tu grupo.'
                : isSelective
                    ? 'El Departamento revisará tu admisión al selectivo. Mientras tanto no puedes inscribirte a una extraescolar; si no eres aceptado, podrás elegir una.'
                    : 'El Departamento revisará tu solicitud.'}`, `${escapeHTML(act.name)}`, `${buildScheduleChip(act.schedule, true)}`, `${escapeHTML(act.group)}`, `${escapeHTML(act.location)}`, `${enr.receipt}`, `${emailNote}`]);

    closeModal('modal-enroll');
    renderAll();
    logEvent('Inscripción', `${findStudent(nc)?.name || nc} → ${act.name}, grupo ${act.group}`);
    openModal('modal-enroll-done');
}

/** Comprobante imprimible de la última inscripción (ahorra papel: opcional). */

// GUÍA: Auxiliar de imprimir inscripción receipt: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
function printEnrollmentReceipt() {
    const enr = findEnrollment(lastEnrollmentId);
    if (!enr) return;
    const student = findStudent(enr.nc);
    printDocument(SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#printEnrollmentReceipt-1", [`${buildPrintHeader('Comprobante de inscripción')}`, `${escapeHTML(student?.name || '')}`, `${enr.nc}`, `${escapeHTML(enr.activityName)}`, `${escapeHTML(enr.group)}`, `${escapeHTML(enr.schedule)}`, `${formatPeriod(enr.period)}`, `${formatDate(enr.requestDate)}`, `${enr.receipt || enr.id}`, `${enr.status}`]));
}

/* ---------- 23.4 Cambio de grupo ---------- */

/** Inscripción que se está cambiando de grupo. */
let changeGroupEnrollmentId = null;

/**
 * Abre el cambio de grupo (turno). Solo se ofrecen grupos de la misma
 * actividad con lugar, abiertos y sin choque de horario.
 * Lo puede hacer el propio estudiante o el Departamento.
 */

// GUÍA: Control de acceso a la interfaz o flujo: abrir change grupo formulario. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: enrollmentId.
function openChangeGroupForm(enrollmentId) {
    const enr = findEnrollment(enrollmentId);
    if (!enr || !canManageEnrollment(enr)) return;
    if (enr.status !== 'Inscrito' || enr.period !== SYSTEM_CONFIG.currentPeriod) {
        notify('⚠️ Solo se puede cambiar de grupo una inscripción vigente.');
        return;
    }

    changeGroupEnrollmentId = enrollmentId;
    // Solo grupos del mismo tipo: pasar a un selectivo requiere solicitar admisión
    const options = activitiesState.filter(a => a.name === enr.activityName && a.id !== enr.activityId &&
        (a.type || GROUP_TYPES.EXTRAESCOLAR) === (enr.groupType || GROUP_TYPES.EXTRAESCOLAR));
    document.getElementById('change-group-summary').textContent =
        `${enr.activityName} · actualmente en el grupo ${enr.group} (${enr.schedule}). Elige el nuevo grupo:`;

    document.getElementById('change-group-options').innerHTML = options.length ? options.map(act => {
        const block = getEnrollmentBlock(enr.nc, act, enr.id);
        return SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#fragmento-1", [`${block ? 'is-disabled' : ''}`, `${act.id}`, `${block ? 'disabled' : ''}`, `${buildScheduleChip(act.schedule)}`, `${escapeHTML(act.group)}`, `${act.taken}`, `${act.capacity}`, `${block ? ` · ${block.short}` : ''}`]);
    }).join('') : SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#openChangeGroupForm-1", []);

    setFieldError('change-group', '', false);
    openModal('modal-change-group');
}

/** Aplica el cambio de grupo: libera el lugar anterior y ocupa el nuevo. */

// GUÍA: Auxiliar de procesar change grupo enviar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/mis-inscripciones/${enr.idSql}/grupo.
// Entradas: event.
async function handleChangeGroupSubmit(event) {
    event.preventDefault();
    const enr = findEnrollment(changeGroupEnrollmentId);
    if (!enr || !canManageEnrollment(enr)) return;

    const selected = document.querySelector('input[name="new-group"]:checked');
    if (!selected) {
        document.getElementById('change-group-error').textContent = 'Elige un grupo.';
        return;
    }
    const target = findActivity(selected.value);
    const block = getEnrollmentBlock(enr.nc, target, enr.id);
    if (block) {
        document.getElementById('change-group-error').textContent = block.long;
        return;
    }

    const from = enr.group;

    // ── Conexión SQL ──────────────────────────────────────────────────────
    if (enr.idSql && target.idSql) {
        try {
            await peticionSQL(`/api/mis-inscripciones/${enr.idSql}/grupo`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id_grupo_nuevo: target.idSql })
            });
            closeModal('modal-change-group');
            await Promise.all([cargarActividadesSQL(), cargarInscripcionesSQL()]);
            renderAll();
            logEvent('Cambio de grupo', `${enr.nc} · ${enr.activityName} ${from} → ${target.group}`);
            notify(`✅ Cambio registrado en SQL Server: grupo ${target.group} (${target.schedule}).`);
        } catch(err) {
            document.getElementById('change-group-error').textContent = err.message;
        }
        return;
    }

    // ── Modo sin conexión ─────────────────────────────────────────────────
    const previous = findActivity(enr.activityId);
    if (previous && previous.taken > 0) previous.taken--;
    target.taken++;

    Object.assign(enr, { activityId: target.id, group: target.group, schedule: target.schedule });
    enr.history.push({ status: 'Cambio de grupo', date: todayISO(), note: `Grupo ${from} → ${target.group}` });

    closeModal('modal-change-group');
    renderAll();
    logEvent('Cambio de grupo', `${findStudent(enr.nc)?.name || enr.nc} · ${enr.activityName} ${from} → ${target.group}`);
    notify(`✅ Cambio realizado: ahora estás en el grupo ${target.group} (${target.schedule}).`);
}

/* ---------- 23.5 Bajas con causa de abandono ---------- */

/** Inscripción a la que se le registra la baja. */
let dropEnrollmentId = null;

/**
 * Indica si el usuario actual puede modificar la inscripción:
 * el Departamento cualquiera; el estudiante solo las suyas.
 */

// GUÍA: Comprobación de comprobar si puede manage inscripción. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: enr.
function canManageEnrollment(enr) {
    if (hasPermission('inscripciones.validar')) return true;
    if (hasPermission('inscripcion.registrar') && enr.nc === getCurrentStudentNc()) return true;
    notify('⛔ No puedes modificar la inscripción de otro estudiante.');
    return false;
}

/** Abre el formulario de baja, que pide la causa del abandono. */

// GUÍA: Control de acceso a la interfaz o flujo: abrir drop formulario. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Busca elementos: drop-form, drop-summary, drop-reason.
// Entradas: enrollmentId.
function openDropForm(enrollmentId) {
    const enr = findEnrollment(enrollmentId);
    if (!enr || !canManageEnrollment(enr)) return;
    if (enr.status !== 'Inscrito') {
        notify('⚠️ Solo se puede dar de baja una inscripción vigente.');
        return;
    }
    dropEnrollmentId = enrollmentId;
    const student = findStudent(enr.nc);
    document.getElementById('drop-form').reset();
    clearFormErrors('drop-form');
    document.getElementById('drop-summary').textContent =
        `${student?.name || enr.nc} · ${enr.activityName}, grupo ${enr.group} (${enr.schedule}). El lugar quedará libre para otro estudiante.`;
    document.getElementById('drop-reason').innerHTML = '<option value="">Selecciona la causa...</option>' +
        ABANDON_REASONS.map(r => SGAEVistaHTML.render("vistas/acceso/secciones/16-open-change-group-form#html-local-1", [`${r}`])).join('');
    openModal('modal-drop');
}

/** Registra la baja con su causa y libera el lugar. */

// GUÍA: Auxiliar de procesar drop enviar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/mis-inscripciones/${enr.idSql}/baja.
// Entradas: event.
async function handleDropSubmit(event) {
    event.preventDefault();
    const enr = findEnrollment(dropEnrollmentId);
    if (!enr || !canManageEnrollment(enr)) return;
    if (!checkField('drop-reason', ['required'])) return;

    const reason = document.getElementById('drop-reason').value;
    const note   = document.getElementById('drop-note').value.trim();
    const motivo = note ? `${reason} — ${note}` : reason;

    // ── Conexión SQL ──────────────────────────────────────────────────────
    if (enr.idSql) {
        try {
            await peticionSQL(`/api/mis-inscripciones/${enr.idSql}/baja`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ motivo })
            });
            closeModal('modal-drop');
            await Promise.all([cargarActividadesSQL(), cargarInscripcionesSQL()]);
            renderAll();
            logEvent('Baja', `${enr.nc} · ${enr.activityName} ${enr.group} · ${reason}`);
            notify('✅ Baja registrada en SQL Server.');
        } catch(err) {
            notify(`❌ ${err.message}`);
        }
        return;
    }

    // ── Modo sin conexión ─────────────────────────────────────────────────
    const act = findActivity(enr.activityId);
    if (act && act.taken > 0) act.taken--;
    enr.status = 'Baja';
    enr.dropReason = reason;
    enr.dropNote = note;
    enr.history.push({ status: 'Baja', date: todayISO(), note: reason });

    closeModal('modal-drop');
    renderAll();
    logEvent('Baja', `${findStudent(enr.nc)?.name || enr.nc} · ${enr.activityName} ${enr.group} · ${reason}`);
    notify('Baja registrada.');
}

/* ---------- 23.6 Impresión ---------- */

/**
 * Imprime solo el contenido indicado. Se coloca en #print-root y el resto de
 * la página se oculta durante la impresión. Desde el diálogo de impresión
 * también se puede "Guardar como PDF".
 * @param {string} html
 */

// GUÍA: Auxiliar de imprimir document: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Conecta eventos del navegador con acciones.
// Entradas: html.
function printDocument(html) {
    const root = document.getElementById('print-root');
    root.innerHTML = html;
    document.body.classList.add('print-mode');
    // GUÍA: Auxiliar de cleanup: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Actualiza el marcado del navegador.
    const      
cleanup = () => {
        document.body.classList.remove('print-mode');
        root.innerHTML = '';
        window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1000);
}