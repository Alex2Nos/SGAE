/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de acceso: 03 cargar catalogos persona sql. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/03-cargar-catalogos-persona-sql.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   fillCatalogoSelects, cargarCatalogosPersonaSQL, openRegistroAlumno, editarAlumnoSQL, bajaAlumnoSQL, datosActividadForm
 *   openRegistroActividad, editarActividadSQL, renderCatalogosSQL, guardarPeriodoSQL, editarPeriodoSQL, eliminarPeriodoSQL
 *   guardarTurnoSQL, editarTurnoSQL, eliminarTurnoSQL, loginAsGuest
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   stu-career, stu-gender, form-student, modal-student-title
 *   stu-nc, stu-name, stu-paterno, stu-materno
 *   stu-turno, stu-periodo, act-name, act-category
 *   act-discipline, act-teacher, act-group, act-schedule
 *   act-location, act-map-point, act-capacity, act-close-date
 *   act-type, act-periodo, act-turno, dept-periodos-tbody
 *   dept-turnos-tbody, per-id, per-name, per-end
 *   per-start, per-current, tur-id, tur-end
 *   tur-name, tur-start
 */




'use strict';


// GUÍA: Auxiliar de fill catalogo selects: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador.
function fillCatalogoSelects() {
    for (const id of ['stu-periodo','act-periodo']) {
        const select=document.getElementById(id);if(!select)continue;
        const old=select.value;
        select.innerHTML='<option value="">Seleccionar periodo</option>'+
            periodosSQL.map(x=>SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#html-local-1", [`${x.id}`, `${escapeHTML(x.nombre)}`])).join('');
        select.value=old;
    }
    for (const id of ['stu-turno','act-turno']) {
        const select=document.getElementById(id);if(!select)continue;
        const old=select.value;
        select.innerHTML='<option value="">Sin turno asignado</option>'+
            turnosSQL.map(x=>SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#html-local-2", [`${x.id}`, `${escapeHTML(x.nombre)}`])).join('');
        select.value=old;
    }
}
/**
 * Catálogos oficiales para formulario de estudiantes de la vista histórica.
 * API /api/jefe/carreras + /api/jefe/generos -> JefeDepartamentoService -> base configurada.
 * No se permiten valores M/F ni nombres de carreras que no existan en el SQL real.
 */

// GUÍA: Consulta o preparación de cargar catalogos persona SQL. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function cargarCatalogosPersonaSQL() {
    try {
        const [carreras,generos] = await Promise.all([
            peticionSQL('/api/jefe/carreras'), peticionSQL('/api/jefe/generos')
        ]);
        const selectCarrera=document.getElementById('stu-career');
        const selectGenero=document.getElementById('stu-gender');
        if(!selectCarrera || !selectGenero) return false;
        const c=carreras.filter(x=>x.activo===true||x.activo===1);
        const g=generos.filter(x=>x.activo===true||x.activo===1);
        selectCarrera.innerHTML='<option value="">— Seleccionar carrera —</option>'+
          c.map(x=>SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#html-local-3", [`${escapeHTML(x.codigo)}`, `${escapeHTML(x.nombre)}`])).join('');
        selectGenero.innerHTML='<option value="">— Prefiero no responder —</option>'+
          g.map(x=>SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#html-local-4", [`${escapeHTML(x.codigo)}`, `${escapeHTML(x.nombre)}`])).join('');
        if(!c.length || !g.length) {
            notify('Faltan carreras o géneros activos en la base de datos. Solicita cargar los catálogos.');
            return false;
        }
        return true;
    }catch(e){notify('No se pudieron leer los catálogos oficiales: '+e.message);return false;}
}


// GUÍA: Control de acceso a la interfaz o flujo: abrir registro alumno. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Busca elementos: form-student, modal-student-title.
async function openRegistroAlumno() {
    if (!await cargarCatalogosPersonaSQL()) return;
    editingStudentId=null;
    document.getElementById('form-student').reset();
    document.getElementById('modal-student-title').textContent='Registrar estudiante en el padrón';
    openModal('modal-student');
}

// GUÍA: Auxiliar de editar alumno SQL: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Busca elementos: stu-nc, stu-name, stu-paterno, stu-materno, stu-career, stu-gender, stu-turno, stu-periodo.
// Entradas: id.
async function editarAlumnoSQL(id) {
    if (!requirePermission('datos.cargar')) return;
    if (!await cargarCatalogosPersonaSQL()) return;
    const alumno = studentsState.find(a=>a.idSql===id);
    if (!alumno) return;
    editingStudentId=id;
    document.getElementById('stu-nc').value=alumno.nc;
    document.getElementById('stu-name').value=alumno.givenName || alumno.name;
    document.getElementById('stu-paterno').value=alumno.paterno || '';
    document.getElementById('stu-materno').value=alumno.materno || '';
    document.getElementById('stu-career').value=alumno.career || '';
    document.getElementById('stu-gender').value=alumno.gender || '';
    document.getElementById('stu-turno').value=alumno.turnoId || '';
    document.getElementById('stu-periodo').value=alumno.periodoId || '';
    document.getElementById('modal-student-title').textContent='Modificar estudiante';
    openModal('modal-student');
}

// GUÍA: Operación de baja alumno SQL. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/estudiantes.
// Entradas: id.
async function bajaAlumnoSQL(id) {
    if (!requirePermission('datos.cargar') || !confirm('¿Dar de baja a este estudiante? Su historial permanecerá en SQL Server.')) return;
    try {
        await peticionSQL('/api/estudiantes/'+id,{method:'DELETE'});
        await cargarAlumnosSQL(); renderAll(); notify('✅ Baja registrada en SQL Server.');
    } catch(e) {notify('❌ '+e.message);}
}

// GUÍA: Auxiliar de datos actividad formulario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: act-name, act-category, act-discipline, act-teacher, act-group, act-schedule, act-location, act-map-point.
function datosActividadForm() {
    return {
        name:document.getElementById('act-name').value.trim(),
        category:document.getElementById('act-category').value,
        discipline:document.getElementById('act-discipline').value.trim(),
        teacher:document.getElementById('act-teacher').value.trim(),
        group:document.getElementById('act-group').value.trim(),
        schedule:document.getElementById('act-schedule').value.trim(),
        location:composeLocation(document.getElementById('act-location').value,document.getElementById('act-map-point')?.value||''),
        capacity:Number(document.getElementById('act-capacity').value),
        closeDate:document.getElementById('act-close-date').value,
        type:document.getElementById('act-type').value,
        periodoId:Number(document.getElementById('act-periodo').value)||null,
        turnoId:Number(document.getElementById('act-turno').value)||null
    };
}
/**
 * Fuente de opciones de disciplina: dbo.actividad_extraescolar.
 * Un alta nueva se realiza desde el catálogo administrado, no como texto arbitrario.
 */




// GUÍA: Control de acceso a la interfaz o flujo: abrir registro actividad. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Puede cambiar la dirección del navegador.
async function openRegistroActividad() {
    if(!requirePermission('actividades.gestionar'))return;
    window.location.assign('/jefe.html');
}


// GUÍA: Auxiliar de editar actividad SQL: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Puede cambiar la dirección del navegador.
// Entradas: id.
async function editarActividadSQL(id) {
    if(!requirePermission('actividades.gestionar'))return;
    window.location.assign('/jefe.html');
}


// GUÍA: Prepara la presentación de catalogos SQL. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderCatalogosSQL() {
    const pt=document.getElementById('dept-periodos-tbody');
    const tt=document.getElementById('dept-turnos-tbody');
    if(pt)pt.innerHTML=periodosSQL.map(p=>SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#fragmento-1", [`${escapeHTML(p.nombre)}`, `${String(p.inicio).slice(0,10)}`, `${String(p.fin).slice(0,10)}`, `${p.actual?'Sí':'No'}`, `${p.id}`, `${p.id}`])).join('') || SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#renderCatalogosSQL-1", []);
    if(tt)tt.innerHTML=turnosSQL.map(t=>SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#fragmento-2", [`${escapeHTML(t.nombre)}`, `${escapeHTML(t.inicio||'—')}`, `${escapeHTML(t.fin||'—')}`, `${t.id}`, `${t.id}`])).join('');
}

// GUÍA: Operación de guardar periodo SQL. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/catalogos/periodos.
// Entradas: event.
async function guardarPeriodoSQL(event) {
    event.preventDefault();
    const id=document.getElementById('per-id').value;
    const item={nombre:document.getElementById('per-name').value.trim(),
      inicio:document.getElementById('per-start').value,fin:document.getElementById('per-end').value,
      actual:document.getElementById('per-current').checked};
    if (item.fin < item.inicio) {notify('La fecha de fin no puede ser anterior al inicio.');return;}
    try {
        await peticionSQL('/api/catalogos/periodos'+(id?'/'+id:''),{method:id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)});
        event.target.reset();document.getElementById('per-id').value='';
        await cargarCatalogosSQL();notify('✅ Periodo guardado en SQL Server.');
    }catch(e){notify('❌ '+e.message);}
}

// GUÍA: Auxiliar de editar periodo SQL: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: per-id, per-name, per-start, per-end, per-current.
// Entradas: id.
function editarPeriodoSQL(id) {
    const p=periodosSQL.find(x=>x.id===id);if(!p)return;
    document.getElementById('per-id').value=id;
    document.getElementById('per-name').value=p.nombre;
    document.getElementById('per-start').value=String(p.inicio).slice(0,10);
    document.getElementById('per-end').value=String(p.fin).slice(0,10);
    document.getElementById('per-current').checked=Boolean(p.actual);
    navigate('page-dept-catalogos');
}

// GUÍA: Operación de eliminar periodo SQL. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/catalogos/periodos.
// Entradas: id.
async function eliminarPeriodoSQL(id){
    if(!confirm('¿Eliminar este periodo? Solo será posible si no está en uso.'))return;
    try{await peticionSQL('/api/catalogos/periodos/'+id,{method:'DELETE'});await cargarCatalogosSQL();notify('✅ Periodo eliminado.');}catch(e){notify('❌ '+e.message);}
}

// GUÍA: Operación de guardar turno SQL. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/catalogos/turnos.
// Entradas: event.
async function guardarTurnoSQL(event){
    event.preventDefault();const id=document.getElementById('tur-id').value;
    const item={nombre:document.getElementById('tur-name').value.trim(),inicio:document.getElementById('tur-start').value||null,fin:document.getElementById('tur-end').value||null};
    try{await peticionSQL('/api/catalogos/turnos'+(id?'/'+id:''),{method:id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)});
        event.target.reset();document.getElementById('tur-id').value='';await cargarCatalogosSQL();notify('✅ Turno guardado.');
    }catch(e){notify('❌ '+e.message);}
}

// GUÍA: Auxiliar de editar turno SQL: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: tur-id, tur-name, tur-start, tur-end.
// Entradas: id.
function editarTurnoSQL(id){
    const t=turnosSQL.find(x=>x.id===id);if(!t)return;
    document.getElementById('tur-id').value=id;
    document.getElementById('tur-name').value=t.nombre;
    document.getElementById('tur-start').value=t.inicio||'';
    document.getElementById('tur-end').value=t.fin||'';
    navigate('page-dept-catalogos');
}

// GUÍA: Operación de eliminar turno SQL. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/catalogos/turnos.
// Entradas: id.
async function eliminarTurnoSQL(id){
    if(!confirm('¿Desactivar este turno? Los registros anteriores se conservarán.'))return;
    try{await peticionSQL('/api/catalogos/turnos/'+id,{method:'DELETE'});await cargarCatalogosSQL();notify('✅ Turno desactivado.');}catch(e){notify('❌ '+e.message);}
}

/** Entra al sistema como invitado (sin cuenta, solo consulta). */

// GUÍA: Inicia la sesión de invitado y solicita oferta y eventos públicos. Si falla la petición, informa del error sin reconstruir datos ficticios.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/oferta-publica, /api/eventos-publicos.
async function loginAsGuest() {
    if(window.SGAEPaginas&&!window.SGAEPaginas.actual('acceso')){window.SGAEPaginas.ir('acceso','page-guest-events');return;}
    // No se muestran los eventos de demostración de datos.js como eventos reales.
    activitiesState=[];
    eventsState=[];
    startSession(null);
    const [oferta,eventos]=await Promise.allSettled([
        peticionSQL('/api/oferta-publica'),
        peticionSQL('/api/eventos-publicos')
    ]);
    if(oferta.status==='fulfilled')activitiesState=Array.isArray(oferta.value)?oferta.value:[];
    else notify('No se pudo cargar el catálogo: '+oferta.reason.message);
    if(eventos.status==='fulfilled'){
        eventsState=(Array.isArray(eventos.value)?eventos.value:[]).map(e=>({
            ...e,id:'EVT-DB-'+e.id,photos:[],albumUrl:''
        }));
    }else notify('No se pudieron cargar los eventos: '+eventos.reason.message);
    // El tablero no debe abrir una pestaña vacía cuando hay eventos en otra.
    delete eventsBoardSelection['public-events-board'];
    renderAll();
}

// Actualiza el catálogo público de eventos mientras la vista Invitado esté abierta.
// No usa eventos de demostración; respeta únicamente lo publicado en SQL Server.
setInterval(async()=>{
    if(currentRole!=='invitado'||document.hidden)return;
    try{
        const nuevos=await peticionSQL('/api/eventos-publicos');
        if(!Array.isArray(nuevos))return;
        eventsState=nuevos.map(e=>({...e,id:'EVT-DB-'+e.id,photos:[],albumUrl:''}));
        renderEventsBoard('public-events-board','invitado');
    }catch(_err){/* conservar lo ya mostrado si la conexión falla */}
},60000);