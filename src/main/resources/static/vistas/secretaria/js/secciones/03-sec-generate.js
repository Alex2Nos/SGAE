/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Secretaría: Secretaría generate. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/secretaria/js/secciones/03-sec-generate.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: secGenerate, secEmitHistorical, secRenderListas, cargar, secListaDisponible, secListaBotones, secLoadGroup, vigente, secListTitle.
 */

/* SGCC V20.30.6 | Hallazgos: E01, E02 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Constancias [constancias] | secGenerate
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría generate: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Busca elementos: [data-action^=.
// Entradas: ids.
async function secGenerate(ids) {
    const pending=ids.filter(id=>{const c=secCertificates.find(x=>Number(x.id)===Number(id));return c&&secPuedeGenerar(c);});
    if(!pending.length){secNotice('Ningún registro seleccionado cumple todavía los requisitos para generar constancia: se requieren dos periodos acreditados. Revisa Validaciones.',true);return;}
    if(!confirm(`¿Intentar generar ${pending.length} constancia(s)? Se comprobarán los requisitos académicos en el servidor.`))return;
    const btns=document.querySelectorAll('[data-action^="generate-"]');btns.forEach(b=>b.disabled=true);
    const version=secVersion; // L01: no regresar a una pantalla que el usuario ya abandonó.
    const resultados=[];
    for(const id of pending){try{const r=await secApi(`/secretaria/generar-constancia/${encodeURIComponent(id)}`,{method:'POST'});resultados.push({id,ok:true,msg:r.folio??'Generada'});}
        catch(e){resultados.push({id,ok:false,msg:e.message});}}
    if(version!==secVersion)return;
    secChange('constancias');
    secNotice(`Generadas: ${resultados.filter(x=>x.ok).length}. No generadas: ${resultados.filter(x=>!x.ok).length}. ${resultados.filter(x=>!x.ok).map(x=>`#${x.id}: ${x.msg}`).join(' | ')}`,
        resultados.some(x=>!x.ok));
}


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Constancias [constancias] | secEmitHistorical
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría emit historical: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await.
// Entradas: id.
async function secEmitHistorical(id){
    if(!confirm('¿Emitir el folio histórico autorizado? Se acreditará su inscripción histórica conforme al expediente cotejado por Jefatura.'))return;
    const version=secVersion; // L01: la operación continúa, pero no cambia la vista actual.
    try{
      const r=await secApi(`/constancias-historicas/${encodeURIComponent(id)}/emitir`,{method:'POST'});
      if(version===secVersion){secChange('constancias');secNotice(`${r.mensaje}. Folio: ${r.folio}`);}
    }catch(e){if(version===secVersion)secNotice(e.message,true);}
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: secRenderListas()
 * ARCHIVO REAL: src/main/resources/static/vistas/secretaria/js/secciones/03-sec-generate.js
 * MENÚ: secretaria -> «Listas por grupo» (clave listas). subvista de grupo en secLoadGroup, impresión en secPrintList.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Listas por grupo [listas] | secRenderListas
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de listas. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: version.
async function secRenderListas(version){
    const grupos=await secApi('/secretaria/grupos'); // L10: no guardar respuestas obsoletas.
    if(version!==secVersion)return;
    secGroups=grupos;
    const options=secGroups.map(g=>`<option value="${secEscape(g.id_grupo)}">${secEscape(g.nombre_actividad)} · ${secEscape(g.nombre_grupo)} · ${secEscape(g.periodo)}</option>`).join('');
    secBody(secPage('Listas de estudiantes','Consulta, imprime y exporta la lista real de inscripciones por grupo.')+
        SGCCVistaHTML.render("vistas/secretaria/secciones/03-sec-generate#secRenderListas-1", [`${options}`]),version);
    document.getElementById('sec-print-sections')?.addEventListener('click',()=>{
        if(!window.SGCCImprimirListas){secNotice('No se cargó el módulo de impresión. Recarga la página.',true);return;}
        window.SGCCImprimirListas.abrir({origen:'Secretaría',
            grupos:secGroups.map(g=>({id:g.id_grupo,seccion:g.categoria||'Sin categoría',actividad:g.nombre_actividad,grupo:g.nombre_grupo,periodo:g.periodo,docente:g.docente})),
            cargar:id=>secApi(`/secretaria/listas/${encodeURIComponent(id)}`)});
    });
    if(secGroups.length){document.getElementById('sec-group-select').value=String(secGroups[0].id_grupo);await secLoadGroup();}
    else document.getElementById('sec-list-results').innerHTML='<p class="sec-empty">No hay grupos registrados.</p>';
}
let secGroupStudents=[];
// V20.30.2: vincular lista, título y exportación a una sola consulta vigente.
let secGroupToken=0, secGroupReady=null;
// GUÍA: Auxiliar de Secretaría lista disponible: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: sec-group-select.
function secListaDisponible(){return secGroupReady!==null && secGroupReady.version===secVersion && secGroupReady.valor===document.getElementById('sec-group-select')?.value;}
// GUÍA: Auxiliar de Secretaría lista botones: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: [data-action=.
// Entradas: activo.
function secListaBotones(activo){document.querySelectorAll('[data-action="export-list"],[data-action="print-list"]').forEach(b=>b.disabled=!activo);}


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Listas por grupo [listas] | secLoadGroup
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría cargar grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function secLoadGroup(){
    const sel=document.getElementById('sec-group-select');const box=document.getElementById('sec-list-results');
    if(!box)return;
    const value=sel?.value, token=++secGroupToken, version=secVersion;
    // GUÍA: Auxiliar de vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: sec-list-results.
    const vigente=()=>token===secGroupToken&&version===secVersion&&document.getElementById('sec-list-results')===box&&sel?.value===value;
    secGroupReady=null;secListaBotones(false);
    if(!value){secGroupStudents=[];box.innerHTML='<p class="sec-empty">Selecciona un grupo.</p>';return;}
    secGroupStudents=[];
    box.innerHTML='<div class="loading">Consultando lista…</div>';
    try{const data=await secApi(`/secretaria/listas/${encodeURIComponent(value)}`);if(!vigente())return;
        secGroupStudents=data;
        const grupo=secGroups.find(g=>String(g.id_grupo)===String(value));
        const ajustes=(grupo?.ajustes||[]).map(a=>`<p>${secEscape(a.fecha)} · ${secEscape(a.tipo==='SUSPENDIDA'?'Suspendida':a.inicio+'–'+a.fin)} · ${secEscape(a.nombre_lugar||'')} · ${secEscape(a.motivo||'')}</p>`).join('');
        box.innerHTML=(ajustes?`<details style="margin:12px 0;padding:12px;background:#fff5e4"><summary>Programación modificada del grupo</summary>${ajustes}</details>`:'')+secTable(['#','Matrícula','Estudiante','Carrera','Semestre','Turno','Estatus'],data.map((s,i)=>SGCCVistaHTML.render("vistas/secretaria/secciones/03-sec-generate#fragmento-1", [`${i+1}`, `${secEscape(s.matricula)}`, `${secEscape(s.nombre)}`, `${secEscape(s.carrera)}`, `${secEscape(s.semestre??'—')}`, `${secTurno(s.turno)}`, `${secStatus(s.estado)}`])).join(''))+secLeyendas({turnos:data.map(s=>s.turno)});
        secGroupReady={valor:value,version};secListaBotones(true);
    }catch(e){if(!vigente())return;secGroupStudents=[];box.innerHTML=secRowError(e);}
}
/* SGCC V20.22 | LOCALIZADOR DE FUNCIÓN secListTitle()
 * EDITAR AQUÍ: vistas/secretaria/js/secciones/03-sec-generate.js :: secListTitle.
 * DETALLES del cuerpo: IDs/selectores consultados: sec-group-select.
 * SI LA CAMBIAS: mantener nombres de IDs, firmas y controles; comprobar vista consumidora.
 */
// GUÍA: Auxiliar de Secretaría lista title: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: sec-group-select.
function secListTitle(){const g=secGroups.find(x=>String(x.id_grupo)===document.getElementById('sec-group-select')?.value);return g?`${g.nombre_actividad} · ${g.nombre_grupo} · ${g.periodo}`:'Grupo';}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Listas por grupo [listas] | secPrintList
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría imprimir lista: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
function secPrintList(){
    if(!secListaDisponible()){secNotice('Espera a que se cargue la lista del grupo.',true);return;}
    const rows=secGroupStudents.map((s,i)=>SGCCVistaHTML.render("vistas/secretaria/secciones/03-sec-generate#fragmento-2", [`${i+1}`, `${secEscape(s.matricula)}`, `${secEscape(s.nombre)}`, `${secEscape(s.carrera)}`, `${secEscape(s.estado)}`])).join('');
    secDialog('Lista de asistencia',SGCCVistaHTML.render("vistas/secretaria/secciones/03-sec-generate#secPrintList-1", [`${secEscape(secListTitle())}`, `${rows}`]));
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: secRenderValidaciones()
 * ARCHIVO REAL: src/main/resources/static/vistas/secretaria/js/secciones/03-sec-generate.js
 * MENÚ: secretaria -> «Validación de información» (clave validaciones). botones secValidate/secValidateData y ventana de detalles.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// J15: consultar solamente las filas visibles; ignorar respuestas de páginas anteriores.
let secPeticionValidacion=0;
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Validación de información [validaciones] | secRenderValidaciones
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de validaciones. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: version, pagina=0.
async function secRenderValidaciones(version,pagina=0){
    const peticion=++secPeticionValidacion;
    const r=await secApi('/secretaria/validaciones?pagina='+encodeURIComponent(pagina));
    if(version!==secVersion||peticion!==secPeticionValidacion)return;
    const data=r.filas;
    const rows=data.map(v=>{
        const pct=v.pct_asistencia==null?null:Number(v.pct_asistencia);
        const grade=v.calificacion==null?null:Number(v.calificacion);
        const acreditable=v.acreditable===true;
        const datosValidados=String(v.estado_admision||'').toLowerCase()==='validada';
        const pendientes=[Number(v.revision_calificacion)===1?'Calificaciones duplicadas: requiere revisión':grade===null?'Falta calificación':grade<70?'Calificación insuficiente (< 70)':null,
            Number(v.revision_asistencia)===1?'Asistencias contradictorias: requiere revisión':pct===null?'Falta asistencia':pct<80?'Asistencia insuficiente (< 80 %)':null].filter(Boolean);
        const datos=datosValidados?'<span class="sec-ok">Datos validados</span>':'<span class="sec-muted">Pendiente de revisión</span>';
        // La revisión administrativa no equivale a otorgar créditos académicos.
        const accion=acreditable
            ? SGCCIconos.boton('validar','Validar y acreditar',`data-action="validate" data-id="${secEscape(v.id)}"`,'primario')
            : datosValidados
                ? SGCCIconos.boton('pendientes','Ver pendientes',`data-action="validation-info" data-id="${secEscape(v.id)}"`)
                : SGCCIconos.boton('calificar','Validar datos',`data-action="validate-data" data-id="${secEscape(v.id)}"`,'primario');
        return SGCCVistaHTML.render("vistas/secretaria/secciones/03-sec-generate#fragmento-3", [`${secEscape(v.alumno)}`, `${secEscape(v.matricula)}`, `${secEscape(v.actividad)}`, `${secEscape(v.grupo)}`, `${grade===null?'—':secEscape(grade)}`, `${pct===null?'—':secEscape(pct)+'%'}`, `${datos}`, `${acreditable?'<span class="sec-ok">Apto para acreditar</span>':`<span class="sec-error">${secEscape((Array.isArray(v.motivos)?v.motivos:pendientes).join('; ')||'Requiere verificar los requisitos en el servidor')}</span>`}`, `${accion}`]);
    }).join('');
    secBody(secPage('Validación de información','Primero verifica los datos de inscripción; la acreditación requiere calificación mínima de 70 y asistencia mínima de 80 %.')+
       SGCCVistaHTML.render("vistas/secretaria/secciones/03-sec-generate#secRenderValidaciones-1", [])+
       secTable(['Estudiante','Matrícula','Actividad','Grupo','Calificación','Asistencia','Revisión / requisitos','Acción'],rows,'Sin inscripciones pendientes de validación.')+
       SGCCVistaHTML.render("vistas/secretaria/secciones/03-sec-generate#secRenderValidaciones-2", [`${pagina===0?'disabled':''}`, `${Math.max(0,pagina-1)}`, `${pagina+1}`, `${r.siguiente?'':'disabled'}`, `${pagina+1}`])+
       SGCCIconos.leyenda([['calificar','Validar datos'],['validar','Validar y acreditar'],['pendientes','Ver pendientes']]),version);
    secValidationRows = Array.isArray(data)?data:[];
}
let secValidationRows = [];

let secValidacionOcupada=false;
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Validación de información [validaciones] | secValidate
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría validar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await.
// Entradas: id.
async function secValidate(id){
    if(secValidacionOcupada)return;
    if(!confirm('¿Validar y ACREDITAR esta inscripción? Se revisarán calificación y asistencia registradas.'))return;
    const version=secVersion;secValidacionOcupada=true;
    try{
        const r=await secApi(`/secretaria/validar/${encodeURIComponent(id)}`,{method:'POST'});
        if(version===secVersion){secChange('validaciones');secNotice(r.mensaje||'Inscripción acreditada.');}
    }catch(e){if(version===secVersion)secNotice(e.message,true);}finally{secValidacionOcupada=false;}
}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Validación de información [validaciones] | secValidateData
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría validar datos: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await.
// Entradas: id.
async function secValidateData(id){
    if(secValidacionOcupada)return;
    if(!confirm('¿Confirmar los datos de esta inscripción? NO se acreditará la actividad ni se emitirán créditos.'))return;
    const version=secVersion;secValidacionOcupada=true;
    try{
        const r=await secApi(`/secretaria/validar-datos/${encodeURIComponent(id)}`,{method:'POST'});
        if(version===secVersion){secChange('validaciones');secNotice(r.mensaje||'Datos validados.');}
    }catch(e){if(version===secVersion)secNotice(e.message,true);}finally{secValidacionOcupada=false;}
}
/* SGCC V20.22 | LOCALIZADOR DE FUNCIÓN secValidationInfo()
 * EDITAR AQUÍ: vistas/secretaria/js/secciones/03-sec-generate.js :: secValidationInfo.
 * DETALLES del cuerpo: función utilitaria/handler; para cambiar su contrato buscar sus llamadas en el mismo módulo.
 * SI LA CAMBIAS: mantener nombres de IDs, firmas y controles; comprobar vista consumidora.
 */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CONSTANCIAS Y REVISIÓN > Validación de información [validaciones] | secValidationInfo
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría validation info: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: id.
function secValidationInfo(id){
    const v=secValidationRows.find(x=>String(x.id)===String(id));
    if(!v){secNotice('No se encontró el registro. Actualiza la pestaña.',true);return;}
    // K03: el servidor es la fuente de elegibilidad; no aprobar por nota y asistencia solas.
    if(v.acreditable!==true){
        const motivos=Array.isArray(v.motivos)?v.motivos.filter(Boolean):[];
        secNotice('Datos revisados, pero aún NO acreditados: '+(motivos.join(' ')||'Requisitos pendientes de verificar en el servidor.'),true);return;
    }
    const fallas=[];
    if(Number(v.revision_calificacion)===1)fallas.push('Existen calificaciones duplicadas; requiere revisión.');
    else if(v.calificacion==null)fallas.push('El docente debe registrar la calificación.');
    else if(Number(v.calificacion)<70)fallas.push('La calificación es menor a 70.');
    if(Number(v.revision_asistencia)===1)fallas.push('Existen asistencias contradictorias; requiere revisión.');
    else if(v.pct_asistencia==null)fallas.push('El docente debe registrar las asistencias.');
    else if(Number(v.pct_asistencia)<80)fallas.push('La asistencia es menor al 80 %.');
    secNotice(fallas.length?'Datos revisados, pero aún NO acreditados: '+fallas.join(' '):'La inscripción cumple los requisitos; puedes usar Validar y acreditar.',!!fallas.length);
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: secRenderPadron()
 * ARCHIVO REAL: src/main/resources/static/vistas/secretaria/js/secciones/03-sec-generate.js
 * MENÚ: secretaria -> «Padrón completo» (clave padron). filas y filtros en 04-sec-fila-estudiante.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > ESTUDIANTES > Padrón completo [padron] | secRenderPadron
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de padron. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: version.
async function secRenderPadron(version){
    const estudiantes=await secApi('/estudiantes'); // M01: mismo control para el padrón.
    if(version!==secVersion)return;
    secStudents=estudiantes;
    const rows=secStudents.map(secFilaEstudiante).join('');
    secBody(secPage('Padrón de estudiantes','Consulta la información registrada y corrige sus datos.')+
      SGCCVistaHTML.render("vistas/secretaria/secciones/03-sec-generate#secRenderPadron-1", [`${secTable(['Matrícula','Estudiante','Carrera','Género','Turno','Periodo','Estatus','Acción'],rows)}`]),version);
    secPintarLeyendaPadron(secStudents);
    const nav=window.SGCCPaginas,p=nav?.sub('secretaria');if(p?.action==='estudiante'){if(p.id==='registrar'||nav.id())await secStudentDialog(p.id==='registrar'?null:nav.id());else secNotice('Selecciona un estudiante válido.',true);}
}