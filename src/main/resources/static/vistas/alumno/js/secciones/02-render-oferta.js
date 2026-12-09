/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Estudiante: mostrar oferta. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/alumno/js/secciones/02-render-oferta.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderOferta, renderInscripciones, jsArg.
 */




'use strict';



/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderOferta()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/secciones/02-render-oferta.js
 * MENÚ: alumno -> «Oferta de actividades» (clave oferta). tarjetas, filtros y botones de inscripción; reglas en alumno.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > MI PORTAL > Oferta de actividades [oferta] | renderOferta
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de oferta. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderOferta() {
    const f=globalThis.SGCCPaginas?.filtro('alumno','oferta');if(f?.cat)filtroCategoria=f.cat;
    const body = document.getElementById('page-body');
    const yaInscrito = tieneInscripcionActiva();
    const actsFiltradas = actividades.filter(a =>
        ['activo','cerrado','otro periodo','sin grupo'].includes(String(a.status || '').toLowerCase())
        && (filtroCategoria==='Todas'||String(a.category||'Sin categoría')===filtroCategoria)
        && [a.name,a.teacher,a.discipline,a.location,a.group].join(' ').toLowerCase().includes(filtroBusqueda.toLowerCase()));

    const alertaBanner = yaInscrito
        ? SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-1", [])
        : (!datosInscripcionListos?SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-2", []):ventanaInscripcion?.abierta!==true?SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-3", []):'');

    const cards = actsFiltradas.map(a => {
        const disponibles = Number(a.capacity || 0) - Number(a.taken || 0);
        const estaInscrito = yaInscritoEnGrupo(a.idSql);
        const cerrado = (a.status || '').toLowerCase() === 'cerrado';
        const tipoValido = ['Selectivo','Extraescolar'].includes(a.type);
        const otroPeriodo = !periodo || periodo.id == null || Number(a.periodoId) !== Number(periodo.id);

        let capBadge = `<span class="capacity-badge${disponibles <= 3 ? ' low' : ''}">${disponibles} lugar${disponibles !== 1 ? 'es' : ''}</span>`;
        if (disponibles <= 0) capBadge = `<span class="capacity-badge full">Sin cupo</span>`;

        let btn = '';
        if (estaInscrito) {
            // V20.30.3: una reserva pendiente no es una aceptación académica.
            const registro=inscripciones.find(i=>esDelPeriodoActual(i)&&Number(i.idGrupo)===Number(a.idSql)&&!['cancelada','rechazada','baja'].includes(String(i.estado||'').toLowerCase()));
            const estado=String(registro?.estado||'');
            const etiqueta=estado.toLowerCase()==='pendiente'?'Pendiente de aceptación':estado||'Estado por confirmar';
            btn = `<span class="status-chip${['inscrito','activo','acreditado'].includes(estado.toLowerCase())?' activa':''}">${escHtml(etiqueta)}</span>`;
        } else if (String(a.status||'').toLowerCase() === 'sin grupo') {
            btn = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-1", []);
        } else if (!tipoValido) {
            btn = `<span class="tag">Tipo de actividad en revisión</span>`;
        } else if (otroPeriodo) {
            btn = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-2", []);
        } else if (cerrado) {
            btn = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-3", []);
        } else if (disponibles <= 0) {
            btn = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-4", []);
        } else if (!datosInscripcionListos) {
            btn = `<span class="tag">Elegibilidad por comprobar</span>`;
        } else if (ventanaInscripcion?.abierta!==true) {
            btn = `<span class="tag">Inscripción cerrada</span>`;
        } else if (expediente?.avanceCreditos?.requiereRevision) {
            btn = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-5", []);
        } else if (expediente?.avanceCreditos?.limite) {
            btn = `<span class="tag">Límite de créditos alcanzado</span>`;
        } else if (yaInscrito) {
            btn = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-6", []);
        } else {
            btn = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-7", [`${Number(a.idSql)}`, `${jsArg(a.name)}`]);
        }

        const tipoBadge = a.type === 'Selectivo'
            ? SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-8", [])
            : tipoValido ? SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-9", []) : `<span class="tag">Tipo desconocido</span>`;

        return SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-10", [`${escHtml(a.name)}`, `${a.group ? ` <span class="tag" style="font-weight:400">${escHtml(a.group)}</span>` : ''}`, `${tipoBadge}`, `${a.period ? `<span>🗓️ ${escHtml(a.period)}</span>` : ''}`, `${a.discipline ? `<span>🎯 ${escHtml(a.discipline)}</span>` : ''}`, `${a.teacher ? `<span>👤 ${escHtml(a.teacher)}</span>` : ''}`, `${a.schedule ? `<span>🕐 ${escHtml(a.schedule)}</span>` : ''}`, `${a.turno ? `<span>🌅 ${escHtml(a.turno)}</span>` : ''}`, `${a.location ? `<span>📍 ${escHtml(a.location)}</span>` : ''}`, `${capBadge}`, `${btn}`]);
    }).join('');

    const perfil=expediente?.perfil||{};
    const nombre=perfil.nombre||me?.username||'Estudiante';
    const avance=expediente?.avanceCreditos;
    const liberados=(avance?.revisionRequerida||avance?.requiereRevision)?'En revisión':Number.isInteger(avance?.creditosValidados)?`${avance.creditosValidados} registrados`:'No disponible';
    const cats=[...new Set(actividades.map(a=>String(a.category||'Sin categoría')))];
    const cabecera=SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-4", [`${escHtml(nombre)}`, `${escHtml(perfil.matricula||me?.nc||me?.username||'')}`, `${escHtml(perfil.carrera||'Sin carrera')}`, `${escHtml(perfil.semestre??'Sin dato')}`, `${escHtml(perfil.turno||'Sin dato')}`, `${escHtml(perfil.periodoIngreso||'Sin dato')}`, `${escHtml(liberados)}`]);
    const controles=SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-5", [`${escHtml(filtroBusqueda)}`, `${cats.map(c=>`<option value="${escHtml(c)}" ${filtroCategoria===c?'selected':''}>${escHtml(c)}</option>`).join('')}`]);
    body.innerHTML = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-6", [`${cabecera}`, `${actsFiltradas.length}`, `${controles}`, `${alertaBanner}`, `${cards||SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-7", [])}`]);
    document.getElementById('buscar-oferta').oninput=e=>{filtroBusqueda=e.target.value;const pos=e.target.selectionStart;renderOferta();const input=document.getElementById('buscar-oferta');input.focus();input.setSelectionRange(pos,pos);};
    document.getElementById('categoria-oferta').onchange=e=>{if(globalThis.SGCCPaginas?.filtrar('alumno','oferta',e.target.value))return;filtroCategoria=e.target.value;renderOferta();};
}

let inscripcionEnCurso=false;
window.inscribirse = async function(idGrupo, nombre) {
    if(inscripcionEnCurso)return;
    const candidato=actividades.find(a=>Number(a.idSql)===Number(idGrupo));
    if(!candidato||!['Selectivo','Extraescolar'].includes(candidato.type)||expediente?.avanceCreditos?.limite)return showNotice('error','La actividad o el expediente requiere revisión.');
    if(!datosInscripcionListos||ventanaInscripcion?.abierta!==true)return showNotice('error','No está disponible la inscripción ordinaria. Actualiza la página.');
    showNotice('', '');
    if(!confirm('¿Confirmas tu inscripción en '+nombre+'? Verifica que no interfiera con tu carga académica. Solo se admite una actividad por semestre.'))return;
    inscripcionEnCurso=true;
    try {
        const r = await api(consultaMatriculaLocal?'/acceso-matricula/inscripciones':'/mis-inscripciones', {method: 'POST', body: JSON.stringify({id_grupo: idGrupo})});
        await cargarDatos();
        // Los selectivos quedan "Pendiente" hasta que el Departamento acepta al estudiante.
        showNotice('ok', r && r.estado === 'Pendiente'
            ? `Solicitud enviada: ${nombre}. Queda pendiente hasta que el Departamento la acepte.`
            : `Inscripción realizada: ${nombre}`);
        renderSection(vistaActual);
        if(consultaMatriculaLocal && r?.id){
            // Comprobante local descargable; no contiene contraseñas ni se envía automáticamente.
            const texto=['SGCC · Departamento de Actividades Extraescolares','Comprobante de '+(r.estado==='Pendiente'?'solicitud (pendiente de aceptación)':'inscripción'), 'Folio: '+r.id,'Matrícula: '+(expediente?.perfil?.matricula||''),'Nombre: '+(expediente?.perfil?.nombre||''),'Actividad: '+nombre,'Grupo: '+(candidato.group||''),'Horario: '+(candidato.schedule||''),'Periodo: '+(periodo?.nombre||''),'Estado: '+r.estado].join('\n');
            const url=URL.createObjectURL(new Blob([texto],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='SGCC-comprobante-'+r.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
        }
    } catch (e) {
        showNotice('error', e.message);
    } finally {inscripcionEnCurso=false;}
};

// ── Mis inscripciones ────────────────────────────────────────────────────────


/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderInscripciones()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/secciones/02-render-oferta.js
 * MENÚ: alumno -> «Mis inscripciones» (clave inscripciones). lista de inscripciones y controles de baja; modal en index.html.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > MI PORTAL > Mis inscripciones [inscripciones] | renderInscripciones
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de inscripciones. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderInscripciones() {
    const body = document.getElementById('page-body');
    if (inscripciones.length === 0) {
        body.innerHTML = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderInscripciones-1", []);
        return;
    }

    const filas = inscripciones.map(i => {
        const estado = i.estado || 'Pendiente';
        // Colores según los estados reales de SGCC_DB (antes "Inscrito" se veía como pendiente).
        const e = estado.toLowerCase();
        const estadoClass = ['inscrito', 'acreditado', 'activo'].includes(e) ? 'activa'
            : (['cancelada', 'rechazada', 'baja', 'no acreditado'].includes(e) ? 'cancelada' : 'pendiente');
        // Mismo criterio que el servidor: solo una inscripción Inscrito o Pendiente puede darse de baja.
        const esBajaDisponible = !consultaMatriculaLocal && ['inscrito', 'activo', 'pendiente'].includes(e);
        const btnBaja = esBajaDisponible
            ? (window.SGCCIconos ? SGCCIconos.boton('baja','Consultar procedimiento de baja',`onclick="abrirBaja(${Number(i.id)},${jsArg(i.actividad)})"`)
               : SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-11", [`${Number(i.id)}`, `${jsArg(i.actividad)}`]))
            : '';
        return SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-12", [`${escHtml(i.actividad || '')}`, `${i.tipoGrupo?`<div><small>${escHtml(i.tipoGrupo)}</small></div>`:''}`, `${!consultaMatriculaLocal?`<div><small>Docente: ${escHtml(i.docente||'Por definir')}</small></div>`:''}`, `${escHtml(i.grupo || '')}`, `${escHtml(i.horario || '')}`, `${i.lugar?`<div><small>Lugar: ${escHtml(i.lugar)}</small></div>`:''}`, `${i.ambitoLugar==='Interno' && i.lugar && resolvePlaceForMap(i.lugar).map==='unidad' && window.SGCCMapa ? SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-13", [`${jsArg(i.lugar)}`]) : ''}`, `${(i.ajustes||[]).map(a=>SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-14", [`${escHtml(a.fecha)}`, `${escHtml(a.tipo==='SUSPENDIDA'?'Suspendida':a.inicio+'–'+a.fin)}`, `${escHtml(a.nombre_lugar||'')}`, `${escHtml(a.motivo||'')}`])).join('')}`, `${escHtml(i.periodo || '')}`, `${window.SGCCIconos ? SGCCIconos.estatus(estado) : `<span class="status-chip ${estadoClass}">${escHtml(estado)}</span>`}`, `${escHtml(fechaISOVisible(i.fechaInscripcion))}`, `${btnBaja}`]);
    }).join('');

    body.innerHTML = SGCCVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderInscripciones-2", [`${inscripciones.length}`, `${inscripciones.length !== 1 ? 's' : ''}`, `${filas}`, `${window.SGCCIconos ? SGCCIconos.leyendaEstatus() + (inscripciones.some(i => ['inscrito','activo','pendiente'].includes(String(i.estado||'').toLowerCase())) ? SGCCIconos.leyenda(['baja']) : '') : ''}`]);
}

window.abrirBaja = function(id, nombre) {
    document.getElementById('baja-info').textContent = `Actividad: "${nombre}"`;
    document.getElementById('baja-overlay').classList.remove('hidden');
};

SGCCVistaHTML.alListo(() => {
    init();
    // Avisos de eventos nuevos y recordatorios visibles sin volver a iniciar sesión.
    // Polling liviano; los envíos se deduplican y guardan del lado de SQL Server.
    setInterval(async()=>{
        if(document.hidden)return;
        const [avisos,ev,ins]=await Promise.allSettled([api(consultaMatriculaLocal?'/acceso-matricula/avisos':'/alumnos/notificaciones'),api('/eventos-publicos'),api(consultaMatriculaLocal?'/acceso-matricula/inscripciones':'/mis-inscripciones')]);
        if(ins.status==='fulfilled'&&Array.isArray(ins.value)){inscripciones=ins.value;if(vistaActual==='inscripciones')renderInscripciones();}
        if(avisos.status==='fulfilled'&&Array.isArray(avisos.value)){
            avisosAlumno=avisos.value;
            const n=avisosAlumno.filter(a=>!(a.leida===1||a.leida===true)).length;
            const contador=document.getElementById('avisos-count');
            if(contador)contador.textContent=n?'('+n+')':'';
            if(vistaActual==='avisos')renderAvisos();
        }
        if(ev.status==='fulfilled'&&Array.isArray(ev.value)){
            eventosPublicos=ev.value;
            if(vistaActual==='eventos')renderEventos();
        }
    },60000);
});

// ── Helpers ──────────────────────────────────────────────────────────────────

// Escapa un argumento JavaScript dentro de un atributo HTML (nombres con comillas/apóstrofes).

// GUÍA: Auxiliar de js arg: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: s.
function jsArg(s) { return escHtml(JSON.stringify(String(s ?? ''))); }