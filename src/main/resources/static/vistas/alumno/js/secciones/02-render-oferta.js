// [BÁSICO] Código de alumno que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/alumno/js/secciones/02-render-oferta.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Función/método renderOferta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderOferta() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const f=globalThis.SGAEPaginas?.filtro('alumno','oferta');if(f?.cat)filtroCategoria=f.cat;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const body = document.getElementById('page-body');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const yaInscrito = tieneInscripcionActiva();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const actsFiltradas = actividades.filter(a =>
        ['activo','cerrado','otro periodo','sin grupo'].includes(String(a.status || '').toLowerCase())
        && (filtroCategoria==='Todas'||String(a.category||'Sin categoría')===filtroCategoria)
        && [a.name,a.teacher,a.discipline,a.location,a.group].join(' ').toLowerCase().includes(filtroBusqueda.toLowerCase()));

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const alertaBanner = yaInscrito
        ? SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-1", [])
        : (!datosInscripcionListos?SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-2", []):ventanaInscripcion?.abierta!==true?SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-3", []):'');

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cards = actsFiltradas.map(a => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const disponibles = Number(a.capacity || 0) - Number(a.taken || 0);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const estaInscrito = yaInscritoEnGrupo(a.idSql);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const cerrado = (a.status || '').toLowerCase() === 'cerrado';
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const tipoValido = ['Selectivo','Extraescolar'].includes(a.type);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const otroPeriodo = !periodo || periodo.id == null || Number(a.periodoId) !== Number(periodo.id);

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let capBadge = `<span class="capacity-badge${disponibles <= 3 ? ' low' : ''}">${disponibles} lugar${disponibles !== 1 ? 'es' : ''}</span>`;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (disponibles <= 0) capBadge = `<span class="capacity-badge full">Sin cupo</span>`;

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let btn = '';
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if (estaInscrito) {
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const registro=inscripciones.find(i=>esDelPeriodoActual(i)&&Number(i.idGrupo)===Number(a.idSql)&&!['cancelada','rechazada','baja'].includes(String(i.estado||'').toLowerCase()));
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const estado=String(registro?.estado||'');
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const etiqueta=estado.toLowerCase()==='pendiente'?'Pendiente de aceptación':estado||'Estado por confirmar';
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            btn = `<span class="status-chip${['inscrito','activo','acreditado'].includes(estado.toLowerCase())?' activa':''}">${escHtml(etiqueta)}</span>`;
        } else if (String(a.status||'').toLowerCase() === 'sin grupo') {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            btn = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-1", []);
        } else if (!tipoValido) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            btn = `<span class="tag">Tipo de actividad en revisión</span>`;
        } else if (otroPeriodo) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            btn = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-2", []);
        } else if (cerrado) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            btn = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-3", []);
        } else if (disponibles <= 0) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            btn = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-4", []);
        } else if (!datosInscripcionListos) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            btn = `<span class="tag">Elegibilidad por comprobar</span>`;
        } else if (ventanaInscripcion?.abierta!==true) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            btn = `<span class="tag">Inscripción cerrada</span>`;
        } else if (expediente?.avanceCreditos?.requiereRevision) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            btn = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-5", []);
        } else if (expediente?.avanceCreditos?.limite) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            btn = `<span class="tag">Límite de créditos alcanzado</span>`;
        } else if (yaInscrito) {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            btn = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-6", []);
        } else {
            // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
            btn = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-7", [`${Number(a.idSql)}`, `${jsArg(a.name)}`]);
        }

        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const tipoBadge = a.type === 'Selectivo'
            ? SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-8", [])
            : tipoValido ? SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-9", []) : `<span class="tag">Tipo desconocido</span>`;

        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-10", [`${escHtml(a.name)}`, `${a.group ? ` <span class="tag" style="font-weight:400">${escHtml(a.group)}</span>` : ''}`, `${tipoBadge}`, `${a.period ? `<span>🗓️ ${escHtml(a.period)}</span>` : ''}`, `${a.discipline ? `<span>🎯 ${escHtml(a.discipline)}</span>` : ''}`, `${a.teacher ? `<span>👤 ${escHtml(a.teacher)}</span>` : ''}`, `${a.schedule ? `<span>🕐 ${escHtml(a.schedule)}</span>` : ''}`, `${a.turno ? `<span>🌅 ${escHtml(a.turno)}</span>` : ''}`, `${a.location ? `<span>📍 ${escHtml(a.location)}</span>` : ''}`, `${capBadge}`, `${btn}`]);
    }).join('');

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const perfil=expediente?.perfil||{};
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const nombre=perfil.nombre||me?.username||'Estudiante';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const avance=expediente?.avanceCreditos;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const liberados=(avance?.revisionRequerida||avance?.requiereRevision)?'En revisión':Number.isInteger(avance?.creditosValidados)?`${avance.creditosValidados} registrados`:'No disponible';
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cats=[...new Set(actividades.map(a=>String(a.category||'Sin categoría')))];
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const cabecera=SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-4", [`${escHtml(nombre)}`, `${escHtml(perfil.matricula||me?.nc||me?.username||'')}`, `${escHtml(perfil.carrera||'Sin carrera')}`, `${escHtml(perfil.semestre??'Sin dato')}`, `${escHtml(perfil.turno||'Sin dato')}`, `${escHtml(perfil.periodoIngreso||'Sin dato')}`, `${escHtml(liberados)}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const controles=SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-5", [`${escHtml(filtroBusqueda)}`, `${cats.map(c=>`<option value="${escHtml(c)}" ${filtroCategoria===c?'selected':''}>${escHtml(c)}</option>`).join('')}`]);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    body.innerHTML = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-6", [`${cabecera}`, `${actsFiltradas.length}`, `${controles}`, `${alertaBanner}`, `${cards||SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderOferta-7", [])}`]);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    document.getElementById('buscar-oferta').oninput=e=>{filtroBusqueda=e.target.value;const pos=e.target.selectionStart;renderOferta();const input=document.getElementById('buscar-oferta');input.focus();input.setSelectionRange(pos,pos);};
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bl…
    document.getElementById('categoria-oferta').onchange=e=>{if(globalThis.SGAEPaginas?.filtrar('alumno','oferta',e.target.value))return;filtroCategoria=e.target.value;renderOferta();};
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let inscripcionEnCurso=false;
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.inscribirse = async function(idGrupo, nombre) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(inscripcionEnCurso)return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const candidato=actividades.find(a=>Number(a.idSql)===Number(idGrupo));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!candidato||!['Selectivo','Extraescolar'].includes(candidato.type)||expediente?.avanceCreditos?.limite)return showNotice('error','La actividad o el expediente requiere revisión.');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!datosInscripcionListos||ventanaInscripcion?.abierta!==true)return showNotice('error','No está disponible la inscripción ordinaria. Actualiza la página.');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    showNotice('', '');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!confirm('¿Confirmas tu inscripción en '+nombre+'? Verifica que no interfiera con tu carga académica. Solo se admite una actividad por semestre.'))return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    inscripcionEnCurso=true;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r = await api(consultaMatriculaLocal?'/acceso-matricula/inscripciones':'/mis-inscripciones', {method: 'POST', body: JSON.stringify({id_grupo: idGrupo})});
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await cargarDatos();
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        showNotice('ok', r && r.estado === 'Pendiente'
            ? `Solicitud enviada: ${nombre}. Queda pendiente hasta que el Departamento la acepte.`
            : `Inscripción realizada: ${nombre}`);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderSection(vistaActual);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(consultaMatriculaLocal && r?.id){
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const texto=['SGAE · Departamento de Actividades Extraescolares','Comprobante de '+(r.estado==='Pendiente'?'solicitud (pendiente de aceptación)':'inscripción'), 'Folio: '+r.id,'Matrícula: '+(expediente?.perfil?.matricula||''),'Nombre: '+(expediente?.perfil?.nombre||''),'Actividad: '+nombre,'Grupo: '+(candidato.group||''),'Horario: '+(candidato.schedule||''),'Periodo: '+(periodo?.nombre||''),'Estado: '+r.estado].join('\n');
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const url=URL.createObjectURL(new Blob([texto],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='SGAE-comprobante-'+r.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
        }
    } catch (e) {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        showNotice('error', e.message);
    } finally {inscripcionEnCurso=false;}
};




// [BÁSICO] Función/método renderInscripciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderInscripciones() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const body = document.getElementById('page-body');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (inscripciones.length === 0) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        body.innerHTML = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderInscripciones-1", []);
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return;
    }

    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const filas = inscripciones.map(i => {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const estado = i.estado || 'Pendiente';
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const e = estado.toLowerCase();
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const estadoClass = ['inscrito', 'acreditado', 'activo'].includes(e) ? 'activa'
            : (['cancelada', 'rechazada', 'baja', 'no acreditado'].includes(e) ? 'cancelada' : 'pendiente');
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const esBajaDisponible = !consultaMatriculaLocal && ['inscrito', 'activo', 'pendiente'].includes(e);
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const btnBaja = esBajaDisponible
            ? (window.SGAEIconos ? SGAEIconos.boton('baja','Consultar procedimiento de baja',`onclick="abrirBaja(${Number(i.id)},${jsArg(i.actividad)})"`)
               : SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-11", [`${Number(i.id)}`, `${jsArg(i.actividad)}`]))
            : '';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
        return SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-12", [`${escHtml(i.actividad || '')}`, `${i.tipoGrupo?`<div><small>${escHtml(i.tipoGrupo)}</small></div>`:''}`, `${!consultaMatriculaLocal?`<div><small>Docente: ${escHtml(i.docente||'Por definir')}</small></div>`:''}`, `${escHtml(i.grupo || '')}`, `${escHtml(i.horario || '')}`, `${i.lugar?`<div><small>Lugar: ${escHtml(i.lugar)}</small></div>`:''}`, `${i.ambitoLugar==='Interno' && i.lugar && resolvePlaceForMap(i.lugar).map==='unidad' && window.SGAEMapa ? SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-13", [`${jsArg(i.lugar)}`]) : ''}`, `${(i.ajustes||[]).map(a=>SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#fragmento-14", [`${escHtml(a.fecha)}`, `${escHtml(a.tipo==='SUSPENDIDA'?'Suspendida':a.inicio+'–'+a.fin)}`, `${escHtml(a.nombre_lugar||'')}`, `${escHtml(a.motivo||'')}`])).join('')}`, `${escHtml(i.periodo || '')}`, `${window.SGAEIconos ? SGAEIconos.estatus(estado) : `<span class="status-chip ${estadoClass}">${escHtml(estado)}</span>`}`, `${escHtml(fechaISOVisible(i.fechaInscripcion))}`, `${btnBaja}`]);
    }).join('');

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    body.innerHTML = SGAEVistaHTML.render("vistas/alumno/secciones/02-render-oferta#renderInscripciones-2", [`${inscripciones.length}`, `${inscripciones.length !== 1 ? 's' : ''}`, `${filas}`, `${window.SGAEIconos ? SGAEIconos.leyendaEstatus() + (inscripciones.some(i => ['inscrito','activo','pendiente'].includes(String(i.estado||'').toLowerCase())) ? SGAEIconos.leyenda(['baja']) : '') : ''}`]);
}

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.abrirBaja = function(id, nombre) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('baja-info').textContent = `Actividad: "${nombre}"`;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('baja-overlay').classList.remove('hidden');
};

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
SGAEVistaHTML.alListo(() => {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    init();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    setInterval(async()=>{
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(document.hidden)return;
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const [avisos,ev,ins]=await Promise.allSettled([api(consultaMatriculaLocal?'/acceso-matricula/avisos':'/alumnos/notificaciones'),api('/eventos-publicos'),api(consultaMatriculaLocal?'/acceso-matricula/inscripciones':'/mis-inscripciones')]);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ins.status==='fulfilled'&&Array.isArray(ins.value)){inscripciones=ins.value;if(vistaActual==='inscripciones')renderInscripciones();}
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(avisos.status==='fulfilled'&&Array.isArray(avisos.value)){
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            avisosAlumno=avisos.value;
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const n=avisosAlumno.filter(a=>!(a.leida===1||a.leida===true)).length;
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const contador=document.getElementById('avisos-count');
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(contador)contador.textContent=n?'('+n+')':'';
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(vistaActual==='avisos')renderAvisos();
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(ev.status==='fulfilled'&&Array.isArray(ev.value)){
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            eventosPublicos=ev.value;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(vistaActual==='eventos')renderEventos();
        }
    },60000);
});



// [BÁSICO] Función/método jsArg: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado jsArg; se reutiliza en las instrucciones siguientes.
function jsArg(s) { return escHtml(JSON.stringify(String(s ?? ''))); }