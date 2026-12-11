// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/formularios-simples.js.md
(function(root){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 'use strict';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const CAMPUS='America/Cancun';
 // [BÁSICO] Función/método partesFecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 function partesFecha(d){return Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:CAMPUS,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(d).map(p=>[p.type,p.value]));}
 // [BÁSICO] Función/método fecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function fecha(v,hora=false){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(v===null||v===undefined||v==='')return '—';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const s=String(v).trim();
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const m=s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::\d{2}(?:\.\d+)?)?)?$/);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(m)return `${m[3]}/${m[2]}/${m[1]}`+(hora&&m[4]?` ${m[4]}:${m[5]}`:'');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const d=typeof v==='number'?new Date(v):new Date(s);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!Number.isFinite(d.getTime()))return s;
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const p=partesFecha(d);return `${p.day}/${p.month}/${p.year}`+(hora?` ${p.hour}:${p.minute}`:'');
 }
 // [BÁSICO] Función/método fechaCampus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado fechaCampus; se reutiliza en las instrucciones siguientes.
 function fechaCampus(d=new Date()){const p=partesFecha(d);return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;}
 // [BÁSICO] Función/método estatusEvento: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function estatusEvento(inicio,fin,cancelado=false,ahora=fechaCampus()){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(cancelado)return 'Cancelado';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!inicio||!fin||fin<=inicio)return '';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(fin<=ahora)return 'Finalizado';
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return inicio<=ahora?'En curso':'Programado';
 }
 // [BÁSICO] Función/método actualizarEvento: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function actualizarEvento(contenedor){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
  const estado=contenedor.querySelector('#edit-estado_evento');if(!estado)return;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
  estado.value=estatusEvento(contenedor.querySelector('#edit-fecha_inicio')?.value,contenedor.querySelector('#edit-fecha_fin')?.value,estado.dataset.cancelado==='true');
 }
 // [BÁSICO] Función/método organizarEvento: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function organizarEvento(contenedor,cancelado){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
  const estado=contenedor.querySelector('#edit-estado_evento');if(!estado)return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  estado.dataset.cancelado=String(cancelado);const ordenar=['nombre_evento','fecha_inicio','fecha_fin','id_lugar','descripcion','publico','estado_evento'];
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const campos=new Map([...contenedor.querySelectorAll('[data-sgae-campo]')].map(x=>[x.dataset.sgaeCampo,x]));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la …
  for(const n of ordenar){const f=campos.get(n);if(f)contenedor.append(f);if(n==='id_lugar'){const mapa=contenedor.querySelector('#mapa-lugar-form');if(mapa)contenedor.append(mapa);}}
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones si…
  for(const n of ['fecha_inicio','fecha_fin'])contenedor.querySelector('#edit-'+n)?.addEventListener('input',()=>actualizarEvento(contenedor));
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  actualizarEvento(contenedor);
 }
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const IDIOMAS=[['es-MX','Español (México)'],['es','Español'],['yua','Maya yucateco'],['en','Inglés'],['fr','Francés'],['pt','Portugués'],['de','Alemán'],['it','Italiano'],['zh','Chino'],['ja','Japonés'],['nah','Náhuatl']];
 // [BÁSICO] Función/método idiomaHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function idiomaHTML(valor,atributos,esc){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const v=String(valor??''), conocido=IDIOMAS.some(([c])=>c===v), otro=!!v&&!conocido;
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
  return SGAEVistaHTML.render("compartido/formularios-simples#idiomaHTML-1", [`${IDIOMAS.map(([c,n])=>`<option value="${c}" ${v===c?'selected':''}>${esc(n)}</option>`).join('')}`, `${otro?'selected':''}`, `${atributos}`, `${esc(v)}`, `${otro?'':'hidden'}`]);
 }
 // [BÁSICO] Función/método montarIdioma: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function montarIdioma(contenedor){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
  const s=contenedor.querySelector('#sgae-idioma-opcion'),i=contenedor.querySelector('#edit-idioma_comunicacion');if(!s||!i)return;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const label=contenedor.querySelector('label[for="edit-idioma_comunicacion"]');if(label)label.htmlFor=s.id;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let otro=s.value==='__otro__'?i.value:'';
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  i.addEventListener('input',()=>{if(s.value==='__otro__')otro=i.value;});
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  s.addEventListener('change',()=>{const custom=s.value==='__otro__';i.hidden=!custom;i.value=custom?otro:s.value;i.dispatchEvent(new Event('input',{bubbles:true}));if(custom)i.focus();});
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  i.addEventListener('invalid',()=>{i.hidden=false;s.value='__otro__';});
 }
 // [BÁSICO] Función/método organizarEstudiante: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function organizarEstudiante(contenedor){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const campos=new Map([...contenedor.querySelectorAll('[data-sgae-campo]')].map(x=>[x.dataset.sgaeCampo,x]));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const grupos=[['Datos principales',['numero_control','nombreLegalEstudiante','primerApellidoLegalEstudiante','segundoApellidoLegalEstudiante']],['Datos escolares',['id_carrera','semestre_actual','id_turno','id_periodo_ingreso','situacion_registro']],['Contacto',['correoEstudiante','telefono_internacional']]];
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres e…
  for(const [titulo,nombres] of grupos){const h=document.createElement('h3');h.className='sgae-form-heading full';h.textContent=titulo;contenedor.append(h);for(const n of nombres)if(campos.has(n))contenedor.append(campos.get(n));}
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const d=document.createElement('details');d.className='sgae-optional full';const titulo=document.createElement('summary');titulo.textContent='Datos opcionales (género, nacionalidad e idioma)';d.append(titulo);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const grid=document.createElement('div');grid.className='sgae-optional-grid';d.append(grid);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.…
  for(const n of ['id_genero','pais_nacionalidad','idioma_comunicacion'])if(campos.has(n))grid.append(campos.get(n));
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  d.addEventListener('invalid',()=>{d.open=true;},true);contenedor.append(d);
 }
 // [BÁSICO] Función/método aviso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos…
 function aviso(form,mensaje){let msg=form.querySelector('.sgae-dialog-notice');if(!msg){msg=document.createElement('p');msg.className='sgae-dialog-notice full';msg.setAttribute('role','alert');form.append(msg);}msg.textContent=mensaje||'';msg.hidden=!mensaje;}
 // [BÁSICO] Función/método verClave: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function verClave(form){
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return ant…
  const inputs=[...form.querySelectorAll('input[type=password]')];if(!inputs.length)return;inputs.forEach(x=>x.dataset.sgaePassword='true');
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  const label=document.createElement('label');label.className='sgae-show-password full';const cb=document.createElement('input');cb.type='checkbox';label.append(cb,document.createTextNode(' Mostrar contraseñas'));form.append(label);
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  cb.addEventListener('change',()=>inputs.forEach(x=>x.type=cb.checked?'text':'password'));
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  form.addEventListener('reset',()=>{inputs.forEach(x=>x.type='password');cb.checked=false;});
 }
 // [BÁSICO] Función/método dialogo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function dialogo(form,titulo){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!form||typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function')return;
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const wrap=document.createElement('div');wrap.className='sgae-account-action';const trigger=document.createElement('button');trigger.type='button';trigger.className='btn btn-line';trigger.textContent=titulo;wrap.append(trigger);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const d=document.createElement('dialog');d.className='sgae-account-dialog';const head=document.createElement('div');head.className='editor-head';const h=document.createElement('h2');h.textContent=titulo;h.id=form.id+'-dialog-title';d.setAttribute('aria-labelledby',h.id);const close=document.createElement('button');close.type='button';close.className='btn btn-line';close.textContent='Cerrar';head.append(h,close);d.append(head);form.before(wrap);wrap.append(d);d.append(form);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const controls=()=>[...form.querySelectorAll('input,select,textarea')].filter(x=>x.name||x.id);
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const capturar=()=>controls().map(x=>[x,x.value,x.checked]);let inicial=[];
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const salir=()=>{const dirty=inicial.some(([x,v,c])=>x.value!==v||x.checked!==c);if(dirty&&!confirm('Hay cambios sin guardar. ¿Cerrar de todas maneras?'))return;for(const [x,v,c] of inicial){x.value=v;x.checked=c;}d.close();};
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  trigger.addEventListener('click',()=>{aviso(form,'');inicial=capturar();d.showModal();});close.addEventListener('click',salir);d.addEventListener('cancel',e=>{e.preventDefault();salir();});
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, ses…
  d.addEventListener('close',()=>{if(form.querySelector('input[autocomplete=current-password]'))form.reset();});
 }
 // [BÁSICO] Función/método limpiarBusqueda: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function limpiarBusqueda(input){
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código q…
  if(!input||input.dataset.sgaeLimpiar)return;input.dataset.sgaeLimpiar='1';const b=document.createElement('button');b.type='button';b.className='btn btn-line sgae-clear-search';b.textContent='Limpiar';b.setAttribute('aria-label','Limpiar búsqueda');input.after(b);b.addEventListener('click',()=>{input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();});
 }
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 root.SGAEFormularios={fecha,fechaCampus,estatusEvento,actualizarEvento,organizarEvento,organizarEstudiante,idiomaHTML,montarIdioma,limpiarBusqueda,aviso,verClave,dialogo};
})(typeof window!=='undefined'?window:globalThis);
