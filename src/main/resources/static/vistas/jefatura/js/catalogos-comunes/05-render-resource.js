// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/catalogos-comunes/05-render-resource.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const HIDDEN_COLUMNS = {
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 lugares:['descripcion','institucion','direccion_externa','enlace_mapa','id_plantel_destino','capacidad','ambito_espacio','entidad_federativa','municipio','localidad'],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 planteles:[],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 alumnos:['pronombres_trato','telefonoEstudiante','fecha_registro','correoEstudiante','nombreLegalEstudiante','primerApellidoLegalEstudiante','segundoApellidoLegalEstudiante'],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 docentes:['telefonoEmpleado','nombres','primerApellido','segundoApellido'],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 inventario:['existencia_inicial','detalle_variante','descripcion'],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 reportes:['contenido_json']
};
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
isIdColumn = name => /^id$/i.test(name) || /^id_/i.test(name) || /_id$/i.test(name);
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const CAMPOS_ESTATUS=new Set(['estado','estatus','situacion_registro','estado_inscripcion','estado_grupo','EstadoEmpleado','estado_constancia',
 'estado_publicacion','estado_evento','estado_admision','resultado','estado_reporte','inscripcion','admision','estado_solicitud']);
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const ETIQUETAS={matricula:'Matrícula',alumno:'Estudiante',actividad:'Actividad',grupo:'Grupo',periodo:'Periodo',estado:'Estatus',turno:'Turno',
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 seccion:'Sección',cupo:'Cupo',inscritos:'Inscritos',calificacion:'Calificación',faltas:'Faltas',faltas_manual:'Faltas',carrera:'Carrera',
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 nombre:'Nombre',semestre:'Semestre',genero:'Género',asistencia:'Asistencia',pct_asistencia:'Asistencia (%)'};
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const VIRTUALES={
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 alumnos:[{after:'numero_control',col:{name:'nombre_completo',label:'Estudiante'}}],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 docentes:[{after:'titulo',col:{name:'nombre_completo',label:'Nombre'}}],
 // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
 lugares:[{after:'nombre_lugar',col:{name:'punto_mapa',label:'Punto',type:'mapa'}}]
};

// [BÁSICO] Función/método etiqueta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function etiqueta(name,label){if(['inscripcion','estado_inscripcion'].includes(name))return 'Inscripción';if(['admision','estado_admision'].includes(name))return 'Admisión';if(name==='revision_calificacion')return 'Revisión de calificación';return CAMPOS_ESTATUS.has(name)?(label&&!['Estado','Situación'].includes(label)?label:'Estatus'):(label||ETIQUETAS[name]||name.replace(/_/g,' '));}

// [BÁSICO] Función/método columns: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function columns(rows,metaFields,key=null){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const hidden=HIDDEN_COLUMNS[key]||[];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let cols;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 if(metaFields?.length){cols=metaFields.filter(x=>x.name!=='contrasenaNueva'&&!hidden.includes(x.name)&&(x.type==='ref'||x.type==='carrera'||x.type==='genero'||!isIdColumn(x.name)))
   .map(x=>({...x,label:etiqueta(x.name,x.label)}));}
 else{if(!rows.length)return [];cols=Object.keys(rows[0]).filter(k=>!isIdColumn(k)&&!hidden.includes(k)).map(k=>({name:k,label:etiqueta(k,ETIQUETAS[k]),ref:null}));}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 if(cols.some(c=>['admision','estado_admision'].includes(c.name)))cols=cols.map(c=>c.name==='estado'?{...c,label:'Inscripción'}:c);
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for(const v of VIRTUALES[key]||[]){const i=cols.findIndex(c=>c.name===v.after);cols.splice(i<0?0:i+1,0,v.col);}
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return cols;
}

// [BÁSICO] Función/método enriquecer: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function enriquecer(key,rows){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado unir; se reutiliza en las instrucciones siguientes.
unir=(...p)=>p.filter(x=>x!==null&&x!==undefined&&String(x).trim()!=='').join(' ');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 rows.forEach(r=>{
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='alumnos')r.nombre_completo=unir(r.nombreLegalEstudiante,r.primerApellidoLegalEstudiante,r.segundoApellidoLegalEstudiante);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='docentes')r.nombre_completo=unir(r.nombres,r.primerApellido,r.segundoApellido);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(key==='lugares')r.punto_mapa=r; 
 });
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return rows;
}
// [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const TITULO_COMPLETO=Object.fromEntries((window.SGAEIconos?.TITULOS||[]).map(([a,b])=>[a,b]));

// [BÁSICO] Función/método nombresTurno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function nombresTurno(){return (state.refCache.turnos||[]).map(x=>x.nombre_turno).concat(state.rows.map(r=>r.turno)).filter(Boolean);}

// [BÁSICO] Función/método leyendasTabla: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function leyendasTabla(rows,cols){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const I=window.SGAEIconos;if(!I||!rows.length)return '';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let out='';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const turno=cols.find(c=>(c.type==='ref'&&c.ref==='turnos')||c.name==='turno');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(turno){const pares=rows.map(r=>{const n=turno.type==='ref'?refLabel('turnos',r[turno.name]):r[turno.name];return n?[I.siglaTurno(n,nombresTurno()),n]:null;}).filter(Boolean);out+=I.leyendaSiglas('Turno',pares);}
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const car=cols.find(c=>c.type==='carrera');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(car)out+=I.leyendaSiglas('Carrera',rows.map(r=>[r[car.name],state.careerLabels?.[String(r[car.name])]]));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const gen=cols.find(c=>c.type==='genero');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(gen)out+=I.leyendaSiglas('Género',rows.map(r=>[I.siglaGenero(r[gen.name]),state.genreLabels?.[String(r[gen.name])]||{M:'Masculino',F:'Femenino',NB:'No binario',OTRO:'Otra identidad de género'}[I.siglaGenero(r[gen.name])]]));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 if(cols.some(c=>c.name==='titulo'))out+=I.leyendaSiglas('Título',rows.map(r=>[r.titulo,TITULO_COMPLETO[r.titulo]]));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(cols.some(c=>CAMPOS_ESTATUS.has(c.name)))out+=I.leyendaEstatus();
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return out;
}


// [BÁSICO] Función/método renderResource: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderResource(key){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const m=findMeta(key);setHeading(m.title,'Administración',
  key==='bitacora'?'Historial de operaciones, consultable y sin edición.':
  key==='movimientos'?'Las entradas y salidas actualizan existencias en una transacción; los movimientos no se borran.':
  key==='periodos'?'Registra el nombre y las fechas. Marca como actual solamente el periodo al que se permitirán inscripciones nuevas; los periodos históricos se conservan.':
  key==='constancias'?'Registro de constancias condicionado a calificación aprobatoria; la emisión oficial firmada se realiza por el procedimiento institucional.':
  key==='alumnos'?'Expedientes estudiantiles: el correo verificado no sustituye la validación institucional de matrícula e identidad.':
  'Eliminar borra el registro; si tiene registros relacionados, se desactiva y conserva su historial.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finaliza…
 if(key==='alumnos'){try{const genders=await api('/api/jefe/generos');state.genreLabels=Object.fromEntries(genders.map(x=>[x.codigo,x.nombre]));}catch(_){state.genreLabels={};}}
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const paginaInicial=key==='alumnos'?await api('/api/jefe/datos/alumnos/pagina?pagina=1&limite=25'):null;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const urlDatos=key==='lugares'?'/api/jefe/lugares/por-ambito?ambito=Interno':'/api/jefe/datos/'+key;
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const todos=enriquecer(key,paginaInicial?paginaInicial.filas:await api(urlDatos));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=key==='lugares'&&state.page==='lugares'
  ?todos.filter(x=>!x.ambito_espacio||x.ambito_espacio==='Interno'):todos;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.rows=rows;state.displayRows=rows;state.cols=columns(rows,m.fields,key);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const colsExport=columns(rows,m.fields,null);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 await preloadReferences(colsExport);
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const internoBanner=key==='lugares'?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-1", []):'';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const periodoBanner=key==='periodos'?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-2", []):'';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const alumnosBanner=key==='alumnos'?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-3", []):'';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-4", [`${internoBanner}`, `${periodoBanner}`, `${alumnosBanner}`, `${escapeH(key)}`, `${escapeH(key)}`, `${escapeH(m.title)}`, `${key==='alumnos'?'maxlength="100"':''}`, `${key==='alumnos'?'Buscar matrícula, nombre o correo…':'Buscar en registros…'}`, `${rows.length}`, `${key==='periodos'?'ui6-tabla-contenedor':''}`, `${tableHTML(rows,state.cols,key,m)}`, `${key==='alumnos'?'Búsqueda en todos los estudiantes. Los archivos Excel y CSV contienen solamente los registros visibles en la página actual.':'Máximo 500 registros recientes por vista. Exporta únicamente las filas que se muestran.'}`, `${key==='alumnos'?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderResource-5", []):''}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 window.SGAEFormularios?.limpiarBusqueda(el('search-rows'));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='alumnos') iniciarPaginacionEstudiantes(paginaInicial,m);
 else el('search-rows').addEventListener('input',e=>filter(e.target.value,state.cols,key,m));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(m.editable)button(key==='movimientos'?'Registrar movimiento':key==='alumnos'?'Registro excepcional · caso especial':key==='periodos'?'+ Nuevo periodo':'+ Nuevo registro','primary',()=>openForm(key));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button(key==='alumnos'?'Exportar Excel (página)':'Exportar Excel (.xlsx)','line',()=>downloadXLSX(state.displayRows,colsExport,'sgae_'+key));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button(key==='alumnos'?'Exportar CSV (página)':'Exportar CSV','line',()=>downloadCSV(state.displayRows,colsExport,'sgae_'+key));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>navigate(key));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='constancias')button('Imprimir listado','line',()=>window.print());
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='docentes')await renderAccesosDocentes();
}
// [BÁSICO] Función/método iniciarPaginacionEstudiantes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function iniciarPaginacionEstudiantes(inicial,meta){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const busqueda=el('search-rows');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const contenedor=el('paginacion-estudiantes');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let numeroSolicitud=0;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let temporizador=null;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let paginaCargada=inicial;
 // [BÁSICO] Función/método cargar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 async function cargar(numero,buscar=busqueda.value){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const solicitud=++numeroSolicitud;
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try {
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const url='/api/jefe/datos/alumnos/pagina?pagina='+encodeURIComponent(numero)+
    '&limite=25&buscar='+encodeURIComponent(buscar.trim());
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const respuesta=await api(url);
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(solicitud!==numeroSolicitud||state.page!=='alumnos'||!el('paginacion-estudiantes'))return;
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   paginaCargada=respuesta;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const filas=enriquecer('alumnos',respuesta.filas);
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   state.rows=filas;state.displayRows=filas;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
   el('result-table').innerHTML=tableHTML(filas,state.cols,'alumnos',meta);
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   mostrarControles();
  }catch(error){
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(solicitud===numeroSolicitud)notify('No se pudo consultar estudiantes: '+error.message,true);
  }
 }
 // [BÁSICO] Función/método mostrarControles: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function mostrarControles(){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!paginaCargada)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const info=paginaCargada;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  el('row-counter').textContent=info.total+' registro(s)';
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  contenedor.innerHTML=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#mostrarControles-1", [`${info.pagina}`, `${info.paginas}`, `${info.total}`, `${info.pagina<=1?'disabled':''}`, `${info.pagina>=info.paginas?'disabled':''}`]);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  contenedor.querySelector('.sgae-pagina-anterior').addEventListener('click',()=>cargar(info.pagina-1));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  contenedor.querySelector('.sgae-pagina-siguiente').addEventListener('click',()=>cargar(info.pagina+1));
 }
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 busqueda.addEventListener('input',()=>{
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  numeroSolicitud++;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  clearTimeout(temporizador);
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  temporizador=setTimeout(()=>cargar(1),300);
 });
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 mostrarControles();
}


// [BÁSICO] Función/método renderGroupStudents: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderGroupStudents(id,nombre,historial=false){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('jefatura','grupos',historial?'historial':'estudiantes',{id:String(id)}))return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 id=Number(id);if(!Number.isSafeInteger(id)||id<1)throw new Error('Grupo inválido.');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 const token=state.grupoEstudiantesToken=(state.grupoEstudiantesToken||0)+1;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 const vigente=()=>state.grupoEstudiantesToken===token&&state.page==='grupos';
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Estudiantes inscritos','Grupo: '+nombre,'Consulta las inscripciones y aplica bajas sin eliminar expedientes.');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cuerpo=el('page-body');cuerpo.innerHTML=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderGroupStudents-1", []);
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('← Volver a Grupos','line',()=>window.SGAEPaginas?.volver('jefatura')||navigate('grupos'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>renderGroupStudents(id,nombre,historial));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button(historial?'Ver solo vigentes':'Ver historial','line',()=>renderGroupStudents(id,nombre,!historial));
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const rows=await api('/api/jefe/grupos/'+id+'/inscritos'+(historial?'?historial=true':''));
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!vigente())return;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!Array.isArray(rows))throw new Error('Respuesta de estudiantes no válida.');
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  state.rows=rows;state.displayRows=rows;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const cols=[{name:'matricula',label:'Matrícula'},{name:'alumno',label:'Estudiante'},{name:'estado',label:'Inscripción'},
   {name:'admision',label:'Admisión'},{name:'calificacion',label:'Calificación'},{name:'revision_calificacion',label:'Revisión de calificación'},
   {name:'faltas',label:'Faltas'},{name:'motivo_baja',label:'Motivo de baja'}];
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  state.cols=cols;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const seleccion=new Set();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const elegible=r=>!r.proteccion&&['Inscrito','Activo','Pendiente'].includes(r.estado);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const editable=!!findMeta('inscripciones')?.editable;
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  cuerpo.innerHTML=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderGroupStudents-2", [`${escapeH(nombre)}`, `${historial?'Historial completo':'Inscripciones vigentes'}`, `${editable?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderGroupStudents-3", []):''}`]);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const mostrar=()=>{
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const q=el('search-rows').value.trim().toLocaleLowerCase('es');
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const visibles=rows.filter(r=>!q||[r.matricula,r.alumno,r.estado,r.admision].some(v=>String(v??'').toLocaleLowerCase('es').includes(q)));
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   state.displayRows=visibles;el('row-counter').textContent=visibles.length+' de '+rows.length+' estudiante(s)';
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
   el('result-table').innerHTML=visibles.length?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#mostrar-1", [`${editable?'<th>Selección</th>':''}`, `${visibles.map(r=>{
    const rid=Number(r.id),puede=editable&&elegible(r);
    return SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#fragmento-1", [`${editable?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#fragmento-2", [`${escapeH(r.alumno)}`, `${rid}`, `${puede?'':'disabled'}`, `${seleccion.has(rid)?'checked':''}`]):''}`, `${escapeH(r.alumno)}`, `${escapeH(r.matricula)}`, `${SGAEIconos.estatus(r.estado||'Sin estado')}`, `${escapeH(r.admision)}`, `${r.motivo_baja?`<div class="hint">Motivo: ${escapeH(r.motivo_baja)}</div>`:''}`, `${escapeH(r.calificacion??'—')}`, `${escapeH(r.faltas??'—')}`, `${escapeH(r.revision_calificacion||'')}`, `${puede?SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#fragmento-3", [`${rid}`]):`<span class="hint">${escapeH(r.proteccion||'Sin permiso de edición')}</span>`}`]);
    }).join('')}`]):'<div class="empty">No hay estudiantes en esta lista.</div>';
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las ins…
   const b=el('baja-seleccion');if(b){b.disabled=!seleccion.size||state.busy;b.textContent='Dar de baja seleccionados ('+seleccion.size+')';}
  };
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const solicitar=async(ids)=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!vigente()||state.busy||!ids.length)return;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const motivo=window.prompt('Motivo de baja (1 a 300 caracteres). Se conservará el historial de '+ids.length+' inscripción(es):','Reorganización de grupos de prueba');
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(motivo===null)return;if(!motivo.trim()||motivo.trim().length>300){notify('Indica un motivo de 1 a 300 caracteres.',true);return;}
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!window.confirm('¿Dar de baja '+ids.length+' inscripción(es) del grupo '+nombre+'? Se liberarán cupos. No se eliminarán las cuentas.'))return;
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   state.busy=true;mostrar();
   // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   try{
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r=await api('/api/jefe/grupos/'+id+'/bajas',{method:'PUT',body:JSON.stringify({confirmacion:'DAR DE BAJA',motivo:motivo.trim(),ids})});
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    state.refCache={};if(vigente()){await renderGroupStudents(id,nombre,historial);notify(r?.mensaje||'Bajas registradas.');}
   }catch(error){if(vigente())notify(error.message||'No se aplicó la baja.',true);}
   finally{state.busy=false;if(vigente())mostrar();}
  };
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  el('search-rows').addEventListener('input',mostrar);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino …
  el('result-table').addEventListener('change',ev=>{const b=ev.target.closest('[data-baja-id]');if(!b||b.disabled)return;const rid=Number(b.dataset.bajaId);if(b.checked)seleccion.add(rid);else seleccion.delete(rid);const accion=el('baja-seleccion');if(accion){accion.disabled=!seleccion.size||state.busy;accion.textContent='Dar de baja seleccionados ('+seleccion.size+')';}});
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucci…
  el('result-table').addEventListener('click',ev=>{const b=ev.target.closest('[data-baja-uno]');if(b)solicitar([Number(b.dataset.bajaUno)]);});
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de r…
  if(editable){el('baja-todos').onclick=()=>{state.displayRows.filter(elegible).forEach(r=>seleccion.add(Number(r.id)));mostrar();};el('baja-limpiar').onclick=()=>{seleccion.clear();mostrar();};el('baja-seleccion').onclick=()=>solicitar([...seleccion]);}
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  mostrar();
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(editable)button('Inscripción excepcional · caso especial','line',()=>openForm('inscripciones',null,{id_grupo:id}));
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  button('Exportar Excel','line',()=>downloadXLSX(state.displayRows,cols,'inscritos_'+id));
 }catch(error){if(vigente()){cuerpo.innerHTML=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderGroupStudents-4", [`${escapeH(error.message||'Error desconocido')}`]);notify(error.message||'No se pudo cargar la lista.',true);}}
}

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.toggleExtra=function(id,btn){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const d=document.getElementById(id);if(!d)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const h=d.classList.toggle('hidden');
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 btn.textContent=h?'Más info ▾':'Menos info ▴';
};


// [BÁSICO] Función/método renderInscripcionesDelPeriodo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderInscripcionesDelPeriodo(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const subpagina=window.SGAEPaginas?.sub?.('jefatura');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const editorInscripcion=subpagina?.parent==='inscripciones'&&subpagina.kind==='editor';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!editorInscripcion&&window.SGAEPaginas?.abrir('jefatura','grupos','inscripciones-periodo'))return;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.grupoEstudiantesToken=(state.grupoEstudiantesToken||0)+1;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.page='grupos';
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Inscripciones del periodo','Grupos y cupos','Estudiantes inscritos. Usa "Inscripción excepcional" en cada grupo para agregar estudiantes.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=await api('/api/jefe/datos/inscripciones?soloActual=true');
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.rows=rows;state.displayRows=rows;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const m=findMeta('inscripciones');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cols=m?columns(rows,m.fields,'inscripciones'):columns(rows,[],'inscripciones');
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.cols=cols;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(m)await preloadReferences(cols);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/catalogos-comunes/05-render-resource#renderInscripcionesDelPeriodo-1", [`${rows.length}`, `${tableHTML(rows,cols,'inscripciones',m)}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('search-rows').addEventListener('input',e=>filter(e.target.value,cols,'inscripciones',m));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('+ Inscribir estudiante a grupo','primary',()=>openForm('inscripciones'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('← Catálogo de grupos','line',()=>window.SGAEPaginas?.volver('jefatura')||navigate('grupos'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Exportar Excel','line',()=>downloadXLSX(state.displayRows,cols,'sgae_inscripciones'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Exportar CSV','line',()=>downloadCSV(state.displayRows,cols,'sgae_inscripciones'));
}