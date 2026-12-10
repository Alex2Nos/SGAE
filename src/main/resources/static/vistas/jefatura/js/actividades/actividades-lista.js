/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/jefatura/js/actividades/actividades-lista.js
 * PARA QUÉ SIRVE: Acciones de jefatura: actividades lista. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L65–69 | Función categoriaActividad | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: item | llamadas: (state.refCache.categorias||[]).find, String, refLabel, String(catalogo || item.nombre_categoria || item.categoria || 'Sin categoría').trim | controles/rutas:
 * L73–75 | Función estadoActividad | Comprueba una condición que otras funciones utilizan. | Entradas: item | llamadas: String | controles/rutas:
 * L80–95 | Función filaActividad | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: item, meta, columnas, plantilla | llamadas: Number, String, String(item.tipo_actividad || '').trim, estadoActividad, [nombre,tipo,estado,categoriaActividad(item),item.descripcion_actividad||''].join(' ').toLocaleLowerCase, [nombre,tipo,estado,categoriaActividad(item),item.descripcion_actividad||''].join, categoriaActividad, SGAEPlantillas.rellenar, escapeH, SGAEIconos.boton | controles/rutas:
 * L111–170 | Función renderActividades | Prepara o actualiza lo que se muestra en pantalla. | Entradas: | llamadas: findMeta, setHeading, api, columns, Promise.all, preloadReferences, loadReference('categorias').catch, loadReference, [...new Set(rows.map(categoriaActividad))].sort, rows.map, a.localeCompare, tipos.map | controles/rutas: /api/jefe/datos/actividades, #result-table .actividades-tipo, tr[data-actividad-id], [data-contador-tipo]
 * L116 | Ruta /api/jefe/datos/actividades | Solicitud al servidor; mantenga los nombres y datos acordados.
 * L139–159 | Función aplicarFiltros | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: el('actividad-buscar').value.trim().toLocaleLowerCase, el('actividad-buscar').value.trim, el, document.querySelectorAll('#result-table .actividades-tipo').forEach, document.querySelectorAll, section.querySelectorAll('tr[data-actividad-id]').forEach, section.querySelectorAll, (tr.dataset.buscar||'').includes, rows.find, Number, visibles.push, section.querySelector | controles/rutas: #result-table .actividades-tipo, tr[data-actividad-id], [data-contador-tipo]
 * L144 | Control #result-table .actividades-tipo | Localiza este elemento en el documento HTML.
 * L147 | Control tr[data-actividad-id] | Localiza este elemento en el documento HTML.
 * L154 | Control [data-contador-tipo] | Localiza este elemento en el documento HTML.
 */

/* UI13.16 | MANTENIMIENTO DE ESTA PESTAÑA
 * Estructura, filtros, columnas y etiquetas del formulario: pestanas/actividades/*.html.
 * Colores, espaciados y tamaños: css/actividades.css.
 * Este JS consulta /api, prepara los datos y conecta acciones; no cambiar rutas ni permisos.
 * El HTML dinámico se rellena con SGAEPlantillas; los datos se escapan antes de insertarlos.
 */


/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/actividades/actividades-lista.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE actividades-lista.js
 * Archivo: src/main/resources/static/vistas/jefatura/js/actividades/actividades-lista.js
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
 * SGAE - actividades-lista.js | Vista jefatura.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE · Jefatura / Actividades: lista por categorías de la base configurada (SGCC_BD por defecto).
 * CRUD delegado a jefe.js (openForm, eliminarRegistro).
 * Horarios y lugares se administran por grupo, no se duplican en actividad.
 * Se mantienen las políticas de permisos y validaciones del servidor.
 */
'use strict';


// GUÍA: Auxiliar de categoria actividad: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: item.
function categoriaActividad(item) {
 const registro=(state.refCache.categorias||[]).find(c=>String(c.id)===String(item.id_categoria));
 const catalogo=registro?.nombre_categoria || registro?.nombre || refLabel('categorias',item.id_categoria);
 return String(catalogo || item.nombre_categoria || item.categoria || 'Sin categoría').trim() || 'Sin categoría';
}

// GUÍA: Comprobación de estado actividad. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: item.
function estadoActividad(item) {
 return String(item.estado_publicacion || item.estado_actividad || 'Sin definir');
}

// GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
// Llama a: rellenar, boton.
// Entradas: item, meta, columnas, plantilla.
function filaActividad(item, meta, columnas, plantilla) {
 const id=Number(item.id);
 const nombre=String(item.nombre_actividad || '(Sin nombre)');
 const tipo=String(item.tipo_actividad || '').trim();
 const estado=estadoActividad(item);
 const creditos=item.creditos ?? item.creditos_complementarios;
 const buscar=[nombre,tipo,estado,categoriaActividad(item),item.descripcion_actividad||''].join(' ').toLocaleLowerCase('es');
 // UI13.16: la estructura está en pestanas/actividades/fila.html; datos escapados aquí.
 return SGAEPlantillas.rellenar(plantilla,{
  id, buscar:escapeH(buscar),estado:escapeH(estado),nombre:escapeH(nombre),
  subtipo:tipo?`<span class="actividad-subtipo">${escapeH(tipo)}</span>`:'',
  creditos:creditos===null||creditos===undefined||creditos===''?'—':escapeH(creditos),
  editar:meta?.editable?SGAEIconos.boton('editar','Editar',`data-act="edit" data-id="${id}"`):'',
  eliminar:meta?.deletable||meta?.hardDeletable?SGAEIconos.boton('eliminar','Eliminar',`data-act="remove" data-id="${id}"`,'peligro'):''
 });
}

/** Construye una tabla por categoría existente, conservando todas las acciones CRUD. */

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderActividades()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/actividades/actividades-lista.js
 * MENÚ: jefatura -> «Actividades» (clave actividades). tarjetas, filtros y listado de actividades; formulario reutiliza 08-open-form.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/* UI13.20 | JEFATURA > OFERTA > ACTIVIDADES. El título y botón Nueva actividad se ajustan aquí; filtros en pestanas/actividades/listado.html, recuadro de categoría en categoria.html, filas en fila.html, registro en formulario.html. Diseño: css/actividades.css. El horario y lugar pertenecen al grupo, no a esta pantalla. */
// GUÍA: Prepara la presentación de actividades. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderActividades(){
 const m=findMeta('actividades');
 // UI13.14: el catálogo contiene todas las categorías, no únicamente las académicas.
 setHeading('Actividades','Catálogo de actividades',
   'Lista por categorías. Eliminar borra la actividad; si tiene grupos o inscripciones, se desactiva y conserva su historial.');
 const rows=await api('/api/jefe/datos/actividades');
 state.rows=rows;state.displayRows=rows;
 const cols=columns(rows,m?.fields||[],'actividades');
 state.cols=cols;
 // Categorías provienen del catálogo real; no inventamos tipos locales.
 await Promise.all([preloadReferences(cols),loadReference('categorias').catch(()=>[])]);
 const tipos=[...new Set(rows.map(categoriaActividad))].sort((a,b)=>a.localeCompare(b,'es'));
 const agrupadas=new Map(tipos.map(cat=>[cat,rows.filter(r=>categoriaActividad(r)===cat)
     .sort((a,b)=>String(a.nombre_actividad||'').localeCompare(String(b.nombre_actividad||''),'es'))]));
 // UI13.16: HTML de filtros, tablas y filas separado del código que consulta y filtra.
 const [listado, categoriaHTML, filaHTML]=await Promise.all(['listado','categoria','fila'].map(n=>SGAEPlantillas.cargar('actividades/'+n)));
 const secciones=rows.length?tipos.map(cat=>SGAEPlantillas.rellenar(categoriaHTML,{
  categoria:escapeH(cat),cantidad:agrupadas.get(cat).length,
  filas:agrupadas.get(cat).map(r=>filaActividad(r,m,cols,filaHTML)).join('')
 })).join(''):'<div class="empty">No hay actividades registradas.</div>';
 el('page-body').innerHTML=SGAEPlantillas.rellenar(listado,{
  categorias:tipos.map(t=>`<option value="${escapeH(t)}">${escapeH(t)}</option>`).join(''),
  estados:[...new Set(rows.map(estadoActividad))].sort((a,b)=>a.localeCompare(b,'es')).map(e=>`<option value="${escapeH(e)}">${escapeH(e)}</option>`).join(''),
  contador:rows.length,secciones,leyenda:SGAEIconos.leyenda(['editar','eliminar'])
 });
 // GUÍA: Auxiliar de aplicar filtros: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: #result-table .actividades-tipo, tr[data-actividad-id], [data-contador-tipo].
 const   
aplicarFiltros=()=>{
   const consulta=el('actividad-buscar').value.trim().toLocaleLowerCase('es');
   const categoria=el('actividad-tipo').value;
   const estado=el('actividad-estado').value;
   const visibles=[];
   document.querySelectorAll('#result-table .actividades-tipo').forEach(section=>{
     const tipo=section.dataset.tipo;
     let cantidad=0;
     section.querySelectorAll('tr[data-actividad-id]').forEach(tr=>{
       const visible=(!consulta||(tr.dataset.buscar||'').includes(consulta))&&
             (!categoria||categoria===tipo)&&(!estado||estado===tr.dataset.estado);
       tr.hidden=!visible;
       if(visible){cantidad++; const item=rows.find(x=>Number(x.id)===Number(tr.dataset.actividadId));if(item)visibles.push(item);}
     });
     section.hidden=cantidad===0;
     section.querySelector('[data-contador-tipo]').textContent=cantidad+' actividad(es)';
   });
   state.displayRows=visibles;
   el('actividades-counter').textContent=`${visibles.length} de ${rows.length} actividades`;
   const sinResultados=el('actividades-vacio');if(sinResultados)sinResultados.hidden=visibles.length>0;
 };
 for(const id of ['actividad-buscar','actividad-tipo','actividad-estado']){
   el(id).addEventListener(id==='actividad-buscar'?'input':'change',id==='actividad-tipo'?()=>window.SGAEPaginas?.filtrar('jefatura','actividades',el(id).value)||aplicarFiltros():aplicarFiltros);
 }
 const aviso=document.createElement('div');aviso.id='actividades-vacio';aviso.className='empty';aviso.textContent='Ninguna actividad coincide con los filtros.';
 aviso.hidden=true;el('result-table').append(aviso);
 if(m?.editable)button('+ Nueva actividad','primary',()=>openForm('actividades'));
 button('Actualizar','line',()=>navigate('actividades'));
 button('Exportar Excel','line',()=>downloadXLSX(state.displayRows,state.cols,'sgae_actividades'));
 button('Exportar CSV','line',()=>downloadCSV(state.displayRows,state.cols,'sgae_actividades'));
 const f=window.SGAEPaginas?.filtro('jefatura','actividades')||{};window.SGAEPaginas?.seleccionar(el('actividad-tipo'),f.cat);aplicarFiltros();
}
