// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/docentes/12-render-maestros-modales.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método renderMaestrosModales: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderMaestrosModales(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const existing=document.getElementById('maestro-modal');if(existing)return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const wrap=document.createElement('div');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 wrap.innerHTML=SGAEVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#renderMaestrosModales-1", []);
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 document.body.appendChild(wrap);
}

// [BÁSICO] Función/método cerrarModalMaestro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
function cerrarModalMaestro(){document.getElementById('maestro-modal').classList.add('hidden');}

// [BÁSICO] Función/método submitNuevoMaestro: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function submitNuevoMaestro(e){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 e.preventDefault();
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const btn=document.getElementById('maestro-submit-btn');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const msg=document.getElementById('maestro-form-msg');
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 btn.disabled=true;btn.textContent='Creando…';msg.classList.add('hidden');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const data=Object.fromEntries(new FormData(document.getElementById('maestro-form')));
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
  await api('/api/jefe/maestros',{method:'POST',body:JSON.stringify(data)});
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  cerrarModalMaestro();
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  notify('Docente creado correctamente.');
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  await renderMaestros();
 }catch(err){
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  msg.textContent=err.message;msg.classList.remove('hidden');
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  btn.disabled=false;btn.textContent='Crear docente';
 }
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let _asignarGrupoEmpleadoId=null;

// [BÁSICO] Función/método abrirAsignarGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function abrirAsignarGrupo(id,nombre){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(window.SGAEPaginas?.abrir('jefatura','maestros','asignar-grupo',{id:String(id)}))return;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 renderMaestrosModales();
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 _asignarGrupoEmpleadoId=id;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 document.getElementById('grupo-assign-desc').textContent='Docente: '+nombre;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 document.getElementById('grupo-assign-msg').classList.add('hidden');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let grupos=[],actividades=[],docentes=[];
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 [grupos,actividades,docentes]=await Promise.all([api('/api/jefe/datos/grupos').catch(()=>[]),
   api('/api/jefe/datos/actividades').catch(()=>[]),api('/api/jefe/maestros').catch(()=>[])]);
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const actPorId=new Map(actividades.map(a=>[String(a.id),a.nombre_actividad]));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const docPorId=new Map(docentes.map(d=>[String(d.id_empleado),[d.nombres,d.primerApellido].filter(Boolean).join(' ')]));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const sel=document.getElementById('grupo-assign-select');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 sel.innerHTML=SGAEVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#abrirAsignarGrupo-1", [])+
  grupos.filter(g=>!g.estado_grupo||g.estado_grupo==='Activo')
        .map(g=>{const actual=g.id_empleado==null?'sin docente':String(g.id_empleado)===String(id)?'ya asignado':'actual: '+(docPorId.get(String(g.id_empleado))||'otro docente');
          // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          return `<option value="${g.id}">${escapeH((actPorId.get(String(g.id_actividad))||'Actividad')+' · Grupo '+(g.nombre_grupo||g.id))} (${escapeH(actual)})</option>`;}).join('');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 document.getElementById('grupo-assign-modal').classList.remove('hidden');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('grupo-assign-btn').onclick=async()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const gid=sel.value?parseInt(sel.value):null;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const msgEl=document.getElementById('grupo-assign-msg');
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const r=await api(`/api/jefe/maestros/${_asignarGrupoEmpleadoId}/grupo`,{method:'PUT',body:JSON.stringify({id_grupo:gid})});
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   cerrarModalGrupo();
   // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
   notify(r?.mensaje||'Asignación de grupo actualizada.');
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   await renderMaestros();
  }catch(err){msgEl.textContent=err.message;msgEl.classList.remove('hidden');}
 };
}

// [BÁSICO] Función/método cerrarModalGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al códig…
function cerrarModalGrupo(){if(window.SGAEPaginas?.sub('jefatura')?.action==='asignar-grupo'&&window.SGAEPaginas.volver('jefatura'))return;document.getElementById('grupo-assign-modal').classList.add('hidden');}




// [BÁSICO] Función/método renderAccesosDocentes: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderAccesosDocentes(){
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const personas=await api('/api/jefe/docentes/accesos');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cont=document.createElement('section');cont.className='panel';cont.id='docentes-accesos';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 cont.innerHTML=SGAEVistaHTML.render("vistas/jefatura/docentes/12-render-maestros-modales#renderAccesosDocentes-1", [`${personas.map(x=>{const activo=x.estado==='Activo';const tiene=x.id_usuario!=null;
 return `<tr><td>${escapeH([x.nombres,x.primerApellido,x.segundoApellido].filter(Boolean).join(' '))}</td>
 <td>${escapeH(x.estado)}</td><td>${escapeH(x.usuario_login||'Sin cuenta')}</td><td>
 ${activo&&!tiene?'Pendiente: la cuenta la crea Administración':
  (tiene?'Cuenta vinculada':'Activar empleado primero')}</td></tr>`;}).join('')}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').appendChild(cont);
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 cont.addEventListener('click',e=>{const boton=e.target.closest('[data-habilitar-docente]');if(boton){
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const persona=personas.find(x=>Number(x.id_empleado)===Number(boton.dataset.habilitarDocente));
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(persona)abrirAccesoDocente(persona);
 }});
}