/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Jefatura: reportes personalizados. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/reportes/reportes-personalizados.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: reporteValores, reporteSelect, abrirConfiguracionReporte, reporteFiltros, agrupacionDeFila, mostrarReporteConfigurado, detalleEstudiante, clase, renderReports.
 * Segmentos API: /api/jefe/resumen, /api/jefe/reportes/datos.
 */



/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/reportes/reportes-personalizados.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE reportes-personalizados.js
 * Archivo: src/main/resources/static/vistas/jefatura/js/reportes/reportes-personalizados.js
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGCC - reportes-personalizados.js | Vista jefatura.
 * Depende de: DOM + fetch/API SGCC.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGCC V13.1 — Reportes por grupo / actividad / género / alumno, combinables,
   segmentados por categorías del catálogo. Datos filtrados sólo para la sesión Jefatura. */
'use strict';
let reporteDataset=[];
let reporteFiltrado=[];
const REP_DIMS={grupo:'Grupo',actividad:'Actividad',genero:'Género',alumno:'Estudiante individual'};
const REP_COLUMNS=[
 {name:'categoria',label:'Sección'},{name:'segmento',label:'Agrupación'},
 {name:'matricula',label:'Matrícula'},{name:'alumno',label:'Estudiante'},
 {name:'genero',label:'Género'},{name:'actividad',label:'Actividad'},
 {name:'grupo',label:'Grupo'},{name:'periodo',label:'Periodo'},
 {name:'calificacion',label:'Calificación'},{name:'faltas',label:'Faltas'},
 {name:'estado',label:'Estado'},{name:'revision_calificacion',label:'Revisión de nota'},{name:'numero_credito',label:'Crédito'},{name:'folio_credito',label:'Folio de crédito'}
];

// GUÍA: Auxiliar de reporte valores: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: field.
function reporteValores(field){
 const valores=[...new Map(reporteDataset.map(x=>[String(x[field]??''),x[field]])).values()];
 return valores.filter(x=>x!==null&&x!==undefined&&String(x).trim()!=='')
               .sort((a,b)=>String(a).localeCompare(String(b),'es',{numeric:true}));
}

// GUÍA: Auxiliar de reporte seleccionar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: id, field, title.
function reporteSelect(id,field,title){
 return SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#reporteSelect-1", [`${id}`, `${title}`, `${id}`, `${reporteValores(field).map(x=>`<option value="${escapeH(x)}">${escapeH(x)}</option>`).join('')}`]);
}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > SUPERVISIÓN > Reportes del periodo [reportes-vivo] | abrirConfiguracionReporte
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir configuracion reporte. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function abrirConfiguracionReporte(){
 if(window.SGCCPaginas?.abrir('jefatura','reportes-vivo','configurar'))return;
 const modal=document.getElementById('reporte-config-modal');
 if(!modal)return;
 const campos=el('reporte-campos');
 campos.innerHTML=SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#abrirConfiguracionReporte-1", [`${Object.entries(REP_DIMS).map(([key,name])=>SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#fragmento-1", [`${key}`, `${key==='actividad'?'checked':''}`, `${name}`])).join('')}`, `${reporteSelect('reporte-categoria','categoria','Sección')}`, `${reporteSelect('reporte-actividad','actividad','Actividad')}`, `${reporteSelect('reporte-grupo','grupo','Grupo')}`, `${reporteSelect('reporte-genero','genero','Género')}`, `${reporteSelect('reporte-alumno','matricula','Matrícula del estudiante')}`, `${reporteSelect('reporte-periodo','periodo','Periodo')}`, `${reporteSelect('reporte-credito','numero_credito','Número de crédito')}`]);
 if(!modal.open)modal.showModal();
}

// GUÍA: Auxiliar de reporte filtros: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: #reporte-campos input[name=.
function reporteFiltros(){
 const dims=[...document.querySelectorAll('#reporte-campos input[name="dimension"]:checked')].map(e=>e.value);
 if(!dims.length)throw Error('Selecciona al menos un criterio para organizar el reporte.');
 const filtros={categoria:el('reporte-categoria').value,actividad:el('reporte-actividad').value,
     grupo:el('reporte-grupo').value,genero:el('reporte-genero').value,
     matricula:el('reporte-alumno').value,periodo:el('reporte-periodo').value,numero_credito:el('reporte-credito').value};
 const filas=reporteDataset.filter(x=>Object.entries(filtros).every(([key,value])=>!value||String(x[key]??'')===value));
 return {dims,filtros,filas};
}

// GUÍA: Auxiliar de agrupacion de fila: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: fila, dims.
function agrupacionDeFila(fila,dims){return dims.map(d=>`${REP_DIMS[d]}: ${fila[d]??'Sin registrar'}`).join(' · ');}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > SUPERVISIÓN > Reportes del periodo [reportes-vivo] | mostrarReporteConfigurado
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de reporte configurado. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function mostrarReporteConfigurado(){
 const {dims,filtros,filas}=reporteFiltros();
 reporteFiltrado=filas.map(x=>({...x,segmento:agrupacionDeFila(x,dims)}));
 const order=[...new Set(reporteFiltrado.map(x=>x.categoria||'Sin categoría'))].sort((a,b)=>a.localeCompare(b,'es'));
 const secciones=order.map(categoria=>{
  const porCategoria=reporteFiltrado.filter(x=>(x.categoria||'Sin categoría')===categoria);
  const grupos=Object.groupBy?Object.groupBy(porCategoria,x=>x.segmento):porCategoria.reduce((a,x)=>((a[x.segmento]??=[]).push(x),a),{});
  return SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#fragmento-2", [`${escapeH(categoria)}`, `${porCategoria.length}`, `${Object.entries(grupos).sort(([a],[b])=>a.localeCompare(b,'es')).map(([label,datos])=>{
    const grades=datos.filter(r=>r.calificacion!==null && r.calificacion!==undefined).map(r=>Number(r.calificacion)).filter(Number.isFinite);
    const avg=grades.length?String(Math.round(grades.reduce((a,b)=>a+b,0)/grades.length)):'—';
    // Menos columnas: lo que ya dice el encabezado del grupo (actividad, grupo, género, periodo) no se repite en cada fila.
    const mostrarClase=!(dims.includes('actividad')&&dims.includes('grupo'));
    // GUÍA: Auxiliar de detalle estudiante: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: r.
    const      
detalleEstudiante=r=>[dims.includes('genero')?'':r.genero,filtros.periodo?'':r.periodo].filter(Boolean).join(' · ');
    // GUÍA: Auxiliar de clase: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: r.
    const      
clase=r=>[dims.includes('actividad')?'':r.actividad,dims.includes('grupo')?'':r.grupo].filter(Boolean).join(' · ');
    return SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#fragmento-3", [`${escapeH(label)}`, `${datos.length}`, `${avg}`, `${mostrarClase?'<th>Actividad · grupo</th>':''}`, `${datos.map(r=>SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#fragmento-4", [`${escapeH(r.matricula)}`, `${escapeH(r.alumno)}`, `${detalleEstudiante(r)?`<div class="sub">${escapeH(detalleEstudiante(r))}</div>`:''}`, `${mostrarClase?`<td>${escapeH(clase(r))}</td>`:''}`, `${escapeH(r.revision_calificacion||(r.calificacion??'—'))}`, `${escapeH(r.faltas??'—')}`, `${escapeH(r.estado)}`, `${escapeH(r.folio_credito?`${r.numero_credito} · ${r.folio_credito}`:'—')}`])).join('')}`]);
   }).join('')}`]);
 }).join('');
 el('reporte-resultado').innerHTML=SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#mostrarReporteConfigurado-1", [`${filas.length}`, `${new Set(filas.map(x=>x.folio_credito).filter(Boolean)).size}`, `${dims.map(d=>REP_DIMS[d]).join(' + ')}`, `${escapeH(Object.entries(filtros).filter(([,v])=>v).map(([k,v])=>k+': '+v).join(' · ')||'Ninguno')}`, `${secciones||SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#mostrarReporteConfigurado-2", [])}`]);
 el('reporte-config-modal').close();
 el('btn-reporte-xlsx').disabled=!filas.length;
 el('btn-reporte-csv').disabled=!filas.length;
 el('btn-reporte-imprimir').disabled=!filas.length;
 el('btn-reporte-archivar').disabled=!filas.length;
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderReports()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/reportes/reportes-personalizados.js
 * MENÚ: jefatura -> «Reportes del periodo» (clave reportes-vivo). reportes configurables; abrirConfiguracionReporte / mostrarReporteConfigurado.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > SUPERVISIÓN > Reportes del periodo [reportes-vivo] | renderReports
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | JEFATURA > SUPERVISIÓN > REPORTES DEL PERIODO. Encabezado y panel dinámicos aquí; configuración en abrirConfiguracionReporte, resultados en mostrarReporteConfigurado, modal fijo #reporte-config-modal en index.html. Estilos en css/reportes.css. */
// GUÍA: Prepara la presentación de reportes. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderReports(){
 setHeading('Reportes del Departamento','Indicadores y reportes','Elige uno o varios criterios y filtra los datos antes de generar, descargar o imprimir el reporte.');
 const [resumen,filas]=await Promise.all([api('/api/jefe/resumen'),api('/api/jefe/reportes/datos')]);
 reporteDataset=Array.isArray(filas)?filas:[];reporteFiltrado=[];
 el('page-body').innerHTML=metrics([['Estudiantes',resumen.alumnos??0],['Grupos',resumen.grupos??0],['Inscripciones',resumen.inscripciones??0],['Pendientes',resumen.pendientes??0],['Constancias',resumen.constancias??0]])+
 SGCCVistaHTML.render("vistas/jefatura/reportes/reportes-personalizados#renderReports-1", []);
 el('btn-reporte-config').onclick=abrirConfiguracionReporte;
 el('btn-reporte-actualizar').onclick=()=>navigate('reportes-vivo');
 el('btn-reporte-xlsx').onclick=()=>downloadXLSX(reporteFiltrado,REP_COLUMNS,'sgcc_reporte_personalizado');
 el('btn-reporte-csv').onclick=()=>downloadCSV(reporteFiltrado,REP_COLUMNS,'sgcc_reporte_personalizado');
 el('btn-reporte-imprimir').onclick=()=>window.print();
 el('btn-reporte-archivar').onclick=()=>archiveReport(resumen,reporteFiltrado);
 // El modal solo se abre al pulsar 'Elegir tipo de reporte'.
}

// GUÍA: Auxiliar de iniciar reportes personalizados: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Conecta eventos del navegador con acciones.
function iniciarReportesPersonalizados(){
 const modal=el('reporte-config-modal');if(!modal)return;
 el('reporte-config-cerrar').addEventListener('click',()=>modal.close());
 el('reporte-config-cancelar').addEventListener('click',()=>modal.close());
 el('reporte-config-form').addEventListener('submit',ev=>{
  ev.preventDefault();try{mostrarReporteConfigurado();}catch(error){notify(error.message,true);}
 });
}
SGCCVistaHTML.alListo(iniciarReportesPersonalizados);
