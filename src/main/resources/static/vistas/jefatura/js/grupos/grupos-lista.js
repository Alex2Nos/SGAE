/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de jefatura: grupos lista. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/jefatura/pestanas/plantillas/grupos/grupos-lista.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderGrupos, prioridad, filtrar, cambiar, cambiarEstadoOBorrarGrupo
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   #grupos-secciones .categoria-grupo, tbody tr, #grupos-secciones .grupos-tipo-seccion, .categoria-grupo
 */

/* UI13.16 | MANTENIMIENTO DE ESTA PESTAÑA
 * Estructura, filtros, columnas y etiquetas del formulario: pestanas/grupos/*.html.
 * Colores, espaciados y tamaños: css/grupos.css.
 * Este JS consulta /api, prepara los datos y conecta acciones; no cambiar rutas ni permisos.
 * El HTML dinámico se rellena con SGAEPlantillas; los datos se escapan antes de insertarlos.
 */


/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE grupos-lista.js
 * Archivo: src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - grupos-lista.js | Vista jefatura.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V13.1 — Grupos en lista clasificada por categorías reales de SQL Server.
   Reutiliza openForm, renderGroupStudents, deactivate y los exportadores de Jefatura. */
'use strict';

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderGrupos()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js
 * MENÚ: jefatura -> «Grupos y cupos» (clave grupos). listado y grupos; horario en js/grupos/grupos-horarios.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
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
 const [listado,categoriaHTML,filaHTML]=await Promise.all(['listado','categoria','fila'].map(n=>SGAEPlantillas.cargar('grupos/'+n)));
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
    m?.editable?SGAEIconos.boton('editar','Editar','data-grupo-accion="editar"')+SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-1", []):'',
    SGAEIconos.boton('estudiantes','Ver estudiantes','data-grupo-accion="alumnos"'),
    SGAEIconos.boton('inscribir','Inscripción excepcional (solo si no puede desde el portal)','data-grupo-accion="inscribir"'),
    m?.deletable?SGAEIconos.boton('desactivar','Desactivar grupo (conservar historial)','data-grupo-accion="desactivar"'+(['Activo','Planeacion'].includes(g.estado_grupo)?'':' disabled')):'',
    m?.editable&&inscritos>0?SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-2", []):'',
    m?.hardDeletable?SGAEIconos.boton('eliminar','Eliminar grupo definitivamente','data-grupo-accion="definitivo"','peligro'):''
   ].join('');
   return SGAEPlantillas.rellenar(filaHTML,{buscar:escapeH(buscar),id:Number(g.id),nombre:escapeH(g.nombre_grupo),
    actividad:escapeH(g.actividad),tipo:escapeH(g.tipo_grupo||'Tipo por revisar'),periodo:escapeH(g.periodo),
    docente:escapeH(g.docente_texto||'Sin asignar'),horario:escapeH(g.horario_texto||'Sin horario'),
    detalle:SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-3", [`${inscritos}`, `${max}`, `${Number(g.cupo_maximo??0)}`, `${pct}`, `${pct}`]),estado:SGAEIconos.estatus(g.estado_grupo||'Sin estatus'),acciones});
  }).join('');
  return SGAEPlantillas.rellenar(categoriaHTML,{categoria:escapeH(cat),tipo:escapeH(tipo),cantidad:seccion.length,filas,columna_detalle:"Cupo ocupado"});
 }).join('');
 return SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-4", [`${escapeH(tipo)}`, `${escapeH(titulo)}`, `${porTipo.length}`, `${contenido||SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#fragmento-5", [])}`]);
 }).join('');
 el('page-body').innerHTML=SGAEPlantillas.rellenar(listado,{
  categorias:categorias.map(c=>SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-lista#html-local-1", [`${escapeH(c)}`, `${escapeH(c)}`])).join(''),contador:rows.length,
  vacio:rows.length?'':'<div class="empty">No hay grupos registrados.</div>',secciones,
  leyenda:SGAEIconos.leyenda(['editar','estudiantes','inscribir',['desactivar','Desactivar (conservar historial)'],['eliminar','Eliminar definitivamente']])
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
 const f=globalThis.SGAEPaginas?.filtro('jefatura','grupos')||{};globalThis.SGAEPaginas?.seleccionar(seleccion,f.cat);globalThis.SGAEPaginas?.seleccionar(seleccionTipo,f.tipo);
 buscar.addEventListener('input',filtrar);const cambiar=()=>globalThis.SGAEPaginas?.filtrar('jefatura','grupos',seleccion.value,seleccionTipo.value)||filtrar();seleccion.addEventListener('change',cambiar);seleccionTipo.addEventListener('change',cambiar);if(globalThis.SGAEPaginas)filtrar();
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
  {name:'estado_grupo',label:'Estado'}],'sgae_grupos_categorias'));
}

/** UI8: botones independientes. No reutilizar eliminarRegistro: ese flujo puede
 * convertir un DELETE fallido en una baja lógica, y aquí eso no debe ocurrir. */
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


