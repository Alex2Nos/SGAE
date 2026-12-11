// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método downloadXLSX: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function downloadXLSX(rows,cols,name){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(typeof createXLSX!=='function'){notify('El exportador no pudo cargarse.',true);return;}
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const grid=[cols.map(c=>c.label),...rows.map(r=>cols.map(c=>{
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const val=exportValue(r[c.name],c);return val===undefined||val===null?'':val;
 }))];
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const blob=createXLSX([{name:name.slice(0,30),rows:grid,styles:['header',...Array(rows.length).fill(null)],widths:cols.map(()=>23)}]);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 a.href=url;a.download=name+'_'+fechaLocalHoy()+'.xlsx';
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
}

// [BÁSICO] Función/método quotedCSV: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado quotedCSV; se…
function quotedCSV(x){let s=String(x??'');if(/^[\t\r\n ]*[=+@-]/.test(s))s="'"+s;return /[\r\n",]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;}

// [BÁSICO] Función/método downloadCSV: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function downloadCSV(rows,cols,name){
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const s=[cols.map(c=>quotedCSV(c.label)).join(','),...rows.map(r=>cols.map(c=>quotedCSV(exportValue(r[c.name],c))).join(','))].join('\r\n');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const blob=new Blob(['﻿'+s],{type:'text/csv;charset=utf-8'});
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name+'_'+fechaLocalHoy()+'.csv';document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
}


// [BÁSICO] Función/método exportarEstudiantesCompletos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function exportarEstudiantesCompletos(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const filas=[],ids=new Set();let total=null,paginas=null;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for(let pagina=1;pagina<=100000;pagina++){
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const d=await api('/api/jefe/datos/alumnos/pagina?pagina='+pagina+'&limite=100');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(!Array.isArray(d.filas)||Number(d.pagina)!==pagina||!Number.isSafeInteger(Number(d.total))||!Number.isSafeInteger(Number(d.paginas)))throw Error('Respuesta de paginación inválida.');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(total===null){total=Number(d.total);paginas=Number(d.paginas);}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  if(total!==Number(d.total)||paginas!==Number(d.paginas))throw Error('El padrón cambió durante la exportación. Vuelve a intentar.');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const f of d.filas){if(f.id==null||ids.has(String(f.id)))throw Error('El padrón cambió durante la exportación. Vuelve a intentar.');ids.add(String(f.id));filas.push(f);}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(pagina===paginas){if(filas.length!==total)throw Error('La descarga no contiene todos los estudiantes. Vuelve a intentar.');return filas;}
 }
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 throw Error('El padrón excede el límite de paginación.');
}
// [BÁSICO] Función/método renderExport: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderExport(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Exportar información','Exportación de datos','Descarga archivos Excel o CSV con los registros del sistema.');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderExport-1", []);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const select=el('export-resource');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 select.innerHTML=[...state.meta.map(x=>({key:x.key,title:x.title})),...Object.entries(VIEWS).map(([key,x])=>({key,title:x.title}))].map(x=>`<option value="${escapeH(x.key)}">${escapeH(x.title)}</option>`).join('');
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
doExport=async(format)=>{try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const key=select.value,m=findMeta(key),rows=key==='alumnos'?await exportarEstudiantesCompletos():await api(m?'/api/jefe/datos/'+key:'/api/jefe/vistas/'+key);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const cols=columns(rows,m?.fields,key);await preloadReferences(cols);if(format==='xlsx')downloadXLSX(rows,cols,'sgae_'+key);
  else downloadCSV(rows,cols,'sgae_'+key);
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  notify('Exportación '+format.toUpperCase()+' generada con '+rows.length+' registros.');
 }catch(e){notify(e.message,true);}};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('export-go').onclick=()=>doExport('xlsx');el('export-csv').onclick=()=>doExport('csv');
}


// [BÁSICO] Función/método renderAccount: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderAccount(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Mis datos y seguridad','Cuenta de Jefe de Departamento','Datos de tu propia cuenta y cambio de contraseña.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const me=await api('/api/jefe/yo');state.logged=me;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderAccount-1", [`${escapeH(me.usuario)}`, `${escapeH(me.rol)}`, `${escapeH(window.SGAEFormularios.fecha(me.ultimoAcceso,true))}`, `${[['nombres','Nombre(s)'],['paterno','Primer apellido'],['materno','Segundo apellido'],['correo','Correo institucional'],['telefono','Teléfono']].map(([field,label])=>`<dt>${label}</dt><dd>${escapeH(me[field]||'Sin registrar')}</dd>`).join('')}`, `${[['nombres','Nombre(s)'],['paterno','Primer apellido'],['materno','Segundo apellido'],['correo','Correo institucional'],['telefono','Teléfono']].map(([field,label])=>SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-1", [`${field}`, `${label}`, `${field}`, `${field}`, `${escapeH(me[field]||'')}`, `${field==='telefono'?'maxlength="10" pattern="[0-9]{10}" inputmode="numeric" data-solo-digitos="10" title="10 dígitos, solo números" placeholder="10 dígitos"':''}`])).join('')}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!me.requiereCambio)window.SGAECorreoSeguridad?.render(el('jefe-correo-seguridad'));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 window.SGAEFormularios.dialogo(el('profile-form'),'Editar mis datos');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 window.SGAEFormularios.verClave(el('own-password'));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 if(!me.requiereCambio)window.SGAEFormularios.dialogo(el('own-password'),'Cambiar contraseña');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 window.SGAEFormularios.dialogo(el('cancel-own-account'),'Cancelar cuenta…');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un …
 el('profile-form').onsubmit=async e=>{e.preventDefault();try{const body=Object.fromEntries(new FormData(e.target));await api('/api/jefe/yo',{method:'PUT',body:JSON.stringify(body)});Object.assign(me,body);const summary=el('page-body').querySelector('.sgae-profile-summary');summary.querySelectorAll('dd').forEach((dd,i)=>dd.textContent=me[['nombres','paterno','materno','correo','telefono'][i]]||'Sin registrar');e.target.closest('dialog')?.close();notify('Datos de tu cuenta actualizados.');}catch(x){window.SGAEFormularios.aviso(e.target,x.message);}};
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un …
 el('own-password').onsubmit=async e=>{e.preventDefault();const {actual,nueva,confirmar}=Object.fromEntries(new FormData(e.target));if(nueva!==confirmar){window.SGAEFormularios.aviso(e.target,'Las contraseñas nuevas no coinciden.');return;}try{await api('/api/jefe/yo/clave',{method:'POST',body:JSON.stringify({actual,nueva})});if(me.requiereCambio){location.reload();return;}e.target.reset();e.target.closest('dialog')?.close();notify('Contraseña actualizada correctamente.');}catch(x){window.SGAEFormularios.aviso(e.target,x.message);}};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('cancel-own-account').onsubmit=async e=>{
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  e.preventDefault();if(!confirm('¿Seguro que deseas desactivar tu propia cuenta y cerrar la sesión?'))return;
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{await api('/api/jefe/yo/cancelar',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});location.replace('/');}
  catch(x){window.SGAEFormularios.aviso(e.target,x.message);}
 };
}


// [BÁSICO] Función/método renderMaestros: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderMaestros(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Gestión de Docentes','PERSONAL','Docentes con cuenta creada por Administración: asígnalos o cámbialos de grupo.');
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Ir a Grupos y cupos','line',()=>navigate('grupos'));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let maestros;
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la prote…
 try{ maestros=await api('/api/jefe/maestros'); }catch(e){ notify(e.message,true);el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-1", []);return; }
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la …
 if(!maestros.length){el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-2", []);renderMaestrosModales();return;}
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=maestros.map(m=>SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-2", [`${escapeH((m.titulo||'')+' '+(m.nombres||'')+' '+(m.primerApellido||'')).trim()}`, `${escapeH(m.segundoApellido||'')}`, `${escapeH(m.usuario_login||'—')}`, `${escapeH(m.numero_empleado||'—')}`, `${m.grupos_activos?`<span class="tag">${escapeH(m.grupos_activos)}</span>`:'<span style="color:#98a2b3">Sin grupo</span>'}`, `${m.estado==='Activo'?'background:#d1fae5;color:#065f46':'background:#fee2e2;color:#991b1b'}`, `${escapeH(m.estado||'—')}`, `${m.usuario_login&&m.estado==='Activo'
     ?SGAEIconos.boton('asignar','Asignar o cambiar grupo',`data-asignar-grupo="${Number(m.id_empleado)}"`,'primario')
     :SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-3", [])}`])).join('');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-3", [`${maestros.length}`, `${rows}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-asignar-grupo]').forEach(b=>b.addEventListener('click',()=>{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const m=maestros.find(x=>Number(x.id_empleado)===Number(b.dataset.asignarGrupo));
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   if(m)abrirAsignarGrupo(Number(m.id_empleado), [m.nombres,m.primerApellido].filter(Boolean).join(' '));
 }));
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 renderMaestrosModales();
}