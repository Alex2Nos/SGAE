// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/inventario/03-render-inventario.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método paginaSolicitudesInventario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function paginaSolicitudesInventario(filas,pagina,tamano=50){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const paginas=Math.max(1,Math.ceil(filas.length/tamano));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const actual=Math.max(0,Math.min(paginas-1,Number.isInteger(pagina)?pagina:0));
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return {filas:filas.slice(actual*tamano,(actual+1)*tamano),actual,paginas};
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secuenciaInventario=0;
// [BÁSICO] Función/método renderInventario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderInventario(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const solicitud=++secuenciaInventario;
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Inventario / Artículos','Vestuario, ajedrez y préstamos',
   'Disponibles, prestadas y faltantes por sección; solicitudes de los docentes y devoluciones completas o parciales.');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const m=findMeta('inventario');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const [items, movimientosResult, detallesResult, prestamosResult, solicitudesResult, devolucionesResult, estadoBase]=await Promise.all([
   api('/api/jefe/datos/inventario'),
   api('/api/jefe/datos/movimientos').then(data=>({data})).catch(error=>({data:[],error})),
   api('/api/jefe/inventario/detalles').then(data=>({data})).catch(error=>({error})),
   api('/api/jefe/inventario/prestamos').then(data=>({data})).catch(error=>({error})),
   api('/api/jefe/inventario/solicitudes').then(data=>({data})).catch(error=>({error})),
   api('/api/jefe/inventario/devoluciones-solicitadas').then(data=>({data})).catch(error=>({error})),
   api('/api/jefe/inventario/estado').catch(()=>null)
 ]);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(solicitud!==secuenciaInventario||state.page!=='inventario')return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const errorMigracion=detallesResult.error||prestamosResult.error||solicitudesResult.error;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const detallePorId=new Map((detallesResult.data||[]).map(d=>[String(d.id_articulo),d]));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=items.map(a=>({...a,tipo_articulo:'Otro',...detallePorId.get(String(a.id))}));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const prestamos=prestamosResult.data||[];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const solicitudes=solicitudesResult.data||[];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const devolucionesSolicitadas=devolucionesResult.data||[];
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.rows=rows;state.displayRows=rows;state.invPrestamos=prestamos;state.invSolicitudes=solicitudes;state.invDevolucionesSolicitadas=devolucionesSolicitadas;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cols=columns(rows,m?.fields,'inventario');state.cols=cols;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const escritos=[...new Set(rows.filter(r=>String(r.tipo_articulo||'Otro')==='Otro'&&r.tipo_otro).map(r=>r.tipo_otro))].sort((a,b)=>a.localeCompare(b,'es'));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const secciones=[...INV_SECCIONES_FIJAS,...escritos.map(t=>['otro:'+t,t]),['Otro','Otros artículos']];
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const inventarioHTML=secciones.map(([clave,titulo])=>{
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const subset=rows.filter(r=>invSeccion(r)===clave);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!subset.length&&(clave.startsWith('otro:')||(clave==='Otro'&&rows.length)))return '';
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#fragmento-1", [`${escapeH(clave)}`, `${escapeH(titulo)}`, `${subset.length}`, `${invTablaHTML(subset,m)}`]);
 }).join('');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const pendientes=solicitudes.filter(s=>s.estado_solicitud==='Pendiente');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const esc=escapeH;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
chipEstado=e=>({'Prestado':'chip-info','Devolución parcial':'chip-aviso','Cerrado con faltante':'chip-alerta','Devuelto':'chip-ok',
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   'Pendiente':'chip-aviso','Autorizada':'chip-ok','Rechazada':'chip-gris','Cancelada':'chip-gris'}[e]||'chip-gris');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const paginaPrestamo=paginaSolicitudesInventario(solicitudes,state.invPaginaPrestamo);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const paginaDevolucion=paginaSolicitudesInventario(devolucionesSolicitadas,state.invPaginaDevolucion);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.invPaginaPrestamo=paginaPrestamo.actual;state.invPaginaDevolucion=paginaDevolucion.actual;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const paginador=(p,t)=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#paginador-1", [`${t}`, `${p.actual-1}`, `${p.actual===0?'disabled':''}`, `${p.actual+1}`, `${p.paginas}`, `${t}`, `${p.actual+1}`, `${p.actual+1>=p.paginas?'disabled':''}`]);
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
 const solicitudesHTML=solicitudes.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-1", [`${paginaPrestamo.filas.map(x=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#fragmento-2", [`${esc(x.docente)}`, `${esc(fechaSoloDia(x.fecha_solicitud))}`, `${esc(x.nombre_articulo)}`, `${esc(x.motivo||'')}`, `${esc(x.cantidad)}`, `${esc(Number(x.existencia)||0)}`, `${esc(fechaSoloDia(x.fecha_prevista)||'—')}`, `${chipEstado(x.estado_solicitud)}`, `${esc(x.estado_solicitud)}`, `${x.respuesta?`<div class="sub">${esc(x.respuesta)}</div>`:''}`, `${x.estado_solicitud==='Pendiente'?`<div class="icon-row">${SGAEIconos.boton('autorizar','Autorizar',`data-sol-autorizar="${Number(x.id)}"`,'activar')}${SGAEIconos.boton('rechazar','Rechazar',`data-sol-rechazar="${Number(x.id)}"`,'peligro')}</div>`:'—'}`])).join('')}`, `${SGAEIconos.leyenda(['autorizar','rechazar'])}`])
   :SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-2", []);
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const pendientesDevolucion=devolucionesSolicitadas.filter(x=>x.estado_solicitud==='Pendiente');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
 const devolucionesHTML=devolucionesSolicitadas.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-3", [`${paginaDevolucion.filas.map(x=>SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#fragmento-3", [`${esc(x.docente)}`, `${esc(x.nombre_articulo)}`, `${x.observaciones?`<div class="sub">${esc(x.observaciones)}</div>`:''}`, `${esc(x.cantidad)}`, `${esc(x.pendiente_real)}`, `${chipEstado(x.estado_solicitud)}`, `${esc(x.estado_solicitud)}`, `${x.respuesta?`<div class="sub">${esc(x.respuesta)}</div>`:''}`, `${x.estado_solicitud==='Pendiente'?`<div class="icon-row">${SGAEIconos.boton('devolver','Confirmar recepción',`data-conf-devolucion="${Number(x.id)}"`,'activar')}${SGAEIconos.boton('rechazar','Rechazar entrega',`data-rech-devolucion="${Number(x.id)}"`,'peligro')}</div>`:'—'}`])).join('')}`, `${SGAEIconos.leyenda([['devolver','Confirmar recepción'],['rechazar','Rechazar entrega']])}`]):
 SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-4", []);
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const prestamosHTML=prestamos.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-5", [`${prestamos.map(x=>{
      const pend=Number(x.pendiente??(x.estado==='Prestado'?x.cantidad:0))||0;
      const detalle=[Number(x.cantidad_devuelta)?x.cantidad_devuelta+' devuelta(s)':'',Number(x.cantidad_faltante)?x.cantidad_faltante+' faltante(s)':''].filter(Boolean).join(' · ');
      return SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#fragmento-4", [`${esc(x.nombre_articulo)}`, `${esc(x.tipo_otro||x.tipo_tablero||x.tipo_articulo||'')}`, `${esc(x.prestatario)}`, `${esc(fechaSoloDia(x.fecha_prestamo))}`, `${esc(x.dias_transcurridos)}`, `${pend}`, `${esc(x.cantidad)}`, `${detalle?`<div class="sub">${esc(detalle)}</div>`:''}`, `${esc(fechaSoloDia(x.fecha_prevista)||'—')}`, `${Number(x.dias_retraso)>0?` <span class="chip chip-alerta">${esc(x.dias_retraso)} día(s) tarde</span>`:''}`, `${chipEstado(x.estado)}`, `${esc(x.estado)}`, `${pend>0&&!x.fecha_devolucion?SGAEIconos.boton('devolver','Registrar devolución',`data-devolver="${Number(x.id)}"`,'primario'):'—'}`]);}).join('')}`, `${SGAEIconos.leyenda(['devolver'])}`])
   :SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-6", []);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const movimientos=movimientosResult.data;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const movCols=movimientos.length?Object.keys(movimientos[0]).filter(k=>!/^id/i.test(k)):[];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const movRows=movimientos.slice(0,30);
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const totPrest=rows.reduce((a,r)=>a+(Number(r.prestadas)||0),0),totFalt=rows.reduce((a,r)=>a+(Number(r.faltantes)||0),0);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-7", [`${estadoBase&&estadoBase.actualizado===false?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-8", [`${esc(estadoBase.mensaje||'Falta actualizar la base de datos del inventario.')}`]):''}`, `${errorMigracion?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-9", [`${esc(errorMigracion.message||'')}`]):''}`, `${metrics([['Artículos',rows.length],['Prestadas ahora',totPrest],['Faltantes',totFalt],['Solicitudes pendientes',pendientes.length]])}`, `${pendientes.length?`<span class="tag">${pendientes.length} pendiente(s)</span>`:''}`, `${solicitudesHTML}`, `${paginador(paginaPrestamo,"prestamo")}`, `${rows.length}`, `${pendientesDevolucion.length?`<span class="tag">${pendientesDevolucion.length} pendiente(s)</span>`:''}`, `${devolucionesResult.error?`<div class="notice">${esc(devolucionesResult.error.message||'No se pudo consultar la migración V20.10.')}</div>`:''}`, `${devolucionesHTML}`, `${paginador(paginaDevolucion,"devolucion")}`, `${inventarioHTML}`, `${prestamosHTML}`, `${movimientosResult.error?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-10", [`${esc(movimientosResult.error.message||'Error de consulta')}`]):movRows.length?SGAEVistaHTML.render("vistas/jefatura/inventario/03-render-inventario#renderInventario-11", [`${movCols.map(c=>`<th>${esc(c.replace(/_/g,' '))}</th>`).join('')}`, `${movRows.map(r=>`<tr>${movCols.map(c=>`<td>${displayValue(r[c],{name:c,type:esCampoFecha(c)?'datetime':c==='cantidad'?'int':'text'})}</td>`).join('')}</tr>`).join('')}`]):'<div class="empty">Sin movimientos registrados.</div>'}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-inv-pagina]').forEach(b=>b.addEventListener('click',()=>{
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(b.disabled)return;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(b.dataset.invPagina==='prestamo')state.invPaginaPrestamo=Number(b.dataset.pagina);
   else state.invPaginaDevolucion=Number(b.dataset.pagina);
   // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   renderInventario().catch(e=>console.error('SGAE inventario: no se pudo cambiar de página',e));
 }));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('search-rows').addEventListener('input',e=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const q=e.target.value.toLocaleLowerCase('es').trim(); let count=0;
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   document.querySelectorAll('.inventario-seccion').forEach(sec=>{
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     let n=0;sec.querySelectorAll('tbody tr').forEach(tr=>{const ok=!q||tr.textContent.toLocaleLowerCase('es').includes(q);
       // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
       tr.hidden=!ok;if(ok){n++;count++;}});sec.hidden=n===0;
   });state.displayRows=rows.filter(r=>!q||Object.values(r).some(v=>String(v??'').toLocaleLowerCase('es').includes(q)));
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   el('row-counter').textContent=`${count} resultados`;
 });
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-devolver]').forEach(b=>b.addEventListener('click',()=>abrirDevolucion(Number(b.dataset.devolver))));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-conf-devolucion]').forEach(b=>b.addEventListener('click',()=>abrirSolicitudDevolucion(Number(b.dataset.confDevolucion),'confirmar')));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-rech-devolucion]').forEach(b=>b.addEventListener('click',()=>abrirSolicitudDevolucion(Number(b.dataset.rechDevolucion),'rechazar')));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-sol-autorizar]').forEach(b=>b.addEventListener('click',()=>abrirSolicitud(Number(b.dataset.solAutorizar),'autorizar')));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-sol-rechazar]').forEach(b=>b.addEventListener('click',()=>abrirSolicitud(Number(b.dataset.solRechazar),'rechazar')));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('+ Registrar movimiento','primary',()=>openForm('movimientos'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(m?.editable)button('+ Nuevo artículo','line',()=>openForm('inventario'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('+ Registrar préstamo','line',()=>openPrestamoForm(rows));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>renderInventario());
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const colsExport=[...cols.filter(c=>!['articulo_activo'].includes(c.name)),{name:'prestadas',label:'Prestadas'},{name:'faltantes',label:'Faltantes'},{name:'tipo_otro',label:'Tipo (escrito)'}];
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Exportar Excel','line',()=>downloadXLSX(state.displayRows,colsExport,'sgae_inventario'));
}

// [BÁSICO] Función/método abrirVentana: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrirVentana(recurso,titulo,html,textoBoton){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.editing=null;state.formResource=recurso;state.formMeta=null;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 el('editor-title').textContent=titulo;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('form-message').className='error hidden';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('edit-fields').innerHTML=html;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 el('submit-editor').textContent=textoBoton||'Guardar';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('edit-overlay').classList.remove('hidden');
}

// [BÁSICO] Función/método errorVentana: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
function errorVentana(msg){el('form-message').textContent=msg;el('form-message').className='error';}