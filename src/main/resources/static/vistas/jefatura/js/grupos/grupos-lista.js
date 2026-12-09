/*
 * GUÍA SGCC UI13.39 | Presenta grupos separados por tipo y categoría, filtros, ocupación y acciones. El HTML de filas y categorías se comparte con Horarios y lugares; las operaciones de cambio de estado deben pasar por la API.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderGrupos, prioridad, filtrar, cambiar, cambiarEstadoOBorrarGrupo.
 * Segmentos API: /api/jefe/grupos/clasificados, /api/jefe/datos/grupos/${id}.
 */

/* UI13.16 | MANTENIMIENTO DE ESTA PESTAÑA
 * Estructura, filtros, columnas y etiquetas del formulario: pestanas/grupos/*.html.
 * Colores, espaciados y tamaños: css/grupos.css.
 * Este JS consulta /api, prepara los datos y conecta acciones; no cambiar rutas ni permisos.
 * El HTML dinámico se rellena con SGCCPlantillas; los datos se escapan antes de insertarlos.
 */


/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE grupos-lista.js
 * Archivo: src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js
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
 * SGCC - grupos-lista.js | Vista jefatura.
 * Depende de: DOM + fetch/API SGCC.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGCC V13.1 — Grupos en lista clasificada por categorías reales de SQL Server.
   Reutiliza openForm, renderGroupStudents, deactivate y los exportadores de Jefatura. */
'use strict';

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderGrupos()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js
 * MENÚ: jefatura -> «Grupos y cupos» (clave grupos). listado y grupos; horario en js/grupos/grupos-horarios.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Grupos y cupos [grupos] | renderGrupos
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
/* UI13.20 | JEFATURA > OFERTA > GRUPOS Y CUPOS. Título y botones principales aquí; tabla y buscadores en pestanas/grupos/{listado,categoria,fila}.html; registro en formulario.html; controles de horario en grupos-horarios.js, cupos y selector de lugar en catalogos-comunes/08-open-form.js. Diseño: css/grupos.css. */
// GUÍA: Presenta los grupos y sus cupos separados por tipo y categoría; conserva sus acciones y filtros.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderGrupos(){
 state.grupoEstudiantesToken=(state.grupoEstudiantesToken||0)+1;
 const m=findMeta('grupos');
 setHeading('Grupos y cupos','Catálogo por tipo y categoría','Extraescolares y selectivos separados por categoría;  los cupos se calculan con las inscripciones vigentes.');
 const rows=await api('/api/jefe/grupos/clasificados');
 state.rows=rows; state.displayRows=rows;
 const ordenCategoria=['Deportiva','Cultural','Cívica','Académica'];
 // GUÍA: Auxiliar de prioridad: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: c.
 const prioridad=c=>ordenCategoria.includes(c)?ordenCategoria.indexOf(c):ordenCategoria.length;
 const categorias=[...new Set(rows.map(x=>x.categoria||'Sin categoría'))].sort((a,b)=>prioridad(a)-prioridad(b)||a.localeCompare(b,'es'));
 // UI13.25: tipo primero, categoría después; todos visibles por defecto.
 const tipos=['Extraescolar','Selectivo',...new Set(rows.map(g=>g.tipo_grupo||'Tipo por revisar').filter(t=>!['Extraescolar','Selectivo'].includes(t)))];
 // UI13.16: HTML de filtros, categorías y filas en pestanas/grupos; las operaciones siguen aquí.
 const [listado,categoriaHTML,filaHTML]=await Promise.all(['listado','categoria','fila'].map(n=>SGCCPlantillas.cargar('grupos/'+n)));
 const secciones=tipos.map(tipo=>{
 const porTipo=rows.filter(g=>(g.tipo_grupo||'Tipo por revisar')===tipo);
 const titulo=tipo==='Extraescolar'?'Extraescolares':tipo==='Selectivo'?'Selectivos':tipo;
 const contenido=categorias.map(cat=>{
  const seccion=porTipo.filter(g=>(g.categoria||'Sin categoría')===cat);
  if(!seccion.length)return '';
  const filas=seccion.map(g=>{
   const max=Number(g.cupo_liberado??g.cupo_maximo??0), inscritos=Number(g.inscritos??0);
   const pct=max>0?Math.min(100,Math.round(100*inscritos/max)):0;
   const buscar=[cat,g.nombre_grupo,g.actividad,g.docente_texto,g.horario_texto,g.periodo,g.estado_grupo,g.tipo_grupo].join(' ').toLocaleLowerCase('es');
   const acciones=[
    m?.editable?SGCCIconos.boton('editar','Editar','data-grupo-accion="editar"')+SGCCVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-1", []):'',
    SGCCIconos.boton('estudiantes','Ver estudiantes','data-grupo-accion="alumnos"'),
    SGCCIconos.boton('inscribir','Inscripción excepcional (solo si no puede desde el portal)','data-grupo-accion="inscribir"'),
    m?.deletable?SGCCIconos.boton('desactivar','Desactivar grupo (conservar historial)','data-grupo-accion="desactivar"'+(['Activo','Planeacion'].includes(g.estado_grupo)?'':' disabled')):'',
    m?.editable&&inscritos>0?SGCCVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-2", []):'',
    m?.hardDeletable?SGCCIconos.boton('eliminar','Eliminar grupo definitivamente','data-grupo-accion="definitivo"','peligro'):''
   ].join('');
   return SGCCPlantillas.rellenar(filaHTML,{buscar:escapeH(buscar),id:Number(g.id),nombre:escapeH(g.nombre_grupo),
    actividad:escapeH(g.actividad),tipo:escapeH(g.tipo_grupo||'Tipo por revisar'),periodo:escapeH(g.periodo),
    docente:escapeH(g.docente_texto||'Sin asignar'),horario:escapeH(g.horario_texto||'Sin horario'),
    detalle:SGCCVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-3", [`${inscritos}`, `${max}`, `${Number(g.cupo_maximo??0)}`, `${pct}`, `${pct}`]),estado:SGCCIconos.estatus(g.estado_grupo||'Sin estatus'),acciones});
  }).join('');
  return SGCCPlantillas.rellenar(categoriaHTML,{categoria:escapeH(cat),tipo:escapeH(tipo),cantidad:seccion.length,filas,columna_detalle:"Cupo ocupado"});
 }).join('');
 return SGCCVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-4", [`${escapeH(tipo)}`, `${escapeH(titulo)}`, `${porTipo.length}`, `${contenido||SGCCVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-5", [])}`]);
 }).join('');
 el('page-body').innerHTML=SGCCPlantillas.rellenar(listado,{
  categorias:categorias.map(c=>`<option value="${escapeH(c)}">${escapeH(c)}</option>`).join(''),contador:rows.length,
  vacio:rows.length?'':'<div class="empty">No hay grupos registrados.</div>',secciones,
  leyenda:SGCCIconos.leyenda(['editar','estudiantes','inscribir',['desactivar','Desactivar (conservar historial)'],['eliminar','Eliminar definitivamente']])
 });
 const buscar=el('grupos-buscar'),seleccion=el('grupos-categoria'),seleccionTipo=el('grupos-tipo');
 // GUÍA: Aplica criterios de selección al conjunto de datos o elementos del módulo. Comprueba qué criterios utiliza antes de cambiarlo.
 // Busca elementos: #grupos-secciones .categoria-grupo, tbody tr, #grupos-secciones .grupos-tipo-seccion, .categoria-grupo.
 const   
filtrar=()=>{
   const q=buscar.value.trim().toLocaleLowerCase('es');const cat=seleccion.value;const tipo=seleccionTipo.value;let n=0;
   document.querySelectorAll('#grupos-secciones .categoria-grupo').forEach(sec=>{
     const showCat=(!cat||sec.dataset.categoria===cat)&&(!tipo||sec.dataset.tipo===tipo);let visible=0;
     sec.querySelectorAll('tbody tr').forEach(tr=>{const show=showCat&&(!q||tr.dataset.grupoSearch.includes(q));tr.hidden=!show;if(show){visible++;n++;}});
     sec.hidden=visible===0;
   });
   document.querySelectorAll('#grupos-secciones .grupos-tipo-seccion').forEach(sec=>{sec.hidden=(!!tipo&&sec.dataset.tipo!==tipo)||((!!q||!!cat)&&!Array.from(sec.querySelectorAll('.categoria-grupo')).some(c=>!c.hidden));});
   el('grupos-resultado').textContent=`${n} de ${rows.length} grupos`;
 };
 const f=globalThis.SGCCPaginas?.filtro('jefatura','grupos')||{};globalThis.SGCCPaginas?.seleccionar(seleccion,f.cat);globalThis.SGCCPaginas?.seleccionar(seleccionTipo,f.tipo);
 buscar.addEventListener('input',filtrar);const cambiar=()=>globalThis.SGCCPaginas?.filtrar('jefatura','grupos',seleccion.value,seleccionTipo.value)||filtrar();seleccion.addEventListener('change',cambiar);seleccionTipo.addEventListener('change',cambiar);if(globalThis.SGCCPaginas)filtrar();
 // UI9: esperar cada acción y mostrar cualquier error de API o renderizado, en vez de dejar un botón aparentemente muerto.
 el('grupos-secciones').addEventListener('click',async ev=>{
   const btn=ev.target.closest('[data-grupo-accion]');if(!btn||btn.disabled)return;
   const tr=btn.closest('tr');const id=Number(tr.dataset.id);const grupo=rows.find(r=>Number(r.id)===id);
   if(!grupo)return;
   try{switch(btn.dataset.grupoAccion){
     case 'editar':await openForm('grupos',id);break;
     case 'cupos':await openForm('grupos',id,{soloCupos:true});break;
     case 'alumnos':await renderGroupStudents(id,grupo?.nombre_grupo||'');break;
     case 'inscribir':await openForm('inscripciones',null,{id_grupo:id});break;
     case 'desactivar':await cambiarEstadoOBorrarGrupo(grupo,false);break;
     case 'definitivo':await cambiarEstadoOBorrarGrupo(grupo,true);break;
     case 'bajas':await renderGroupStudents(id,grupo.nombre_grupo||'');break;
   }}catch(error){notify(error.message||'No se pudo completar la acción.',true);}
 });
 if(m?.editable)button('+ Nuevo grupo','primary',()=>openForm('grupos'));
 button('Inscripciones del periodo','line',()=>renderInscripcionesDelPeriodo().catch(error=>notify(error.message,true)));
 button('Actualizar','line',()=>navigate('grupos'));
 button('Exportar Excel','line',()=>downloadXLSX(rows,[
  {name:'categoria',label:'Categoría'},{name:'nombre_grupo',label:'Grupo'},{name:'actividad',label:'Actividad'},
  {name:'periodo',label:'Periodo'},{name:'docente_texto',label:'Docente'},
  {name:'tipo_grupo',label:'Tipo'},{name:'inscritos',label:'Inscritos'},{name:'cupo_maximo',label:'Capacidad total'},{name:'cupo_liberado',label:'Cupo liberado (vacío = capacidad total)'},
  {name:'estado_grupo',label:'Estado'}],'sgcc_grupos_categorias'));
}

/** UI8: botones independientes. No reutilizar eliminarRegistro: ese flujo puede
 * convertir un DELETE fallido en una baja lógica, y aquí eso no debe ocurrir. */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > OFERTA > Grupos y cupos [grupos] | cambiarEstadoOBorrarGrupo
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Comprueba permisos del recurso y estado del grupo; solicita confirmación distinta para desactivar o eliminar definitivamente, y envía DELETE con el identificador.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos/grupos/${id}.
// Entradas: grupo, definitivo.
async function cambiarEstadoOBorrarGrupo(grupo, definitivo){
 if(!grupo||state.busy)return;
 const meta=findMeta('grupos');
 if(definitivo?!meta?.hardDeletable:!meta?.deletable)return;
 if(!definitivo&&!['Activo','Planeacion'].includes(grupo.estado_grupo))return;
 const id=Number(grupo.id);
 if(!Number.isSafeInteger(id)||id<=0)return;
 const nombre=`${grupo.actividad} — ${grupo.nombre_grupo} (${grupo.periodo})`;
 if(definitivo){
  if(prompt(`Eliminar definitivamente «${nombre}» (#${id}).\nEsta operación no se puede deshacer. Si hay historial relacionado, se rechazará sin desactivar el grupo.\nEscribe ELIMINAR para confirmar:`)!=='ELIMINAR')return;
 }else if(!confirm(`¿Desactivar «${nombre}»?\nSe conservarán sus datos e historial. No se permitirán nuevas inscripciones.`))return;
 state.busy=true;
 try{
  const resultado=await api(`/api/jefe/datos/grupos/${id}${definitivo?'/definitivo':''}`,definitivo?
   {method:'DELETE',body:JSON.stringify({confirmacion:'ELIMINAR',id:String(id)})}:{method:'DELETE'});
  state.refCache={};
  try{await navigate('grupos');}catch(e){notify((resultado?.mensaje||'Operación realizada.')+' Pulsa Actualizar para recargar.',true);return;}
  notify(resultado?.mensaje||(definitivo?'Grupo eliminado definitivamente.':'Grupo desactivado. Historial conservado.'));
 }catch(e){notify(e.message+(definitivo?' No se solicitó la desactivación.':''),true);}
 finally{state.busy=false;}
}


