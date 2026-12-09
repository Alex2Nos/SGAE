/*
 * GUÍA SGCC UI13.39 | Renderizador genérico de catálogos de Jefatura: etiquetas, columnas, referencias, filtros, listado y paginación de estudiantes e inscritos por grupo.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/catalogos-comunes/05-render-resource.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: isIdColumn, etiqueta, columns, enriquecer, unir, nombresTurno, leyendasTabla, renderResource, iniciarPaginacionEstudiantes.
 * Segmentos API: /api/jefe/meta, /api/jefe/datos/{key}, /api/jefe/generos, /api/jefe/datos/alumnos/pagina, /api/jefe/lugares/por-ambito.
 */




'use strict';


/* SGCC V20.19 | DONDE EDITAR LAS COLUMNAS QUE VES EN DEVTOOLS:
 *   1) JefeDepartamentoCatalogo.java -> spec("reportes",...) define 'Reportes archivados',
 *      «Folio», «Periodo», «Tipo de reporte», «Estado» (se transforma en «Estatus»)
 *      y «Generado». Cambiar solo los títulos aquí no altera los datos ni el SQL.
 *   2) ETIQUETAS / etiqueta() cambia alias visuales; HIDDEN_COLUMNS oculta columnas,
 *      VIRTUALES agrega columnas calculadas; columns() produce su orden efectivo.
 *   3) 07-cerrar-constancias.js -> tableHTML() genera el <table>/<th>/<td> final.
 *   4) JefeDepartamentoController.java -> GET /api/jefe/meta y /api/jefe/datos/{key}
 *   5) panel.css (.data-table) y jefatura/css/vistas.css determinan el estilo.
 * Puedes inspeccionar cada <th> y leer data-sgcc-campo sin abrir documentos externos.
 */
/* Columnas que no se muestran en la TABLA de cada apartado (siguen en el formulario). */
const HIDDEN_COLUMNS = {
 // SGCC V20.26: no mostrar dirección externa ni campos de viaje en Lugares internos.
 lugares:['descripcion','institucion','direccion_externa','enlace_mapa','id_plantel_destino','capacidad','ambito_espacio','entidad_federativa','municipio','localidad'],
 // SGCC V20.26: municipios y localidades sí se muestran en los destinos externos.
 planteles:[],
 // V20.28.5: nombre en una sola columna. El teléfono visible usa telefono_internacional.
 // Mantener oculto telefonoEstudiante por compatibilidad con metadatos antiguos; ya no es editable.
 alumnos:['pronombres_trato','telefonoEstudiante','fecha_registro','correoEstudiante','nombreLegalEstudiante','primerApellidoLegalEstudiante','segundoApellidoLegalEstudiante'],
 docentes:['telefonoEmpleado','nombres','primerApellido','segundoApellido'],
 inventario:['existencia_inicial','detalle_variante','descripcion'],
 reportes:['contenido_json']
};
// GUÍA: Comprobación de comprobar si identificador column. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: name.
const  
isIdColumn = name => /^id$/i.test(name) || /^id_/i.test(name) || /_id$/i.test(name);
/* V20.7 · Menos lectura: «Estatus» con color, siglas con su nombre al pasar el mouse y leyenda abajo. */
const CAMPOS_ESTATUS=new Set(['estado','estatus','situacion_registro','estado_inscripcion','estado_grupo','EstadoEmpleado','estado_constancia',
 'estado_publicacion','estado_evento','estado_admision','resultado','estado_reporte','inscripcion','admision','estado_solicitud']);
const ETIQUETAS={matricula:'Matrícula',alumno:'Estudiante',actividad:'Actividad',grupo:'Grupo',periodo:'Periodo',estado:'Estatus',turno:'Turno',
 seccion:'Sección',cupo:'Cupo',inscritos:'Inscritos',calificacion:'Calificación',faltas:'Faltas',faltas_manual:'Faltas',carrera:'Carrera',
 nombre:'Nombre',semestre:'Semestre',genero:'Género',asistencia:'Asistencia',pct_asistencia:'Asistencia (%)'};
const VIRTUALES={
 alumnos:[{after:'numero_control',col:{name:'nombre_completo',label:'Estudiante'}}],
 docentes:[{after:'titulo',col:{name:'nombre_completo',label:'Nombre'}}],
 lugares:[{after:'nombre_lugar',col:{name:'punto_mapa',label:'Punto',type:'mapa'}}]
};

/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: NOMBRE visible de columna: etiqueta(name,label) prioriza etiquetas del catálogo Java y ETIQUETAS locales; el identificador name no se cambia para renombrar. */
// UI3: inscripción, admisión y revisión de calificación no significan lo mismo.
// GUÍA: Auxiliar de etiqueta: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: name, label.
function etiqueta(name,label){if(['inscripcion','estado_inscripcion'].includes(name))return 'Inscripción';if(['admision','estado_admision'].includes(name))return 'Admisión';if(name==='revision_calificacion')return 'Revisión de calificación';return CAMPOS_ESTATUS.has(name)?(label&&!['Estado','Situación'].includes(label)?label:'Estatus'):(label||ETIQUETAS[name]||name.replace(/_/g,' '));}

/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: COLUMNAS de las tablas genéricas: HIDDEN_COLUMNS oculta campos, VIRTUALES añade campos, y JefeDepartamentoCatalogo.java define las ETIQUETAS originales. */
// GUÍA: Auxiliar de columns: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: rows, metaFields, key=null.
function columns(rows,metaFields,key=null){
 const hidden=HIDDEN_COLUMNS[key]||[];
 let cols;
 if(metaFields?.length){cols=metaFields.filter(x=>x.name!=='contrasenaNueva'&&!hidden.includes(x.name)&&(x.type==='ref'||x.type==='carrera'||x.type==='genero'||!isIdColumn(x.name)))
   .map(x=>({...x,label:etiqueta(x.name,x.label)}));}
 else{if(!rows.length)return [];cols=Object.keys(rows[0]).filter(k=>!isIdColumn(k)&&!hidden.includes(k)).map(k=>({name:k,label:etiqueta(k,ETIQUETAS[k]),ref:null}));}
 if(cols.some(c=>['admision','estado_admision'].includes(c.name)))cols=cols.map(c=>c.name==='estado'?{...c,label:'Inscripción'}:c);
 for(const v of VIRTUALES[key]||[]){const i=cols.findIndex(c=>c.name===v.after);cols.splice(i<0?0:i+1,0,v.col);}
 return cols;
}
/** Campos calculados para las columnas virtuales (nombre completo, punto del mapa). */

// GUÍA: Auxiliar de enriquecer: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: key, rows.
function enriquecer(key,rows){
 // GUÍA: Auxiliar de unir: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: ...p.
 const   
unir=(...p)=>p.filter(x=>x!==null&&x!==undefined&&String(x).trim()!=='').join(' ');
 rows.forEach(r=>{
  if(key==='alumnos')r.nombre_completo=unir(r.nombreLegalEstudiante,r.primerApellidoLegalEstudiante,r.segundoApellidoLegalEstudiante);
  if(key==='docentes')r.nombre_completo=unir(r.nombres,r.primerApellido,r.segundoApellido);
  if(key==='lugares')r.punto_mapa=r; 
 });
 return rows;
}
const TITULO_COMPLETO=Object.fromEntries((window.SGCCIconos?.TITULOS||[]).map(([a,b])=>[a,b]));

// GUÍA: Auxiliar de nombres turno: revisar la transformación de entradas y el resultado utilizado por el módulo.
function nombresTurno(){return (state.refCache.turnos||[]).map(x=>x.nombre_turno).concat(state.rows.map(r=>r.turno)).filter(Boolean);}
/** Leyendas de siglas y estatus que aparecen en la tabla (por si alguien olvida qué significan). */

// GUÍA: Auxiliar de leyendas tabla: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: rows, cols.
function leyendasTabla(rows,cols){
 const I=window.SGCCIconos;if(!I||!rows.length)return '';
 let out='';
 const turno=cols.find(c=>(c.type==='ref'&&c.ref==='turnos')||c.name==='turno');
 if(turno){const pares=rows.map(r=>{const n=turno.type==='ref'?refLabel('turnos',r[turno.name]):r[turno.name];return n?[I.siglaTurno(n,nombresTurno()),n]:null;}).filter(Boolean);out+=I.leyendaSiglas('Turno',pares);}
 const car=cols.find(c=>c.type==='carrera');
 if(car)out+=I.leyendaSiglas('Carrera',rows.map(r=>[r[car.name],state.careerLabels?.[String(r[car.name])]]));
 const gen=cols.find(c=>c.type==='genero');
 if(gen)out+=I.leyendaSiglas('Género',rows.map(r=>[I.siglaGenero(r[gen.name]),state.genreLabels?.[String(r[gen.name])]||{M:'Masculino',F:'Femenino',NB:'No binario',OTRO:'Otra identidad de género'}[I.siglaGenero(r[gen.name])]]));
 if(cols.some(c=>c.name==='titulo'))out+=I.leyendaSiglas('Título',rows.map(r=>[r.titulo,TITULO_COMPLETO[r.titulo]]));
 if(cols.some(c=>CAMPOS_ESTATUS.has(c.name)))out+=I.leyendaEstatus();
 return out;
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderResource()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/catalogos-comunes/05-render-resource.js
 * MENÚ: jefatura -> «Archivo de reportes» (clave reportes). título y campos en JefeDepartamentoCatalogo.java: spec("reportes"); tabla en tableHTML() de 07-cerrar-constancias.js.
 * MENÚ: jefatura -> «Periodos escolares» (clave periodos). título/campos en JefeDepartamentoCatalogo.java: spec("periodos").
 * MENÚ: jefatura -> «Turnos» (clave turnos). título/campos en JefeDepartamentoCatalogo.java: spec("turnos").
 * MENÚ: jefatura -> «Categorías» (clave categorias). título/campos en JefeDepartamentoCatalogo.java: spec("categorias").
 * MENÚ: jefatura -> «Lugares internos» (clave lugares). campos en JefeDepartamentoCatalogo.java: spec("lugares").
 * MENÚ: jefatura -> «Lugares externos» (clave planteles). campos en JefeDepartamentoCatalogo.java: spec("planteles").
 * MENÚ: jefatura -> «Eventos» (clave eventos). campos en JefeDepartamentoCatalogo.java: spec("eventos").
 * MENÚ: jefatura -> «Estudiantes» (clave alumnos). campos en JefeDepartamentoCatalogo.java: spec("alumnos"); inscripción: 10-render-inscripcion-form.js.
 * MENÚ: jefatura -> «Docentes y empleados» (clave docentes). campos en JefeDepartamentoCatalogo.java: spec("docentes").
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Periodos escolares [periodos] | renderResource("periodos")
 * Jefe de Departamento > OFERTA > Turnos [turnos] | renderResource("turnos")
 * Jefe de Departamento > OFERTA > Categorías [categorias] | renderResource("categorias")
 * Jefe de Departamento > OFERTA > Lugares internos [lugares] | renderResource("lugares")
 * Jefe de Departamento > OFERTA > Lugares externos [planteles] | renderResource
 * Jefe de Departamento > OFERTA > Eventos [eventos] | renderResource("eventos")
 * Jefe de Departamento > ESTUDIANTES > Estudiantes [alumnos] | renderResource("alumnos")
 * Jefe de Departamento > PERSONAL > Docentes y empleados [docentes] | renderResource("docentes")
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | CATÁLOGOS DINÁMICOS COMPARTIDOS. La clave key selecciona Periodos, Turnos, Categorías, Lugares, Eventos, Estudiantes o Docentes. El título y campos pueden venir de JefeDepartamentoCatalogo.java. La estructura de tabla y acciones se monta aquí; el editor compartido está en 08-open-form.js. Los cambios generales afectan varios catálogos. */
// GUÍA: Prepara la presentación de resource. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: key.
async function renderResource(key){
 const m=findMeta(key);setHeading(m.title,'Administración',
  key==='bitacora'?'Historial de operaciones, consultable y sin edición.':
  key==='movimientos'?'Las entradas y salidas actualizan existencias en una transacción; los movimientos no se borran.':
  key==='periodos'?'Registra el nombre y las fechas. Marca como actual solamente el periodo al que se permitirán inscripciones nuevas; los periodos históricos se conservan.':
  key==='constancias'?'Registro de constancias condicionado a calificación aprobatoria; la emisión oficial firmada se realiza por el procedimiento institucional.':
  key==='alumnos'?'Expedientes estudiantiles: el correo verificado no sustituye la validación institucional de matrícula e identidad.':
  'Eliminar borra el registro; si tiene registros relacionados, se desactiva y conserva su historial.');
 if(key==='alumnos'){try{const genders=await api('/api/jefe/generos');state.genreLabels=Object.fromEntries(genders.map(x=>[x.codigo,x.nombre]));}catch(_){state.genreLabels={};}}
 // SGCC V20.26: un lugar Externo sigue existiendo en BD y disponible para eventos;
 // no aparece en la lista de instalaciones *internas* del Campus Chetumal.
 // V20.27: Estudiantes usa paginación desde SQL, no se corta arbitrariamente en 500.
 const paginaInicial=key==='alumnos'?await api('/api/jefe/datos/alumnos/pagina?pagina=1&limite=25'):null;
 // SGCC V20.27.2: filtrar en SQL ANTES de TOP 500. Si otra vista
 // necesita TODOS los lugares, sigue existiendo la API histórica /datos/lugares.
 const urlDatos=key==='lugares'?'/api/jefe/lugares/por-ambito?ambito=Interno':'/api/jefe/datos/'+key;
 const todos=enriquecer(key,paginaInicial?paginaInicial.filas:await api(urlDatos));
 const rows=key==='lugares'&&state.page==='lugares'
  ?todos.filter(x=>!x.ambito_espacio||x.ambito_espacio==='Interno'):todos;
 state.rows=rows;state.displayRows=rows;state.cols=columns(rows,m.fields,key);
 const colsExport=columns(rows,m.fields,null);
 await preloadReferences(colsExport);
 const internoBanner=key==='lugares'?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-1", []):'';
 const periodoBanner=key==='periodos'?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-2", []):'';
 const alumnosBanner=key==='alumnos'?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-3", []):'';
 /* #page-body en index.html es un CONTENEDOR VACÍO: este HTML se fabrica aquí.
  * m.title y m.fields llegan de /api/jefe/meta, definido en JefeDepartamentoCatalogo.java.
  * <th>/<td> llegan de tableHTML() (07-cerrar-constancias.js), no de este template.
  */
 el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-4", [`${internoBanner}`, `${periodoBanner}`, `${alumnosBanner}`, `${escapeH(key)}`, `${escapeH(key)}`, `${escapeH(m.title)}`, `${key==='alumnos'?'maxlength="100"':''}`, `${key==='alumnos'?'Buscar matrícula, nombre o correo…':'Buscar en registros…'}`, `${rows.length}`, `${key==='periodos'?'ui6-tabla-contenedor':''}`, `${tableHTML(rows,state.cols,key,m)}`, `${key==='alumnos'?'Búsqueda en todos los estudiantes. Los archivos Excel y CSV contienen solamente los registros visibles en la página actual.':'Máximo 500 registros recientes por vista. Exporta únicamente las filas que se muestran.'}`, `${key==='alumnos'?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-5", []):''}`]);
 // V20.27: la búsqueda de Estudiantes consulta TODOS los registros en SQL Server.
 window.SGCCFormularios?.limpiarBusqueda(el('search-rows'));
 if(key==='alumnos') iniciarPaginacionEstudiantes(paginaInicial,m);
 else el('search-rows').addEventListener('input',e=>filter(e.target.value,state.cols,key,m));
 if(m.editable)button(key==='movimientos'?'Registrar movimiento':key==='alumnos'?'Registro excepcional · caso especial':key==='periodos'?'+ Nuevo periodo':'+ Nuevo registro','primary',()=>openForm(key));
 button(key==='alumnos'?'Exportar Excel (página)':'Exportar Excel (.xlsx)','line',()=>downloadXLSX(state.displayRows,colsExport,'sgcc_'+key));
 button(key==='alumnos'?'Exportar CSV (página)':'Exportar CSV','line',()=>downloadCSV(state.displayRows,colsExport,'sgcc_'+key));
 // SGCC V20.26: se quitó el botón duplicado de importación en Estudiantes.
 // La pestaña propia 'Importación masiva y cuentas' conserva su funcionalidad.
 button('Actualizar','line',()=>navigate(key));
 if(key==='constancias')button('Imprimir listado','line',()=>window.print());
 if(key==='docentes')await renderAccesosDocentes();
}
/**
 * SGCC V20.27 | JEFATURA > ESTUDIANTES: botones Anterior/Siguiente y búsqueda global.
 * Se usa exclusivamente desde renderResource('alumnos').
 * Para editar el tamaño de página: modificar el límite de este endpoint y
 * PaginacionConsulta.java; NO volver a filtrar solo los 500 últimos.
 */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > ESTUDIANTES > Estudiantes [alumnos] | iniciarPaginacionEstudiantes
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de iniciar paginacion estudiantes: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: inicial, meta.
function iniciarPaginacionEstudiantes(inicial,meta){
 const busqueda=el('search-rows');
 const contenedor=el('paginacion-estudiantes');
 let numeroSolicitud=0;
 let temporizador=null;
 let paginaCargada=inicial;
 // GUÍA: Consulta o preparación de cargar. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
 // Entradas: numero, buscar=busqueda.value.
 async function cargar(numero,buscar=busqueda.value){
  const solicitud=++numeroSolicitud;
  try {
   const url='/api/jefe/datos/alumnos/pagina?pagina='+encodeURIComponent(numero)+
    '&limite=25&buscar='+encodeURIComponent(buscar.trim());
   const respuesta=await api(url);
   // Una respuesta antigua no debe reemplazar una búsqueda más reciente.
   if(solicitud!==numeroSolicitud||state.page!=='alumnos'||!el('paginacion-estudiantes'))return;
   paginaCargada=respuesta;
   const filas=enriquecer('alumnos',respuesta.filas);
   state.rows=filas;state.displayRows=filas;
   el('result-table').innerHTML=tableHTML(filas,state.cols,'alumnos',meta);
   mostrarControles();
  }catch(error){
   if(solicitud===numeroSolicitud)notify('No se pudo consultar estudiantes: '+error.message,true);
  }
 }
 // GUÍA: Prepara la presentación de controles. Los cambios visuales deben respetar identificadores y datos recibidos.
 // Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
 function mostrarControles(){
  if(!paginaCargada)return;
  const info=paginaCargada;
  el('row-counter').textContent=info.total+' registro(s)';
  contenedor.innerHTML=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#mostrarControles-1", [`${info.pagina}`, `${info.paginas}`, `${info.total}`, `${info.pagina<=1?'disabled':''}`, `${info.pagina>=info.paginas?'disabled':''}`]);
  contenedor.querySelector('.sgcc-pagina-anterior').addEventListener('click',()=>cargar(info.pagina-1));
  contenedor.querySelector('.sgcc-pagina-siguiente').addEventListener('click',()=>cargar(info.pagina+1));
 }
 // SGCC V20.27.2: invalidar de inmediato respuestas antiguas,
 // incluso durante los 300 ms que transcurren antes del nuevo fetch.
 busqueda.addEventListener('input',()=>{
  numeroSolicitud++;
  clearTimeout(temporizador);
  temporizador=setTimeout(()=>cargar(1),300);
 });
 mostrarControles();
}


// UI11: subvista independiente. Si falla la consulta no dejamos la tabla anterior
// bajo un título incorrecto; tampoco dejamos que respuestas tardías sobrescriban otro menú.
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Grupos y cupos [grupos] | renderGroupStudents
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de grupo students. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id, nombre, historial=false.
async function renderGroupStudents(id,nombre,historial=false){
 if(window.SGCCPaginas?.abrir('jefatura','grupos',historial?'historial':'estudiantes',{id:String(id)}))return;
 id=Number(id);if(!Number.isSafeInteger(id)||id<1)throw new Error('Grupo inválido.');
 const token=state.grupoEstudiantesToken=(state.grupoEstudiantesToken||0)+1;
 // GUÍA: Auxiliar de vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
 const vigente=()=>state.grupoEstudiantesToken===token&&state.page==='grupos';
 setHeading('Estudiantes inscritos','Grupo: '+nombre,'Consulta las inscripciones y aplica bajas sin eliminar expedientes.');
 const cuerpo=el('page-body');cuerpo.innerHTML=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderGroupStudents-1", []);
 button('← Volver a Grupos','line',()=>window.SGCCPaginas?.volver('jefatura')||navigate('grupos'));
 button('Actualizar','line',()=>renderGroupStudents(id,nombre,historial));
 button(historial?'Ver solo vigentes':'Ver historial','line',()=>renderGroupStudents(id,nombre,!historial));
 try{
  const rows=await api('/api/jefe/grupos/'+id+'/inscritos'+(historial?'?historial=true':''));
  if(!vigente())return;
  if(!Array.isArray(rows))throw new Error('Respuesta de estudiantes no válida.');
  state.rows=rows;state.displayRows=rows;
  const cols=[{name:'matricula',label:'Matrícula'},{name:'alumno',label:'Estudiante'},{name:'estado',label:'Inscripción'},
   {name:'admision',label:'Admisión'},{name:'calificacion',label:'Calificación'},{name:'revision_calificacion',label:'Revisión de calificación'},
   {name:'faltas',label:'Faltas'},{name:'motivo_baja',label:'Motivo de baja'}];
  state.cols=cols;
  const seleccion=new Set();
  // GUÍA: Auxiliar de elegible: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Entradas: r.
  const elegible=r=>!r.proteccion&&['Inscrito','Activo','Pendiente'].includes(r.estado);
  const editable=!!findMeta('inscripciones')?.editable;
  cuerpo.innerHTML=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderGroupStudents-2", [`${escapeH(nombre)}`, `${historial?'Historial completo':'Inscripciones vigentes'}`, `${editable?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderGroupStudents-3", []):''}`]);
  // GUÍA: Prepara la presentación de mostrar. Los cambios visuales deben respetar identificadores y datos recibidos.
  // Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
  const mostrar=()=>{
   const q=el('search-rows').value.trim().toLocaleLowerCase('es');
   const visibles=rows.filter(r=>!q||[r.matricula,r.alumno,r.estado,r.admision].some(v=>String(v??'').toLocaleLowerCase('es').includes(q)));
   state.displayRows=visibles;el('row-counter').textContent=visibles.length+' de '+rows.length+' estudiante(s)';
   el('result-table').innerHTML=visibles.length?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#mostrar-1", [`${editable?'<th>Selección</th>':''}`, `${visibles.map(r=>{
    const rid=Number(r.id),puede=editable&&elegible(r);
    return SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#fragmento-1", [`${editable?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#fragmento-2", [`${escapeH(r.alumno)}`, `${rid}`, `${puede?'':'disabled'}`, `${seleccion.has(rid)?'checked':''}`]):''}`, `${escapeH(r.alumno)}`, `${escapeH(r.matricula)}`, `${SGCCIconos.estatus(r.estado||'Sin estado')}`, `${escapeH(r.admision)}`, `${r.motivo_baja?`<div class="hint">Motivo: ${escapeH(r.motivo_baja)}</div>`:''}`, `${escapeH(r.calificacion??'—')}`, `${escapeH(r.faltas??'—')}`, `${escapeH(r.revision_calificacion||'')}`, `${puede?SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#fragmento-3", [`${rid}`]):`<span class="hint">${escapeH(r.proteccion||'Sin permiso de edición')}</span>`}`]);
    }).join('')}`]):'<div class="empty">No hay estudiantes en esta lista.</div>';
   const b=el('baja-seleccion');if(b){b.disabled=!seleccion.size||state.busy;b.textContent='Dar de baja seleccionados ('+seleccion.size+')';}
  };
  // GUÍA: Auxiliar de solicitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/grupos.
  // Entradas: ids.
  const solicitar=async(ids)=>{
   if(!vigente()||state.busy||!ids.length)return;
   const motivo=window.prompt('Motivo de baja (1 a 300 caracteres). Se conservará el historial de '+ids.length+' inscripción(es):','Reorganización de grupos de prueba');
   if(motivo===null)return;if(!motivo.trim()||motivo.trim().length>300){notify('Indica un motivo de 1 a 300 caracteres.',true);return;}
   if(!window.confirm('¿Dar de baja '+ids.length+' inscripción(es) del grupo '+nombre+'? Se liberarán cupos. No se eliminarán las cuentas.'))return;
   state.busy=true;mostrar();
   try{
    const r=await api('/api/jefe/grupos/'+id+'/bajas',{method:'PUT',body:JSON.stringify({confirmacion:'DAR DE BAJA',motivo:motivo.trim(),ids})});
    state.refCache={};if(vigente()){await renderGroupStudents(id,nombre,historial);notify(r?.mensaje||'Bajas registradas.');}
   }catch(error){if(vigente())notify(error.message||'No se aplicó la baja.',true);}
   finally{state.busy=false;if(vigente())mostrar();}
  };
  el('search-rows').addEventListener('input',mostrar);
  el('result-table').addEventListener('change',ev=>{const b=ev.target.closest('[data-baja-id]');if(!b||b.disabled)return;const rid=Number(b.dataset.bajaId);if(b.checked)seleccion.add(rid);else seleccion.delete(rid);const accion=el('baja-seleccion');if(accion){accion.disabled=!seleccion.size||state.busy;accion.textContent='Dar de baja seleccionados ('+seleccion.size+')';}});
  el('result-table').addEventListener('click',ev=>{const b=ev.target.closest('[data-baja-uno]');if(b)solicitar([Number(b.dataset.bajaUno)]);});
  if(editable){el('baja-todos').onclick=()=>{state.displayRows.filter(elegible).forEach(r=>seleccion.add(Number(r.id)));mostrar();};el('baja-limpiar').onclick=()=>{seleccion.clear();mostrar();};el('baja-seleccion').onclick=()=>solicitar([...seleccion]);}
  mostrar();
  if(editable)button('Inscripción excepcional · caso especial','line',()=>openForm('inscripciones',null,{id_grupo:id}));
  button('Exportar Excel','line',()=>downloadXLSX(state.displayRows,cols,'inscritos_'+id));
 }catch(error){if(vigente()){cuerpo.innerHTML=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderGroupStudents-4", [`${escapeH(error.message||'Error desconocido')}`]);notify(error.message||'No se pudo cargar la lista.',true);}}
}

/* ── Catálogo de grupos ─────────────────────────────────────────────────────── */
/* Los grupos se muestran en listas por categoría (grupos-lista.js). */
window.toggleExtra=function(id,btn){
 const d=document.getElementById(id);if(!d)return;
 const h=d.classList.toggle('hidden');
 btn.textContent=h?'Más info ▾':'Menos info ▴';
};

/* ── Inscripciones del periodo (dentro de Grupos) ──────────────────────────── */

// GUÍA: Prepara la presentación de inscripciones del periodo. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderInscripcionesDelPeriodo(){
 if(window.SGCCPaginas?.abrir('jefatura','grupos','inscripciones-periodo'))return;
 state.grupoEstudiantesToken=(state.grupoEstudiantesToken||0)+1;
 state.page='grupos';
 setHeading('Inscripciones del periodo','Grupos y cupos','Estudiantes inscritos. Usa "Inscripción excepcional" en cada grupo para agregar estudiantes.');
 const rows=await api('/api/jefe/datos/inscripciones?soloActual=true');
 state.rows=rows;state.displayRows=rows;
 const m=findMeta('inscripciones');
 const cols=m?columns(rows,m.fields,'inscripciones'):columns(rows,[],'inscripciones');
 state.cols=cols;
 if(m)await preloadReferences(cols);
 el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderInscripcionesDelPeriodo-1", [`${rows.length}`, `${tableHTML(rows,cols,'inscripciones',m)}`]);
 el('search-rows').addEventListener('input',e=>filter(e.target.value,cols,'inscripciones',m));
 button('+ Inscribir estudiante a grupo','primary',()=>openForm('inscripciones'));
 button('← Catálogo de grupos','line',()=>window.SGCCPaginas?.volver('jefatura')||navigate('grupos'));
 button('Exportar Excel','line',()=>downloadXLSX(state.displayRows,cols,'sgcc_inscripciones'));
 button('Exportar CSV','line',()=>downloadCSV(state.displayRows,cols,'sgcc_inscripciones'));
}