/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de jefatura: 04 open prestamo form. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/jefatura/pestanas/plantillas/inventario/04-open-prestamo-form.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   openPrestamoForm, limitar, savePrestamoForm, enviarVentana, abrirDevolucion, actualizar
 *   guardarDevolucion, abrirSolicitudDevolucion, guardarSolicitudDevolucion, abrirSolicitud, guardarSolicitud
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   [data-dev-rapido]
 */




'use strict';


/* SGAE V20.24 | PUNTO EXACTO PARA EDITAR: MODAL PRÉSTAMO: aquí están los textos, inputs, botones y envío; backend InventarioPrestamosController.java. */
// GUÍA: Control de acceso a la interfaz o flujo: abrir prestamo formulario. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: articulos.
async function openPrestamoForm(articulos){
 if(window.SGAEPaginas?.abrir('jefatura','inventario','prestar',{}))return;
 const personal=await api('/api/jefe/inventario/prestatarios').catch(e=>{notify(e.message,true);return null;});
 if(personal===null)return;
 if(!personal.length){notify('No hay personal activo disponible. Registra o activa un empleado en Docentes y empleados.',true);return;}
 const activos=articulos.filter(a=>Number(a.existencia)>0&&(a.articulo_activo==null||a.articulo_activo===true||a.articulo_activo===1||a.articulo_activo==='true'));
 if(!activos.length){notify('No hay artículos activos con existencias disponibles para prestar.',true);return;}
 abrirVentana('prestamos-especiales','Registrar préstamo de artículo',SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#openPrestamoForm-1", [`${activos.map(a=>SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#fragmento-1", [`${Number(a.id)}`, `${Number(a.existencia)}`, `${escapeH(a.nombre_articulo)}`, `${escapeH(a.tipo_otro||a.tipo_tablero||a.tipo_articulo||'Otro')}`, `${Number(a.existencia)}`])).join('')}`, `${personal.map(x=>SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#html-local-1", [`${Number(x.id_empleado)}`, `${escapeH(x.nombre)}`, `${escapeH(x.numero_empleado||'Sin número')}`])).join('')}`, `${fechaLocalHoy()}`, `${fechaLimiteDosAnios()}`]),'Registrar préstamo');
 const art=el('loan-article'),qty=el('loan-qty'),hint=el('loan-qty-hint');
 // GUÍA: Auxiliar de limitar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 const   
limitar=()=>{
  const max=Number(art.selectedOptions[0]?.dataset.disponible||0);
  qty.disabled=!max;qty.max=String(Math.max(max,1));
  if(Number(qty.value)>max&&max)qty.value=String(max);
  hint.textContent=max?`Máximo ${max}: es lo que hay disponible.`:'Elige primero el artículo.';
  qty.setCustomValidity('');
 };
 art.addEventListener('change',limitar);
 qty.addEventListener('input',()=>{
  const max=Number(qty.max);const n=Number(qty.value);
  qty.setCustomValidity(n>max?`Solo hay ${max} disponible(s); no puedes prestar ${n}.`:'');
  hint.textContent=n>max?`Solo hay ${max} disponible(s).`:`Máximo ${max}: es lo que hay disponible.`;
 });
}

// GUÍA: Operación de guardar prestamo formulario. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/inventario/prestamos.
async function savePrestamoForm(){
 const articulo=el('loan-article').value,cantidad=el('loan-qty').value;
 const max=Number(el('loan-qty').max);
 if(Number(cantidad)>max){errorVentana(`Solo hay ${max} disponible(s).`);return;}
 const data={id_articulo:articulo,cantidad,id_empleado:el('loan-borrower').value,
  fecha_prevista:el('loan-date').value,observaciones:el('loan-notes').value};
 await enviarVentana('/api/jefe/inventario/prestamos',data,'Préstamo registrado. Disponibles y prestadas se actualizaron.');
}

// GUÍA: Auxiliar de enviar ventana: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Llama a: volver.
// Entradas: url, data, exito.
async function enviarVentana(url,data,exito){
 state.busy=true;el('submit-editor').disabled=true;
 try{
  const r=await api(url,{method:'POST',body:JSON.stringify(data)});
  closeForm();if(window.SGAEPaginas?.sub('jefatura')?.kind==='editor'){alert(r?.mensaje||exito);window.SGAEPaginas.volver('jefatura');return;}await renderInventario();notify(r?.mensaje||exito);
 }catch(error){errorVentana(error.message);}
 finally{state.busy=false;el('submit-editor').disabled=false;}
}
/** Devolución: puede regresar una parte, todo, o cerrar lo que falta como faltante. */

/* SGAE V20.24 | PUNTO EXACTO PARA EDITAR: MODAL DEVOLUCIÓN de inventario: título, campos y botones aquí. No cambiar cantidades/reglas solo por estética. */
// GUÍA: Control de acceso a la interfaz o flujo: abrir devolucion. Conservar el contexto y los identificadores utilizados.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Conecta eventos del navegador con acciones.
// Entradas: id.
function abrirDevolucion(id){
 if(window.SGAEPaginas?.abrir('jefatura','inventario','devolver',{id:String(id)}))return;
 const p=(state.invPrestamos||[]).find(x=>Number(x.id)===id);if(!p)return;
 const pend=Number(p.pendiente??p.cantidad)||0;
 state.invDevolucion={id,pendiente:pend};
 abrirVentana('devolucion',`Devolución · ${p.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirDevolucion-1", [`${escapeH(p.prestatario)}`, `${escapeH(p.cantidad)}`, `${pend}`, `${pend}`, `${pend}`, `${pend}`, `${pend}`, `${pend}`]),'Guardar devolución');
 const c=el('dev-cantidad'),f=el('dev-faltante'),res=el('dev-resumen');
 // GUÍA: Operación de actualizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
 const   
actualizar=()=>{
  const a=Number(c.value)||0,b=Number(f.value)||0,queda=pend-a-b;
  c.max=String(pend-b);f.max=String(pend-a);
  el('dev-notas-req').classList.toggle('hidden',!b);el('dev-notas').required=b>0;
  res.textContent=a+b<1?'Indica al menos 1 unidad que regresa o falta.'
   :queda<0?`No puede pasar de ${pend}: regresan ${a} y faltan ${b}.`
   :queda===0?(b?`Se cierra el préstamo: regresan ${a} y ${b} quedan como faltantes.`:'Devolución completa: se cierra el préstamo.')
   :`Devolución parcial: quedarán ${queda} por devolver.`;
  res.className=queda<0||a+b<1?'warn':'hint';
 };
 c.addEventListener('input',actualizar);f.addEventListener('input',actualizar);
 el('edit-fields').querySelectorAll('[data-dev-rapido]').forEach(b=>b.addEventListener('click',()=>{c.value=b.dataset.devRapido;f.value='0';actualizar();}));
 actualizar();
}

// GUÍA: Operación de guardar devolucion. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/inventario/prestamos/${id}/devolver.
async function guardarDevolucion(){
 const {id,pendiente}=state.invDevolucion||{};
 const cantidad=Number(el('dev-cantidad').value)||0,faltante=Number(el('dev-faltante').value)||0;
 if(cantidad+faltante<1){errorVentana('Indica al menos 1 unidad que regresa o falta.');return;}
 if(cantidad+faltante>pendiente){errorVentana(`Solo quedan ${pendiente} por devolver.`);return;}
 await enviarVentana(`/api/jefe/inventario/prestamos/${id}/devolver`,{cantidad,faltante,observaciones:el('dev-notas').value},'Devolución guardada.');
}

// GUÍA: Control de acceso a la interfaz o flujo: abrir solicitud devolucion. Conservar el contexto y los identificadores utilizados.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: id, accion.
function abrirSolicitudDevolucion(id,accion){
 if(window.SGAEPaginas?.abrir('jefatura','inventario',(accion==='confirmar'?'confirmar-devolucion':'rechazar-devolucion'),{id:String(id)}))return;
 const s=(state.invDevolucionesSolicitadas||[]).find(x=>Number(x.id)===id);if(!s)return;
 state.invSolicitudDevolucion={id,accion};
 if(accion==='confirmar'){
  const max=Math.min(Number(s.cantidad)||0,Number(s.pendiente_real)||0);
  abrirVentana('solicitud-devolucion',`Confirmar entrega · ${s.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitudDevolucion-1", [`${escapeH(s.docente)}`, `${escapeH(s.cantidad)}`, `${escapeH(s.pendiente_real)}`, `${Math.max(1,max)}`, `${max}`, `${max<1?'disabled':''}`]), 'Confirmar recepción');
 }else{
  abrirVentana('solicitud-devolucion',`Rechazar entrega · ${s.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitudDevolucion-2", [`${escapeH(s.docente)}`, `${escapeH(s.cantidad)}`]), 'Rechazar solicitud');
 }
}

// GUÍA: Operación de guardar solicitud devolucion. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/inventario/devoluciones-solicitadas/${id}/confirmar, /api/jefe/inventario/devoluciones-solicitadas/${id}/rechazar.
async function guardarSolicitudDevolucion(){
 const {id,accion}=state.invSolicitudDevolucion||{};
 if(accion==='confirmar'){
  const c=el('devsol-cantidad');if(!c||c.disabled){errorVentana('No quedan unidades disponibles para confirmar.');return;}
  const n=Number(c.value);if(!Number.isInteger(n)||n<1||n>Number(c.max)){errorVentana('Cantidad recibida inválida.');return;}
  await enviarVentana(`/api/jefe/inventario/devoluciones-solicitadas/${id}/confirmar`,{cantidad:n,respuesta:el('devsol-respuesta').value},'Recepción confirmada.');
 }else{
  const motivo=el('devsol-respuesta')?.value.trim();if(!motivo){errorVentana('Explica por qué se rechaza la solicitud.');return;}
  await enviarVentana(`/api/jefe/inventario/devoluciones-solicitadas/${id}/rechazar`,{respuesta:motivo},'Solicitud rechazada.');
 }
}

// GUÍA: Control de acceso a la interfaz o flujo: abrir solicitud. Conservar el contexto y los identificadores utilizados.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: id, accion.
function abrirSolicitud(id,accion){
 if(window.SGAEPaginas?.abrir('jefatura','inventario',(accion==='autorizar'?'autorizar-solicitud':'rechazar-solicitud'),{id:String(id)}))return;
 const s=(state.invSolicitudes||[]).find(x=>Number(x.id)===id);if(!s)return;
 state.invSolicitud={id,accion};
 const disp=Number(s.existencia)||0,max=Math.min(Number(s.cantidad),disp);
 if(accion==='autorizar'){
  abrirVentana('solicitud',`Autorizar préstamo · ${s.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitud-1", [`${escapeH(s.docente)}`, `${escapeH(s.cantidad)}`, `${disp}`, `${escapeH(s.motivo||'')}`, `${max<1?SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitud-2", []):''}`, `${Math.max(max,1)}`, `${max}`, `${max<1?'disabled':''}`, `${max}`]),'Autorizar y registrar préstamo');
 }else{
  abrirVentana('solicitud',`Rechazar solicitud · ${s.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitud-3", [`${escapeH(s.docente)}`, `${escapeH(s.cantidad)}`]),'Rechazar solicitud');
 }
}

// GUÍA: Operación de guardar solicitud. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/inventario/solicitudes/${id}/autorizar, /api/jefe/inventario/solicitudes/${id}/rechazar.
async function guardarSolicitud(){
 const {id,accion}=state.invSolicitud||{};
 if(accion==='autorizar'){
  const c=el('sol-cantidad');if(c.disabled){errorVentana('No hay unidades disponibles para autorizar.');return;}
  await enviarVentana(`/api/jefe/inventario/solicitudes/${id}/autorizar`,{cantidad:c.value,respuesta:el('sol-respuesta').value},'Solicitud autorizada.');
 }else{
  await enviarVentana(`/api/jefe/inventario/solicitudes/${id}/rechazar`,{respuesta:el('sol-respuesta').value},'Solicitud rechazada.');
 }
}