/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: formularios simples. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/compartido/pestanas/plantillas/formularios-simples.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   partesFecha, fecha, fechaCampus, estatusEvento, actualizarEvento, organizarEvento
 *   idiomaHTML, montarIdioma, organizarEstudiante, aviso, verClave, dialogo
 *   controls, capturar, salir, limpiarBusqueda
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   #edit-estado_evento, #edit-fecha_fin, #edit-fecha_inicio, [data-sgae-campo]
 *   #mapa-lugar-form, #edit-, #edit-idioma_comunicacion, #sgae-idioma-opcion
 *   label[for=, .sgae-dialog-notice, input[type=password], input,select,textarea
 *   input[autocomplete=current-password]
 */
/* UI13.29 — helpers de presentación. Sin cambios de contratos HTTP ni SQL. */
(function(root){
 'use strict';
 const CAMPUS='America/Cancun';
 // GUÍA: Auxiliar de partes fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: d.
 function partesFecha(d){return Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:CAMPUS,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(d).map(p=>[p.type,p.value]));}
 // GUÍA: Auxiliar de fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: v, hora=false.
 function fecha(v,hora=false){
  if(v===null||v===undefined||v==='')return '—';
  const s=String(v).trim();
  // Fechas de calendario y valores SQL sin offset conservan su fecha/hora de pared.
  const m=s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::\d{2}(?:\.\d+)?)?)?$/);
  if(m)return `${m[3]}/${m[2]}/${m[1]}`+(hora&&m[4]?` ${m[4]}:${m[5]}`:'');
  const d=typeof v==='number'?new Date(v):new Date(s);
  if(!Number.isFinite(d.getTime()))return s;
  const p=partesFecha(d);return `${p.day}/${p.month}/${p.year}`+(hora?` ${p.hour}:${p.minute}`:'');
 }
 // GUÍA: Auxiliar de fecha campus: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: d=new Date().
 function fechaCampus(d=new Date()){const p=partesFecha(d);return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}`;}
 // GUÍA: Comprobación de estatus evento. Revisar qué condición permite o impide continuar antes de modificarla.
 // Entradas: inicio, fin, cancelado=false, ahora=fechaCampus().
 function estatusEvento(inicio,fin,cancelado=false,ahora=fechaCampus()){
  if(cancelado)return 'Cancelado';
  if(!inicio||!fin||fin<=inicio)return '';
  if(fin<=ahora)return 'Finalizado';
  return inicio<=ahora?'En curso':'Programado';
 }
 // GUÍA: Operación de actualizar evento. Revisar sus entradas y las comprobaciones que preceden a la operación.
 // Busca elementos: #edit-estado_evento, #edit-fecha_inicio, #edit-fecha_fin.
 // Entradas: contenedor.
 function actualizarEvento(contenedor){
  const estado=contenedor.querySelector('#edit-estado_evento');if(!estado)return;
  estado.value=estatusEvento(contenedor.querySelector('#edit-fecha_inicio')?.value,contenedor.querySelector('#edit-fecha_fin')?.value,estado.dataset.cancelado==='true');
 }
 // GUÍA: Auxiliar de organizar evento: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Conecta eventos del navegador con acciones. Busca elementos: #edit-estado_evento, [data-sgae-campo], #mapa-lugar-form, #edit-.
 // Entradas: contenedor, cancelado.
 function organizarEvento(contenedor,cancelado){
  const estado=contenedor.querySelector('#edit-estado_evento');if(!estado)return;
  estado.dataset.cancelado=String(cancelado);const ordenar=['nombre_evento','fecha_inicio','fecha_fin','id_lugar','descripcion','publico','estado_evento'];
  const campos=new Map([...contenedor.querySelectorAll('[data-sgae-campo]')].map(x=>[x.dataset.sgaeCampo,x]));
  for(const n of ordenar){const f=campos.get(n);if(f)contenedor.append(f);if(n==='id_lugar'){const mapa=contenedor.querySelector('#mapa-lugar-form');if(mapa)contenedor.append(mapa);}}
  for(const n of ['fecha_inicio','fecha_fin'])contenedor.querySelector('#edit-'+n)?.addEventListener('input',()=>actualizarEvento(contenedor));
  actualizarEvento(contenedor);
 }
 const IDIOMAS=[['es-MX','Español (México)'],['es','Español'],['yua','Maya yucateco'],['en','Inglés'],['fr','Francés'],['pt','Portugués'],['de','Alemán'],['it','Italiano'],['zh','Chino'],['ja','Japonés'],['nah','Náhuatl']];
 // GUÍA: Auxiliar de idioma HTML: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
 // Entradas: valor, atributos, esc.
 function idiomaHTML(valor,atributos,esc){
  const v=String(valor??''), conocido=IDIOMAS.some(([c])=>c===v), otro=!!v&&!conocido;
  return SGAEVistaHTML.render("compartido/formularios-simples#idiomaHTML-1", [`${IDIOMAS.map(([c,n])=>SGAEVistaHTML.render("compartido/formularios-simples#html-local-1", [`${c}`, `${v===c?'selected':''}`, `${esc(n)}`])).join('')}`, `${otro?'selected':''}`, `${atributos}`, `${esc(v)}`, `${otro?'':'hidden'}`]);
 }
 // GUÍA: Auxiliar de montar idioma: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Conecta eventos del navegador con acciones. Busca elementos: #sgae-idioma-opcion, #edit-idioma_comunicacion, label[for=.
 // Entradas: contenedor.
 function montarIdioma(contenedor){
  const s=contenedor.querySelector('#sgae-idioma-opcion'),i=contenedor.querySelector('#edit-idioma_comunicacion');if(!s||!i)return;
  const label=contenedor.querySelector('label[for="edit-idioma_comunicacion"]');if(label)label.htmlFor=s.id;
  let otro=s.value==='__otro__'?i.value:'';
  i.addEventListener('input',()=>{if(s.value==='__otro__')otro=i.value;});
  s.addEventListener('change',()=>{const custom=s.value==='__otro__';i.hidden=!custom;i.value=custom?otro:s.value;i.dispatchEvent(new Event('input',{bubbles:true}));if(custom)i.focus();});
  i.addEventListener('invalid',()=>{i.hidden=false;s.value='__otro__';});
 }
 // GUÍA: Auxiliar de organizar estudiante: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Conecta eventos del navegador con acciones. Busca elementos: [data-sgae-campo].
 // Entradas: contenedor.
 function organizarEstudiante(contenedor){
  const campos=new Map([...contenedor.querySelectorAll('[data-sgae-campo]')].map(x=>[x.dataset.sgaeCampo,x]));
  const grupos=[['Datos principales',['numero_control','nombreLegalEstudiante','primerApellidoLegalEstudiante','segundoApellidoLegalEstudiante']],['Datos escolares',['id_carrera','semestre_actual','id_turno','id_periodo_ingreso','situacion_registro']],['Contacto',['correoEstudiante','telefono_internacional']]];
  for(const [titulo,nombres] of grupos){const h=document.createElement('h3');h.className='sgae-form-heading full';h.textContent=titulo;contenedor.append(h);for(const n of nombres)if(campos.has(n))contenedor.append(campos.get(n));}
  const d=document.createElement('details');d.className='sgae-optional full';const titulo=document.createElement('summary');titulo.textContent='Datos opcionales (género, nacionalidad e idioma)';d.append(titulo);
  const grid=document.createElement('div');grid.className='sgae-optional-grid';d.append(grid);
  for(const n of ['id_genero','pais_nacionalidad','idioma_comunicacion'])if(campos.has(n))grid.append(campos.get(n));
  // Abrir antes de enfocar un campo inválido; nunca deshabilitar/omitir valores plegados.
  d.addEventListener('invalid',()=>{d.open=true;},true);contenedor.append(d);
 }
 // GUÍA: Auxiliar de aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: .sgae-dialog-notice.
 // Entradas: form, mensaje.
 function aviso(form,mensaje){let msg=form.querySelector('.sgae-dialog-notice');if(!msg){msg=document.createElement('p');msg.className='sgae-dialog-notice full';msg.setAttribute('role','alert');form.append(msg);}msg.textContent=mensaje||'';msg.hidden=!mensaje;}
 // GUÍA: Auxiliar de ver clave: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Conecta eventos del navegador con acciones. Busca elementos: input[type=password].
 // Entradas: form.
 function verClave(form){
  const inputs=[...form.querySelectorAll('input[type=password]')];if(!inputs.length)return;inputs.forEach(x=>x.dataset.sgaePassword='true');
  const label=document.createElement('label');label.className='sgae-show-password full';const cb=document.createElement('input');cb.type='checkbox';label.append(cb,document.createTextNode(' Mostrar contraseñas'));form.append(label);
  cb.addEventListener('change',()=>inputs.forEach(x=>x.type=cb.checked?'text':'password'));
  form.addEventListener('reset',()=>{inputs.forEach(x=>x.type='password');cb.checked=false;});
 }
 // GUÍA: Auxiliar de dialogo: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Conecta eventos del navegador con acciones. Busca elementos: input,select,textarea, input[autocomplete=current-password].
 // Entradas: form, titulo.
 function dialogo(form,titulo){
  if(!form||typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function')return;
  const wrap=document.createElement('div');wrap.className='sgae-account-action';const trigger=document.createElement('button');trigger.type='button';trigger.className='btn btn-line';trigger.textContent=titulo;wrap.append(trigger);
  const d=document.createElement('dialog');d.className='sgae-account-dialog';const head=document.createElement('div');head.className='editor-head';const h=document.createElement('h2');h.textContent=titulo;h.id=form.id+'-dialog-title';d.setAttribute('aria-labelledby',h.id);const close=document.createElement('button');close.type='button';close.className='btn btn-line';close.textContent='Cerrar';head.append(h,close);d.append(head);form.before(wrap);wrap.append(d);d.append(form);
  // GUÍA: Auxiliar de controls: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Busca elementos: input,select,textarea.
  const controls=()=>[...form.querySelectorAll('input,select,textarea')].filter(x=>x.name||x.id);
  // GUÍA: Auxiliar de capturar: revisar la transformación de entradas y el resultado utilizado por el módulo.
  const capturar=()=>controls().map(x=>[x,x.value,x.checked]);let inicial=[];
  // GUÍA: Auxiliar de salir: revisar la transformación de entradas y el resultado utilizado por el módulo.
  const salir=()=>{const dirty=inicial.some(([x,v,c])=>x.value!==v||x.checked!==c);if(dirty&&!confirm('Hay cambios sin guardar. ¿Cerrar de todas maneras?'))return;for(const [x,v,c] of inicial){x.value=v;x.checked=c;}d.close();};
  trigger.addEventListener('click',()=>{aviso(form,'');inicial=capturar();d.showModal();});close.addEventListener('click',salir);d.addEventListener('cancel',e=>{e.preventDefault();salir();});
  d.addEventListener('close',()=>{if(form.querySelector('input[autocomplete=current-password]'))form.reset();});
 }
 // GUÍA: Auxiliar de limpiar busqueda: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Conecta eventos del navegador con acciones.
 // Entradas: input.
 function limpiarBusqueda(input){
  if(!input||input.dataset.sgaeLimpiar)return;input.dataset.sgaeLimpiar='1';const b=document.createElement('button');b.type='button';b.className='btn btn-line sgae-clear-search';b.textContent='Limpiar';b.setAttribute('aria-label','Limpiar búsqueda');input.after(b);b.addEventListener('click',()=>{input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();});
 }
 root.SGAEFormularios={fecha,fechaCampus,estatusEvento,actualizarEvento,organizarEvento,organizarEstudiante,idiomaHTML,montarIdioma,limpiarBusqueda,aviso,verClave,dialogo};
})(typeof window!=='undefined'?window:globalThis);
