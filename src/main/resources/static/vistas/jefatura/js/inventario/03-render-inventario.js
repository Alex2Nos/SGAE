/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de jefatura: 03 render inventario. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/jefatura/pestanas/plantillas/inventario/03-render-inventario.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   paginaSolicitudesInventario, renderInventario, chipEstado, paginador, abrirVentana, errorVentana
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   [data-inv-pagina], .inventario-seccion, tbody tr, [data-devolver]
 *   [data-conf-devolucion], [data-rech-devolucion], [data-sol-autorizar], [data-sol-rechazar]
 */

/* SGAE V20.30.6 | Hallazgos: G05, H08 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';


/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderInventario()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/inventario/03-render-inventario.js
 * MENÚ: jefatura -> «Inventario / Artículos» (clave inventario). tablas y filtros; préstamos/devoluciones: 04-open-prestamo-form.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// G05: paginar la presentación conservando el total y las acciones sobre cada solicitud.
// GUÍA: Auxiliar de pagina solicitudes inventario: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: filas, pagina, tamano=50.
function paginaSolicitudesInventario(filas,pagina,tamano=50){
 const paginas=Math.max(1,Math.ceil(filas.length/tamano));
 const actual=Math.max(0,Math.min(paginas-1,Number.isInteger(pagina)?pagina:0));
 return {filas:filas.slice(actual*tamano,(actual+1)*tamano),actual,paginas};
}
// K09: descartar respuestas tardías de otra página o pestaña.
let secuenciaInventario=0;
/* UI13.20 | JEFATURA > INVENTARIO / ARTÍCULOS. Recuadros, categorías, botones y tablas dinámicas se construyen en este archivo. Modal de préstamos en 04-open-prestamo-form.js; estilos locales en css/vistas.css y compartidos. No cambiar cantidades o estados técnicos al editar etiquetas. */
// GUÍA: Prepara la presentación de inventario. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderInventario(){
 const solicitud=++secuenciaInventario;
 setHeading('Inventario / Artículos','Vestuario, ajedrez y préstamos',
   'Disponibles, prestadas y faltantes por sección; solicitudes de los docentes y devoluciones completas o parciales.');
 const m=findMeta('inventario');
 const [items, movimientosResult, detallesResult, prestamosResult, solicitudesResult, devolucionesResult, estadoBase]=await Promise.all([
   api('/api/jefe/datos/inventario'),
   api('/api/jefe/datos/movimientos').then(data=>({data})).catch(error=>({data:[],error})),
   api('/api/jefe/inventario/detalles').then(data=>({data})).catch(error=>({error})),
   api('/api/jefe/inventario/prestamos').then(data=>({data})).catch(error=>({error})),
   api('/api/jefe/inventario/solicitudes').then(data=>({data})).catch(error=>({error})),
   api('/api/jefe/inventario/devoluciones-solicitadas').then(data=>({data})).catch(error=>({error})),
   api('/api/jefe/inventario/estado').catch(()=>null)
 ]);
 if(solicitud!==secuenciaInventario||state.page!=='inventario')return;
 const errorMigracion=detallesResult.error||prestamosResult.error||solicitudesResult.error;
 const detallePorId=new Map((detallesResult.data||[]).map(d=>[String(d.id_articulo),d]));
 const rows=items.map(a=>({...a,tipo_articulo:'Otro',...detallePorId.get(String(a.id))}));
 const prestamos=prestamosResult.data||[];
 const solicitudes=solicitudesResult.data||[];
 const devolucionesSolicitadas=devolucionesResult.data||[];
 state.rows=rows;state.displayRows=rows;state.invPrestamos=prestamos;state.invSolicitudes=solicitudes;state.invDevolucionesSolicitadas=devolucionesSolicitadas;
 const cols=columns(rows,m?.fields,'inventario');state.cols=cols;
 // Secciones: Vestuario, Tableros, una por cada tipo escrito por el usuario y «Otros artículos».
 const escritos=[...new Set(rows.filter(r=>String(r.tipo_articulo||'Otro')==='Otro'&&r.tipo_otro).map(r=>r.tipo_otro))].sort((a,b)=>a.localeCompare(b,'es'));
 const secciones=[...INV_SECCIONES_FIJAS,...escritos.map(t=>['otro:'+t,t]),['Otro','Otros artículos']];
 const inventarioHTML=secciones.map(([clave,titulo])=>{
  const subset=rows.filter(r=>invSeccion(r)===clave);
  if(!subset.length&&(clave.startsWith('otro:')||(clave==='Otro'&&rows.length)))return '';
  return SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#fragmento-1", [`${escapeH(clave)}`, `${escapeH(titulo)}`, `${subset.length}`, `${invTablaHTML(subset,m)}`]);
 }).join('');
 const pendientes=solicitudes.filter(s=>s.estado_solicitud==='Pendiente');
 const esc=escapeH;
 // GUÍA: Auxiliar de chip estado: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: e.
 const   
chipEstado=e=>({'Prestado':'chip-info','Devolución parcial':'chip-aviso','Cerrado con faltante':'chip-alerta','Devuelto':'chip-ok',
   'Pendiente':'chip-aviso','Autorizada':'chip-ok','Rechazada':'chip-gris','Cancelada':'chip-gris'}[e]||'chip-gris');
 const paginaPrestamo=paginaSolicitudesInventario(solicitudes,state.invPaginaPrestamo);
 const paginaDevolucion=paginaSolicitudesInventario(devolucionesSolicitadas,state.invPaginaDevolucion);
 state.invPaginaPrestamo=paginaPrestamo.actual;state.invPaginaDevolucion=paginaDevolucion.actual;
 // GUÍA: Auxiliar de paginador: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
 // Entradas: p, t.
 const paginador=(p,t)=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#paginador-1", [`${t}`, `${p.actual-1}`, `${p.actual===0?'disabled':''}`, `${p.actual+1}`, `${p.paginas}`, `${t}`, `${p.actual+1}`, `${p.actual+1>=p.paginas?'disabled':''}`]);
 const solicitudesHTML=solicitudes.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-1", [`${paginaPrestamo.filas.map(x=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#fragmento-2", [`${esc(x.docente)}`, `${esc(fechaSoloDia(x.fecha_solicitud))}`, `${esc(x.nombre_articulo)}`, `${esc(x.motivo||'')}`, `${esc(x.cantidad)}`, `${esc(Number(x.existencia)||0)}`, `${esc(fechaSoloDia(x.fecha_prevista)||'—')}`, `${chipEstado(x.estado_solicitud)}`, `${esc(x.estado_solicitud)}`, `${x.respuesta?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-1", [`${esc(x.respuesta)}`]):''}`, `${x.estado_solicitud==='Pendiente'?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-2", [`${SGAEIconos.boton('autorizar','Autorizar',`data-sol-autorizar="${Number(x.id)}"`,'activar')}`, `${SGAEIconos.boton('rechazar','Rechazar',`data-sol-rechazar="${Number(x.id)}"`,'peligro')}`]):'—'}`])).join('')}`, `${SGAEIconos.leyenda(['autorizar','rechazar'])}`])
   :SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-2", []);
 const pendientesDevolucion=devolucionesSolicitadas.filter(x=>x.estado_solicitud==='Pendiente');
 const devolucionesHTML=devolucionesSolicitadas.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-3", [`${paginaDevolucion.filas.map(x=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#fragmento-3", [`${esc(x.docente)}`, `${esc(x.nombre_articulo)}`, `${x.observaciones?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-3", [`${esc(x.observaciones)}`]):''}`, `${esc(x.cantidad)}`, `${esc(x.pendiente_real)}`, `${chipEstado(x.estado_solicitud)}`, `${esc(x.estado_solicitud)}`, `${x.respuesta?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-4", [`${esc(x.respuesta)}`]):''}`, `${x.estado_solicitud==='Pendiente'?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-5", [`${SGAEIconos.boton('devolver','Confirmar recepción',`data-conf-devolucion="${Number(x.id)}"`,'activar')}`, `${SGAEIconos.boton('rechazar','Rechazar entrega',`data-rech-devolucion="${Number(x.id)}"`,'peligro')}`]):'—'}`])).join('')}`, `${SGAEIconos.leyenda([['devolver','Confirmar recepción'],['rechazar','Rechazar entrega']])}`]):
 SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-4", []);
 const prestamosHTML=prestamos.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-5", [`${prestamos.map(x=>{
      const pend=Number(x.pendiente??(x.estado==='Prestado'?x.cantidad:0))||0;
      const detalle=[Number(x.cantidad_devuelta)?x.cantidad_devuelta+' devuelta(s)':'',Number(x.cantidad_faltante)?x.cantidad_faltante+' faltante(s)':''].filter(Boolean).join(' · ');
      return SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#fragmento-4", [`${esc(x.nombre_articulo)}`, `${esc(x.tipo_otro||x.tipo_tablero||x.tipo_articulo||'')}`, `${esc(x.prestatario)}`, `${esc(fechaSoloDia(x.fecha_prestamo))}`, `${esc(x.dias_transcurridos)}`, `${pend}`, `${esc(x.cantidad)}`, `${detalle?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-6", [`${esc(detalle)}`]):''}`, `${esc(fechaSoloDia(x.fecha_prevista)||'—')}`, `${Number(x.dias_retraso)>0?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-7", [`${esc(x.dias_retraso)}`]):''}`, `${chipEstado(x.estado)}`, `${esc(x.estado)}`, `${pend>0&&!x.fecha_devolucion?SGAEIconos.boton('devolver','Registrar devolución',`data-devolver="${Number(x.id)}"`,'primario'):'—'}`]);}).join('')}`, `${SGAEIconos.leyenda(['devolver'])}`])
   :SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-6", []);
 const movimientos=movimientosResult.data;
 const movCols=movimientos.length?Object.keys(movimientos[0]).filter(k=>!/^id/i.test(k)):[];
 const movRows=movimientos.slice(0,30);
 const totPrest=rows.reduce((a,r)=>a+(Number(r.prestadas)||0),0),totFalt=rows.reduce((a,r)=>a+(Number(r.faltantes)||0),0);
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-7", [`${estadoBase&&estadoBase.actualizado===false?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-8", [`${esc(estadoBase.mensaje||'Falta actualizar la base de datos del inventario.')}`]):''}`, `${errorMigracion?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-9", [`${esc(errorMigracion.message||'')}`]):''}`, `${metrics([['Artículos',rows.length],['Prestadas ahora',totPrest],['Faltantes',totFalt],['Solicitudes pendientes',pendientes.length]])}`, `${pendientes.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-8", [`${pendientes.length}`]):''}`, `${solicitudesHTML}`, `${paginador(paginaPrestamo,"prestamo")}`, `${rows.length}`, `${pendientesDevolucion.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-9", [`${pendientesDevolucion.length}`]):''}`, `${devolucionesResult.error?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-10", [`${esc(devolucionesResult.error.message||'No se pudo consultar la migración V20.10.')}`]):''}`, `${devolucionesHTML}`, `${paginador(paginaDevolucion,"devolucion")}`, `${inventarioHTML}`, `${prestamosHTML}`, `${movimientosResult.error?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-10", [`${esc(movimientosResult.error.message||'Error de consulta')}`]):movRows.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-11", [`${movCols.map(c=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-11", [`${esc(c.replace(/_/g,' '))}`])).join('')}`, `${movRows.map(r=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-12", [`${movCols.map(c=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#html-local-13", [`${displayValue(r[c],{name:c,type:esCampoFecha(c)?'datetime':c==='cantidad'?'int':'text'})}`])).join('')}`])).join('')}`]):'<div class="empty">Sin movimientos registrados.</div>'}`]);
 el('page-body').querySelectorAll('[data-inv-pagina]').forEach(b=>b.addEventListener('click',()=>{
   if(b.disabled)return;
   if(b.dataset.invPagina==='prestamo')state.invPaginaPrestamo=Number(b.dataset.pagina);
   else state.invPaginaDevolucion=Number(b.dataset.pagina);
   renderInventario().catch(e=>console.error('SGAE inventario: no se pudo cambiar de página',e));
 }));
 el('search-rows').addEventListener('input',e=>{
   const q=e.target.value.toLocaleLowerCase('es').trim(); let count=0;
   document.querySelectorAll('.inventario-seccion').forEach(sec=>{
     let n=0;sec.querySelectorAll('tbody tr').forEach(tr=>{const ok=!q||tr.textContent.toLocaleLowerCase('es').includes(q);
       tr.hidden=!ok;if(ok){n++;count++;}});sec.hidden=n===0;
   });state.displayRows=rows.filter(r=>!q||Object.values(r).some(v=>String(v??'').toLocaleLowerCase('es').includes(q)));
   el('row-counter').textContent=`${count} resultados`;
 });
 el('page-body').querySelectorAll('[data-devolver]').forEach(b=>b.addEventListener('click',()=>abrirDevolucion(Number(b.dataset.devolver))));
 el('page-body').querySelectorAll('[data-conf-devolucion]').forEach(b=>b.addEventListener('click',()=>abrirSolicitudDevolucion(Number(b.dataset.confDevolucion),'confirmar')));
 el('page-body').querySelectorAll('[data-rech-devolucion]').forEach(b=>b.addEventListener('click',()=>abrirSolicitudDevolucion(Number(b.dataset.rechDevolucion),'rechazar')));
 el('page-body').querySelectorAll('[data-sol-autorizar]').forEach(b=>b.addEventListener('click',()=>abrirSolicitud(Number(b.dataset.solAutorizar),'autorizar')));
 el('page-body').querySelectorAll('[data-sol-rechazar]').forEach(b=>b.addEventListener('click',()=>abrirSolicitud(Number(b.dataset.solRechazar),'rechazar')));
 button('+ Registrar movimiento','primary',()=>openForm('movimientos'));
 if(m?.editable)button('+ Nuevo artículo','line',()=>openForm('inventario'));
 button('+ Registrar préstamo','line',()=>openPrestamoForm(rows));
 button('Actualizar','line',()=>renderInventario());
 const colsExport=[...cols.filter(c=>!['articulo_activo'].includes(c.name)),{name:'prestadas',label:'Prestadas'},{name:'faltantes',label:'Faltantes'},{name:'tipo_otro',label:'Tipo (escrito)'}];
 button('Exportar Excel','line',()=>downloadXLSX(state.displayRows,colsExport,'sgae_inventario'));
}
/** Ventana emergente reutilizando el editor: título, campos y texto del botón. */

// GUÍA: Control de acceso a la interfaz o flujo: abrir ventana. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador.
// Entradas: recurso, titulo, html, textoBoton.
function abrirVentana(recurso,titulo,html,textoBoton){
 state.editing=null;state.formResource=recurso;state.formMeta=null;
 el('editor-title').textContent=titulo;
 el('form-message').className='error hidden';
 el('edit-fields').innerHTML=html;
 el('submit-editor').textContent=textoBoton||'Guardar';
 el('edit-overlay').classList.remove('hidden');
}

// GUÍA: Auxiliar de error ventana: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: msg.
function errorVentana(msg){el('form-message').textContent=msg;el('form-message').className='error';}