// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/reportes/reportes-personalizados.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let reporteDataset=[];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let reporteFiltrado=[];
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const REP_DIMS={grupo:'Grupo',actividad:'Actividad',genero:'Género',alumno:'Estudiante individual'};
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const REP_COLUMNS=[
 {name:'categoria',label:'Sección'},{name:'segmento',label:'Agrupación'},
 {name:'matricula',label:'Matrícula'},{name:'alumno',label:'Estudiante'},
 {name:'genero',label:'Género'},{name:'actividad',label:'Actividad'},
 {name:'grupo',label:'Grupo'},{name:'periodo',label:'Periodo'},
 {name:'calificacion',label:'Calificación'},{name:'faltas',label:'Faltas'},
 {name:'estado',label:'Estado'},{name:'revision_calificacion',label:'Revisión de nota'},{name:'numero_credito',label:'Crédito'},{name:'folio_credito',label:'Folio de crédito'}
];

// [BÁSICO] Función/método reporteValores: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function reporteValores(field){
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const valores=[...new Map(reporteDataset.map(x=>[String(x[field]??''),x[field]])).values()];
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 return valores.filter(x=>x!==null&&x!==undefined&&String(x).trim()!=='')
               .sort((a,b)=>String(a).localeCompare(String(b),'es',{numeric:true}));
}

// [BÁSICO] Función/método reporteSelect: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function reporteSelect(id,field,title){
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
 return SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#reporteSelect-1", [`${id}`, `${title}`, `${id}`, `${reporteValores(field).map(x=>`<option value="${escapeH(x)}">${escapeH(x)}</option>`).join('')}`]);
}

// [BÁSICO] Función/método abrirConfiguracionReporte: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrirConfiguracionReporte(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(window.SGAEPaginas?.abrir('jefatura','reportes-vivo','configurar'))return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const modal=document.getElementById('reporte-config-modal');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!modal)return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const campos=el('reporte-campos');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 campos.innerHTML=SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#abrirConfiguracionReporte-1", [`${Object.entries(REP_DIMS).map(([key,name])=>SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#fragmento-1", [`${key}`, `${key==='actividad'?'checked':''}`, `${name}`])).join('')}`, `${reporteSelect('reporte-categoria','categoria','Sección')}`, `${reporteSelect('reporte-actividad','actividad','Actividad')}`, `${reporteSelect('reporte-grupo','grupo','Grupo')}`, `${reporteSelect('reporte-genero','genero','Género')}`, `${reporteSelect('reporte-alumno','matricula','Matrícula del estudiante')}`, `${reporteSelect('reporte-periodo','periodo','Periodo')}`, `${reporteSelect('reporte-credito','numero_credito','Número de crédito')}`]);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!modal.open)modal.showModal();
}

// [BÁSICO] Función/método reporteFiltros: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function reporteFiltros(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const dims=[...document.querySelectorAll('#reporte-campos input[name="dimension"]:checked')].map(e=>e.value);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 if(!dims.length)throw Error('Selecciona al menos un criterio para organizar el reporte.');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const filtros={categoria:el('reporte-categoria').value,actividad:el('reporte-actividad').value,
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
     grupo:el('reporte-grupo').value,genero:el('reporte-genero').value,
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
     matricula:el('reporte-alumno').value,periodo:el('reporte-periodo').value,numero_credito:el('reporte-credito').value};
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const filas=reporteDataset.filter(x=>Object.entries(filtros).every(([key,value])=>!value||String(x[key]??'')===value));
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return {dims,filtros,filas};
}

// [BÁSICO] Función/método agrupacionDeFila: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function agrupacionDeFila(fila,dims){return dims.map(d=>`${REP_DIMS[d]}: ${fila[d]??'Sin registrar'}`).join(' · ');}

// [BÁSICO] Función/método mostrarReporteConfigurado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function mostrarReporteConfigurado(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const {dims,filtros,filas}=reporteFiltros();
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 reporteFiltrado=filas.map(x=>({...x,segmento:agrupacionDeFila(x,dims)}));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const order=[...new Set(reporteFiltrado.map(x=>x.categoria||'Sin categoría'))].sort((a,b)=>a.localeCompare(b,'es'));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const secciones=order.map(categoria=>{
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const porCategoria=reporteFiltrado.filter(x=>(x.categoria||'Sin categoría')===categoria);
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const grupos=Object.groupBy?Object.groupBy(porCategoria,x=>x.segmento):porCategoria.reduce((a,x)=>((a[x.segmento]??=[]).push(x),a),{});
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
  return SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#fragmento-2", [`${escapeH(categoria)}`, `${porCategoria.length}`, `${Object.entries(grupos).sort(([a],[b])=>a.localeCompare(b,'es')).map(([label,datos])=>{
    const grades=datos.filter(r=>r.calificacion!==null && r.calificacion!==undefined).map(r=>Number(r.calificacion)).filter(Number.isFinite);
    const avg=grades.length?String(Math.round(grades.reduce((a,b)=>a+b,0)/grades.length)):'—';
    const mostrarClase=!(dims.includes('actividad')&&dims.includes('grupo'));
    const      
detalleEstudiante=r=>[dims.includes('genero')?'':r.genero,filtros.periodo?'':r.periodo].filter(Boolean).join(' · ');
    const      
clase=r=>[dims.includes('actividad')?'':r.actividad,dims.includes('grupo')?'':r.grupo].filter(Boolean).join(' · ');
    return SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#fragmento-3", [`${escapeH(label)}`, `${datos.length}`, `${avg}`, `${mostrarClase?'<th>Actividad · grupo</th>':''}`, `${datos.map(r=>SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#fragmento-4", [`${escapeH(r.matricula)}`, `${escapeH(r.alumno)}`, `${detalleEstudiante(r)?`<div class="sub">${escapeH(detalleEstudiante(r))}</div>`:''}`, `${mostrarClase?`<td>${escapeH(clase(r))}</td>`:''}`, `${escapeH(r.revision_calificacion||(r.calificacion??'—'))}`, `${escapeH(r.faltas??'—')}`, `${escapeH(r.estado)}`, `${escapeH(r.folio_credito?`${r.numero_credito} · ${r.folio_credito}`:'—')}`])).join('')}`]);
   }).join('')}`]);
 }).join('');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
 el('reporte-resultado').innerHTML=SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#mostrarReporteConfigurado-1", [`${filas.length}`, `${new Set(filas.map(x=>x.folio_credito).filter(Boolean)).size}`, `${dims.map(d=>REP_DIMS[d]).join(' + ')}`, `${escapeH(Object.entries(filtros).filter(([,v])=>v).map(([k,v])=>k+': '+v).join(' · ')||'Ninguno')}`, `${secciones||SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#mostrarReporteConfigurado-2", [])}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('reporte-config-modal').close();
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('btn-reporte-xlsx').disabled=!filas.length;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('btn-reporte-csv').disabled=!filas.length;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('btn-reporte-imprimir').disabled=!filas.length;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('btn-reporte-archivar').disabled=!filas.length;
}


// [BÁSICO] Función/método renderReports: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderReports(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Reportes del Departamento','Indicadores y reportes','Elige uno o varios criterios y filtra los datos antes de generar, descargar o imprimir el reporte.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const [resumen,filas]=await Promise.all([api('/api/jefe/resumen'),api('/api/jefe/reportes/datos')]);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 reporteDataset=Array.isArray(filas)?filas:[];reporteFiltrado=[];
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=metrics([['Estudiantes',resumen.alumnos??0],['Grupos',resumen.grupos??0],['Inscripciones',resumen.inscripciones??0],['Pendientes',resumen.pendientes??0],['Constancias',resumen.constancias??0]])+
 SGAEVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#renderReports-1", []);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('btn-reporte-config').onclick=abrirConfiguracionReporte;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('btn-reporte-actualizar').onclick=()=>navigate('reportes-vivo');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('btn-reporte-xlsx').onclick=()=>downloadXLSX(reporteFiltrado,REP_COLUMNS,'sgae_reporte_personalizado');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('btn-reporte-csv').onclick=()=>downloadCSV(reporteFiltrado,REP_COLUMNS,'sgae_reporte_personalizado');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('btn-reporte-imprimir').onclick=()=>window.print();
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('btn-reporte-archivar').onclick=()=>archiveReport(resumen,reporteFiltrado);
}

// [BÁSICO] Función/método iniciarReportesPersonalizados: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function iniciarReportesPersonalizados(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const modal=el('reporte-config-modal');if(!modal)return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('reporte-config-cerrar').addEventListener('click',()=>modal.close());
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('reporte-config-cancelar').addEventListener('click',()=>modal.close());
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('reporte-config-form').addEventListener('submit',ev=>{
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  ev.preventDefault();try{mostrarReporteConfigurado();}catch(error){notify(error.message,true);}
 });
}
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
SGAEVistaHTML.alListo(iniciarReportesPersonalizados);
