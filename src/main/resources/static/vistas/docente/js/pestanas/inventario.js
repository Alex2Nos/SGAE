// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/pestanas/inventario.js.md




// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {estado,esc,dibujar,titulo,api,aviso,fechaHoy} from '../comun.js?v=ui13.38';

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const CHIP={Pendiente:'warn',Autorizada:'good',Rechazada:'',Cancelada:''};
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let articulos=[];



// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function renderInventario(){
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const filas=estado.inventario.map(a=>SGAEVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-1", [`${esc(a.nombre_articulo)}`, `${a.descripcion?`<div class="sub">${esc(a.descripcion)}</div>`:''}`, `${esc(a.existencia??0)}`, `${esc(a.unidad||'')}`, `${esc(a.cantidad_requerida??0)}`])).join('');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/inventario#renderInventario-1", [`${titulo('Mi inventario','Material de tu disciplina y préstamos que solicitas a Jefatura.')}`, `${filas||SGAEVistaHTML.render("vistas/docente/pestanas/inventario#renderInventario-2", [])}`]));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('inv-solicitar').addEventListener('click',abrirSolicitud);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 cargarSolicitudes();
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 cargarDevoluciones();
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(window.SGAEPaginas?.sub('docente')?.action==='solicitar')abrirSolicitud();
}


// [BÁSICO] Función/método cargarSolicitudes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarSolicitudes(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const caja=document.getElementById('inv-mis-solicitudes');if(!caja)return;
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const lista=await api('/maestro/inventario/solicitudes');
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
  caja.innerHTML=lista.length?SGAEVistaHTML.render("vistas/docente/pestanas/inventario#cargarSolicitudes-1", [`${lista.map(s=>SGAEVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-2", [`${esc(s.nombre_articulo)}`, `${esc(window.SGAEFormularios.fecha(s.fecha_solicitud))}`, `${s.fecha_prevista?' · para el '+esc(window.SGAEFormularios.fecha(s.fecha_prevista)):''}`, `${esc(s.cantidad)}`, `${CHIP[s.estado_solicitud]??''}`, `${esc(s.estado_solicitud)}`, `${s.respuesta?`<div class="sub">${esc(s.respuesta)}</div>`:''}`, `${s.estado_prestamo?`${esc(s.estado_prestamo)}${Number(s.pendiente)>0?`<div class="sub">${esc(s.pendiente)} por devolver</div>`:''}`:'—'}`, `${s.estado_solicitud==='Pendiente'?window.SGAEIconos.boton('cancelar','Cancelar solicitud',`data-cancelar="${Number(s.id)}"`,'peligro'):''}`, `${Number(s.id_prestamo)>0&&Number(s.pendiente)>0?SGAEVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-3", [`${Number(s.id_prestamo)}`, `${Number(s.pendiente)}`, `${esc(s.nombre_articulo)}`]):''}`])).join('')}`])
   :SGAEVistaHTML.render("vistas/docente/pestanas/inventario#cargarSolicitudes-2", []);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  caja.querySelectorAll('[data-cancelar]').forEach(b=>b.addEventListener('click',async()=>{
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   b.disabled=true;
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   try{const r=await api(`/maestro/inventario/solicitudes/${b.dataset.cancelar}/cancelar`,{method:'POST'});aviso(r.mensaje);cargarSolicitudes();}
   catch(e){aviso(e.message,true);b.disabled=false;}
  }));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  caja.querySelectorAll('[data-devolver-docente]').forEach(b=>b.addEventListener('click',()=>abrirDevolucionDocente(b)));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const nav=window.SGAEPaginas;if(nav?.sub('docente')?.action==='devolver'){const b=[...caja.querySelectorAll('[data-devolver-docente]')].find(x=>Number(x.dataset.devolverDocente)===nav.id());if(b)abrirDevolucionDocente(b);else aviso('Préstamo no disponible para devolución.',true);}
 }catch(e){caja.innerHTML=SGAEVistaHTML.render("vistas/docente/pestanas/inventario#cargarSolicitudes-3", [`${esc(e.message)}`]);}
}


// [BÁSICO] Función/método abrirSolicitud: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function abrirSolicitud(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(window.SGAEPaginas?.abrir('docente','inventario','solicitar'))return;
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 try{articulos=await api('/maestro/inventario/articulos');}catch(e){aviso(e.message,true);return;}
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!articulos.length){aviso('No hay artículos con existencias disponibles en este momento.',true);return;}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 document.getElementById('inv-dialogo')?.remove();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const d=document.createElement('dialog');d.id='inv-dialogo';d.className='inv-dialogo';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 d.innerHTML=SGAEVistaHTML.render("vistas/docente/pestanas/inventario#abrirSolicitud-1", [`${articulos.map(a=>`<option value="${Number(a.id)}" data-max="${Number(a.existencia)}">${esc(a.nombre_articulo)} · ${esc(a.tipo)} · ${Number(a.existencia)} disponible(s)</option>`).join('')}`, `${fechaHoy()}`]);
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 document.body.appendChild(d);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const sel=d.querySelector('#inv-articulo'),cant=d.querySelector('#inv-cantidad'),max=d.querySelector('#inv-max'),err=d.querySelector('#inv-error');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
mostrarError=m=>{err.textContent=m;err.classList.toggle('hidden',!m);};
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
tope=()=>Number(sel.selectedOptions[0]?.dataset.max||0);
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 sel.addEventListener('change',()=>{const t=tope();cant.disabled=!t;cant.max=String(t||1);if(Number(cant.value)>t)cant.value=String(t);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  max.textContent=t?`Puedes pedir hasta ${t}: es lo que hay disponible.`:'Elige primero el artículo.';mostrarError('');});
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 cant.addEventListener('input',()=>{const t=tope(),n=Number(cant.value);
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  mostrarError(n>t?`Solo hay ${t} disponible(s); no puedes pedir ${n}.`:'');});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 d.querySelectorAll('[data-cerrar]').forEach(b=>b.addEventListener('click',()=>d.close()));
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 d.addEventListener('close',()=>{d.remove();window.SGAEPaginas?.volver('docente');});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 d.querySelector('#inv-form').addEventListener('submit',async e=>{
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  e.preventDefault();
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const t=tope(),n=Number(cant.value),motivo=d.querySelector('#inv-motivo').value.trim();
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!sel.value)return mostrarError('Elige un artículo.');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!Number.isInteger(n)||n<1)return mostrarError('La cantidad debe ser un número entero desde 1.');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(n>t)return mostrarError(`Solo hay ${t} disponible(s); no puedes pedir ${n}.`);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!motivo)return mostrarError('Escribe para qué necesitas el material.');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const boton=d.querySelector('#inv-enviar');boton.disabled=true;
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const r=await api('/maestro/inventario/solicitudes',{method:'POST',body:JSON.stringify({id_articulo:sel.value,cantidad:n,fecha_prevista:d.querySelector('#inv-fecha').value,motivo})});
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(window.SGAEPaginas?.sub('docente')){alert(r.mensaje||'Solicitud enviada.');window.SGAEPaginas.volver('docente');return;}d.close();aviso(r.mensaje||'Solicitud enviada.');cargarSolicitudes();
  }catch(ex){mostrarError(ex.message);boton.disabled=false;}
 });
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!window.SGAEPaginas?.dialogo('docente',d))d.showModal();
}


// [BÁSICO] Función/método cargarDevoluciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarDevoluciones(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const caja=document.getElementById('inv-mis-devoluciones');if(!caja)return;
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const filas=await api('/maestro/inventario/devoluciones');
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  caja.innerHTML=filas.length?SGAEVistaHTML.render("vistas/docente/pestanas/inventario#cargarDevoluciones-1", [`${filas.map(x=>SGAEVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-4", [`${esc(x.nombre_articulo)}`, `${esc(x.cantidad)}`, `${x.estado_solicitud==='Confirmada'?'good':x.estado_solicitud==='Pendiente'?'warn':''}`, `${esc(x.estado_solicitud)}`, `${esc(x.respuesta||'—')}`, `${x.cantidad_confirmada?`<div class="sub">${esc(x.cantidad_confirmada)} recibida(s)</div>`:''}`, `${x.estado_solicitud==='Pendiente'?SGAEVistaHTML.render("vistas/docente/pestanas/inventario#fragmento-5", [`${Number(x.id)}`]):'—'}`])).join('')}`]):
    SGAEVistaHTML.render("vistas/docente/pestanas/inventario#cargarDevoluciones-2", []);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  caja.querySelectorAll('[data-cancelar-devolucion]').forEach(b=>b.addEventListener('click',async()=>{
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   b.disabled=true;
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   try{const r=await api(`/maestro/inventario/devoluciones/${b.dataset.cancelarDevolucion}/cancelar`,{method:'POST'});aviso(r.mensaje);cargarDevoluciones();}
   catch(e){aviso(e.message,true);b.disabled=false;}
  }));
 }catch(e){caja.innerHTML=`<div class="empty">${esc(e.message)}</div>`;}
}


// [BÁSICO] Función/método abrirDevolucionDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrirDevolucionDocente(b){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('docente','inventario','devolver',{id:String(b.dataset.devolverDocente)}))return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const max=Number(b.dataset.max),prestamo=Number(b.dataset.devolverDocente),nombre=b.dataset.articulo||'Artículo';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!Number.isInteger(max)||max<1||!Number.isInteger(prestamo)||prestamo<1)return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 document.getElementById('dev-docente-dialogo')?.remove();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const d=document.createElement('dialog');d.id='dev-docente-dialogo';d.className='inv-dialogo';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 d.innerHTML=SGAEVistaHTML.render("vistas/docente/pestanas/inventario#abrirDevolucionDocente-1", [`${esc(nombre)}`, `${max}`, `${max}`, `${max}`, `${max}`]);
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 document.body.appendChild(d);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor llamado fallo; se reutiliza en las instrucciones siguientes.
fallo=m=>{const e=d.querySelector('#dev-docente-error');e.textContent=m;e.classList.toggle('hidden',!m);};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 d.querySelectorAll('[data-cerrar]').forEach(x=>x.addEventListener('click',()=>d.close()));
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 d.addEventListener('close',()=>{d.remove();window.SGAEPaginas?.volver('docente');});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 d.querySelector('form').addEventListener('submit',async e=>{
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  e.preventDefault();const n=Number(d.querySelector('#dev-docente-cantidad').value);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!Number.isInteger(n)||n<1||n>max)return fallo(`Escribe un número entero entre 1 y ${max}.`);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const enviar=d.querySelector('#dev-docente-enviar');enviar.disabled=true;
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en la…
  try{const r=await api('/maestro/inventario/devoluciones',{method:'POST',body:JSON.stringify({id_prestamo:prestamo,cantidad:n,observaciones:d.querySelector('#dev-docente-notas').value.trim()})});
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(window.SGAEPaginas?.sub('docente')){alert(r.mensaje);window.SGAEPaginas.volver('docente');return;}d.close();aviso(r.mensaje);cargarDevoluciones();cargarSolicitudes();}
  catch(ex){fallo(ex.message);enviar.disabled=false;}
 });
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!window.SGAEPaginas?.dialogo('docente',d))d.showModal();
}
