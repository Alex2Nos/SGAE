// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/inventario/04-open-prestamo-form.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método openPrestamoForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function openPrestamoForm(articulos){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(window.SGAEPaginas?.abrir('jefatura','inventario','prestar',{}))return;
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado …
 const personal=await api('/api/jefe/inventario/prestatarios').catch(e=>{notify(e.message,true);return null;});
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(personal===null)return;
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!personal.length){notify('No hay personal activo disponible. Registra o activa un empleado en Docentes y empleados.',true);return;}
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const activos=articulos.filter(a=>Number(a.existencia)>0&&(a.articulo_activo==null||a.articulo_activo===true||a.articulo_activo===1||a.articulo_activo==='true'));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!activos.length){notify('No hay artículos activos con existencias disponibles para prestar.',true);return;}
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 abrirVentana('prestamos-especiales','Registrar préstamo de artículo',SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#openPrestamoForm-1", [`${activos.map(a=>SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#fragmento-1", [`${Number(a.id)}`, `${Number(a.existencia)}`, `${escapeH(a.nombre_articulo)}`, `${escapeH(a.tipo_otro||a.tipo_tablero||a.tipo_articulo||'Otro')}`, `${Number(a.existencia)}`])).join('')}`, `${personal.map(x=>`<option value="${Number(x.id_empleado)}">${escapeH(x.nombre)} · ${escapeH(x.numero_empleado||'Sin número')}</option>`).join('')}`, `${fechaLocalHoy()}`, `${fechaLimiteDosAnios()}`]),'Registrar préstamo');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const art=el('loan-article'),qty=el('loan-qty'),hint=el('loan-qty-hint');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
limitar=()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const max=Number(art.selectedOptions[0]?.dataset.disponible||0);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  qty.disabled=!max;qty.max=String(Math.max(max,1));
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  if(Number(qty.value)>max&&max)qty.value=String(max);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  hint.textContent=max?`Máximo ${max}: es lo que hay disponible.`:'Elige primero el artículo.';
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  qty.setCustomValidity('');
 };
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 art.addEventListener('change',limitar);
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 qty.addEventListener('input',()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const max=Number(qty.max);const n=Number(qty.value);
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  qty.setCustomValidity(n>max?`Solo hay ${max} disponible(s); no puedes prestar ${n}.`:'');
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  hint.textContent=n>max?`Solo hay ${max} disponible(s).`:`Máximo ${max}: es lo que hay disponible.`;
 });
}

// [BÁSICO] Función/método savePrestamoForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function savePrestamoForm(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const articulo=el('loan-article').value,cantidad=el('loan-qty').value;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const max=Number(el('loan-qty').max);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(Number(cantidad)>max){errorVentana(`Solo hay ${max} disponible(s).`);return;}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const data={id_articulo:articulo,cantidad,id_empleado:el('loan-borrower').value,
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  fecha_prevista:el('loan-date').value,observaciones:el('loan-notes').value};
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 await enviarVentana('/api/jefe/inventario/prestamos',data,'Préstamo registrado. Disponibles y prestadas se actualizaron.');
}

// [BÁSICO] Función/método enviarVentana: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function enviarVentana(url,data,exito){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 state.busy=true;el('submit-editor').disabled=true;
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const r=await api(url,{method:'POST',body:JSON.stringify(data)});
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  closeForm();if(window.SGAEPaginas?.sub('jefatura')?.kind==='editor'){alert(r?.mensaje||exito);window.SGAEPaginas.volver('jefatura');return;}await renderInventario();notify(r?.mensaje||exito);
 }catch(error){errorVentana(error.message);}
 finally{state.busy=false;el('submit-editor').disabled=false;}
}

// [BÁSICO] Función/método abrirDevolucion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrirDevolucion(id){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('jefatura','inventario','devolver',{id:String(id)}))return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const p=(state.invPrestamos||[]).find(x=>Number(x.id)===id);if(!p)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const pend=Number(p.pendiente??p.cantidad)||0;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.invDevolucion={id,pendiente:pend};
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 abrirVentana('devolucion',`Devolución · ${p.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirDevolucion-1", [`${escapeH(p.prestatario)}`, `${escapeH(p.cantidad)}`, `${pend}`, `${pend}`, `${pend}`, `${pend}`, `${pend}`, `${pend}`]),'Guardar devolución');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const c=el('dev-cantidad'),f=el('dev-faltante'),res=el('dev-resumen');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
actualizar=()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const a=Number(c.value)||0,b=Number(f.value)||0,queda=pend-a-b;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  c.max=String(pend-b);f.max=String(pend-a);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  el('dev-notas-req').classList.toggle('hidden',!b);el('dev-notas').required=b>0;
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  res.textContent=a+b<1?'Indica al menos 1 unidad que regresa o falta.'
   :queda<0?`No puede pasar de ${pend}: regresan ${a} y faltan ${b}.`
   :queda===0?(b?`Se cierra el préstamo: regresan ${a} y ${b} quedan como faltantes.`:'Devolución completa: se cierra el préstamo.')
   :`Devolución parcial: quedarán ${queda} por devolver.`;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  res.className=queda<0||a+b<1?'warn':'hint';
 };
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 c.addEventListener('input',actualizar);f.addEventListener('input',actualizar);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('edit-fields').querySelectorAll('[data-dev-rapido]').forEach(b=>b.addEventListener('click',()=>{c.value=b.dataset.devRapido;f.value='0';actualizar();}));
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 actualizar();
}

// [BÁSICO] Función/método guardarDevolucion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function guardarDevolucion(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const {id,pendiente}=state.invDevolucion||{};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cantidad=Number(el('dev-cantidad').value)||0,faltante=Number(el('dev-faltante').value)||0;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(cantidad+faltante<1){errorVentana('Indica al menos 1 unidad que regresa o falta.');return;}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(cantidad+faltante>pendiente){errorVentana(`Solo quedan ${pendiente} por devolver.`);return;}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 await enviarVentana(`/api/jefe/inventario/prestamos/${id}/devolver`,{cantidad,faltante,observaciones:el('dev-notas').value},'Devolución guardada.');
}

// [BÁSICO] Función/método abrirSolicitudDevolucion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrirSolicitudDevolucion(id,accion){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('jefatura','inventario',(accion==='confirmar'?'confirmar-devolucion':'rechazar-devolucion'),{id:String(id)}))return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const s=(state.invDevolucionesSolicitadas||[]).find(x=>Number(x.id)===id);if(!s)return;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.invSolicitudDevolucion={id,accion};
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(accion==='confirmar'){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const max=Math.min(Number(s.cantidad)||0,Number(s.pendiente_real)||0);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  abrirVentana('solicitud-devolucion',`Confirmar entrega · ${s.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitudDevolucion-1", [`${escapeH(s.docente)}`, `${escapeH(s.cantidad)}`, `${escapeH(s.pendiente_real)}`, `${Math.max(1,max)}`, `${max}`, `${max<1?'disabled':''}`]), 'Confirmar recepción');
 }else{
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  abrirVentana('solicitud-devolucion',`Rechazar entrega · ${s.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitudDevolucion-2", [`${escapeH(s.docente)}`, `${escapeH(s.cantidad)}`]), 'Rechazar solicitud');
 }
}

// [BÁSICO] Función/método guardarSolicitudDevolucion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function guardarSolicitudDevolucion(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const {id,accion}=state.invSolicitudDevolucion||{};
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(accion==='confirmar'){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
  const c=el('devsol-cantidad');if(!c||c.disabled){errorVentana('No quedan unidades disponibles para confirmar.');return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const n=Number(c.value);if(!Number.isInteger(n)||n<1||n>Number(c.max)){errorVentana('Cantidad recibida inválida.');return;}
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  await enviarVentana(`/api/jefe/inventario/devoluciones-solicitadas/${id}/confirmar`,{cantidad:n,respuesta:el('devsol-respuesta').value},'Recepción confirmada.');
 }else{
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
  const motivo=el('devsol-respuesta')?.value.trim();if(!motivo){errorVentana('Explica por qué se rechaza la solicitud.');return;}
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  await enviarVentana(`/api/jefe/inventario/devoluciones-solicitadas/${id}/rechazar`,{respuesta:motivo},'Solicitud rechazada.');
 }
}

// [BÁSICO] Función/método abrirSolicitud: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrirSolicitud(id,accion){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('jefatura','inventario',(accion==='autorizar'?'autorizar-solicitud':'rechazar-solicitud'),{id:String(id)}))return;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const s=(state.invSolicitudes||[]).find(x=>Number(x.id)===id);if(!s)return;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.invSolicitud={id,accion};
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const disp=Number(s.existencia)||0,max=Math.min(Number(s.cantidad),disp);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(accion==='autorizar'){
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  abrirVentana('solicitud',`Autorizar préstamo · ${s.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitud-1", [`${escapeH(s.docente)}`, `${escapeH(s.cantidad)}`, `${disp}`, `${escapeH(s.motivo||'')}`, `${max<1?SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitud-2", []):''}`, `${Math.max(max,1)}`, `${max}`, `${max<1?'disabled':''}`, `${max}`]),'Autorizar y registrar préstamo');
 }else{
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  abrirVentana('solicitud',`Rechazar solicitud · ${s.nombre_articulo}`,SGAEVistaHTML.render("vistas/jefatura/inventario/04-open-prestamo-form#abrirSolicitud-3", [`${escapeH(s.docente)}`, `${escapeH(s.cantidad)}`]),'Rechazar solicitud');
 }
}

// [BÁSICO] Función/método guardarSolicitud: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function guardarSolicitud(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const {id,accion}=state.invSolicitud||{};
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(accion==='autorizar'){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
  const c=el('sol-cantidad');if(c.disabled){errorVentana('No hay unidades disponibles para autorizar.');return;}
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  await enviarVentana(`/api/jefe/inventario/solicitudes/${id}/autorizar`,{cantidad:c.value,respuesta:el('sol-respuesta').value},'Solicitud autorizada.');
 }else{
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  await enviarVentana(`/api/jefe/inventario/solicitudes/${id}/rechazar`,{respuesta:el('sol-respuesta').value},'Solicitud rechazada.');
 }
}