/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/jefatura/js/grupos/grupos-horarios.js
 * PARA QUÉ SIRVE: Acciones de jefatura: grupos horarios. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L77–78 | Función normalizarDia | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: s | llamadas: String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase, String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim, String(s).normalize('NFD').replace, String(s).normalize, String | controles/rutas:
 * L82 | Función hora | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: text | llamadas: /^([01]\d|2[0-3]):[0-5]\d$/.test | controles/rutas:
 * L86 | Función escape | Comprueba una condición que otras funciones utilizan. | Entradas: s | llamadas: String(s ?? '').replace, String | controles/rutas:
 * L94–112 | Función interpretar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: texto | llamadas: String(texto??'').trim, String, txt.split, bloque.match, m[2].padStart, m[3].padStart, hora, m[1].split, normalizarDia, encontrados.has, encontrados.set | controles/rutas:
 * L116–127 | Función opcionesLegadas | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: original | llamadas: String(original??'').trim().match, String(original??'').trim, String, DIAS.findIndex, normalizarDia, m[3].padStart, m[4].padStart, hora, indices.map(i=>DIAS[i][1]).join, indices.map, indices.map(i=>`${DIAS[i][0]} ${inicio}-${fin}`).join, Array.from | controles/rutas:
 * L124 | Función crear | Recibe o prepara una operación de registro; revise las llamadas y el resultado. | Entradas: indices | llamadas: indices.map(i=>DIAS[i][1]).join, indices.map, indices.map(i=>`${DIAS[i][0]} ${inicio}-${fin}`).join | controles/rutas:
 * L132–134 | Función html | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: inputId, original | llamadas: SGAEVistaHTML.render, escape, DIAS.map(([clave,nombre])=>SGAEVistaHTML.render ("vistas/jefatura/grupos/grupos-horarios#fragmento-1", [`${clave}`, `${clave}`, `${nombre}`, `${clave}`, `${nombre}`, `${clave}`, `${nombre}`])).join, DIAS.map | controles/rutas: vistas/jefatura/grupos/grupos-horarios#html-1, , vistas/jefatura/grupos/grupos-horarios#fragmento-1 | Buscar también: src/main/resources/static/vistas/jefatura/pestanas/plantillas/grupos/grupos-horarios.html:24 (Plantilla); src/main/resources/static/vistas/jefatura/pestanas/plantillas/grupos/grupos-horarios.html:34 (Plantilla)
 * L139–158 | Función cargar | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: raiz, original | llamadas: raiz.matches, raiz.querySelector, String, interpretar, editor.querySelector, m?.get, inhabilitarFin, actualizarAviso | controles/rutas: [data-horario-editor], [data-horario-activo="${dia}"], [data-horario-inicio="${dia}"], [data-horario-fin="${dia}"], [name="horario_texto"]
 * L140 | Control [data-horario-editor] | Localiza este elemento en el documento HTML.
 * L155 | Control [name= | Localiza este elemento en el documento HTML.
 * L163–166 | Función inhabilitarFin | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: desde, hasta | llamadas: hora | controles/rutas:
 * L170–178 | Función totalHoras | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: editor | llamadas: editor.querySelector, hora, b.slice, a.slice | controles/rutas: [data-horario-activo="${dia}"], [data-horario-inicio="${dia}"], [data-horario-fin="${dia}"]
 * L183–202 | Función actualizarAviso | Interviene en una modificación; revise qué datos recibe y a dónde los envía. | Entradas: editor, legado | llamadas: editor.querySelector, opcionesLegadas, document.createElement, boton.addEventListener, cargar, actualizarAviso, aviso.append, DIAS.filter, totalHoras | controles/rutas: .horario-leyenda, click, [data-horario-activo="${d}"]
 * L184 | Control .horario-leyenda | Localiza este elemento en el documento HTML.
 * L207–232 | Función montar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: raiz | llamadas: raiz.matches, raiz.querySelector, cargar, e.target.matches, editor.querySelector, inhabilitarFin, actualizarAviso, editor.addEventListener | controles/rutas: [data-horario-editor], [data-horario-activo="${dia}"], [data-horario-inicio="${dia}"], [data-horario-fin="${dia}"], change, input | Buscar también: src/main/resources/static/vistas/jefatura/pestanas/grupos/listado.html:22 (HTML); src/main/resources/static/vistas/jefatura/pestanas/horarios-lugares/listado.html:24 (HTML); src/main/resources/static/vistas/jefatura/pestanas/plantillas/catalogos-comunes/05-render-resource.html:68 (HTML)
 * L208 | Control [data-horario-editor] | Localiza este elemento en el documento HTML.
 * L217–227 | Función actualizar | Interviene en una modificación; revise qué datos recibe y a dónde los envía. | Entradas: e | llamadas: e.target.matches, editor.querySelector, inhabilitarFin, actualizarAviso | controles/rutas: [data-horario-activo="${dia}"], [data-horario-inicio="${dia}"], [data-horario-fin="${dia}"]
 * L237–270 | Función valor | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: raiz, {obligatorio=false} | llamadas: raiz.matches, raiz.querySelector, Error, editor.querySelector, hora, desde.focus, hasta.focus, Number, hasta.value.slice, desde.value.slice, partes.push, partes.join | controles/rutas: [data-horario-editor], [data-horario-activo="${dia}"], [data-horario-inicio="${dia}"], [data-horario-fin="${dia}"]
 * L238 | Control [data-horario-editor] | Localiza este elemento en el documento HTML.
 * L275 | Control [data-horario-editor] | Localiza este elemento en el documento HTML.
 * L275 | Control [data-horario-fin] | Localiza este elemento en el documento HTML.
 * L275 | Control [data-horario-inicio] | Localiza este elemento en el documento HTML.
 * L275 | Función tipoGrupo | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: raiz, tipo | llamadas: raiz.matches, raiz.querySelector, String, editor.querySelectorAll('[data-horario-inicio]').forEach, editor.querySelectorAll, editor.querySelectorAll('[data-horario-fin]').forEach | controles/rutas: [data-horario-editor], [data-horario-inicio], [data-horario-fin]
 */



/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/grupos/grupos-horarios.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE grupos-horarios.js
 * Archivo: src/main/resources/static/vistas/jefatura/js/grupos/grupos-horarios.js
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
 * SGAE - grupos-horarios.js | Vista jefatura.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE · Jefatura: único editor de horario para grupos y actividades.
 * Persistencia: dbo.grupo.horario_texto, sin nueva tabla ni migración.
 * Horarios antiguos ilegibles se preservan hasta modificación explícita.
 * Cada día seleccionado dispone de inicio y fin independientes.
 */
'use strict';
window.HorarioGrupo = (() => {
 const DIAS = [
   ['Lun','Lunes'],['Mar','Martes'],['Mié','Miércoles'],['Jue','Jueves'],
   ['Vie','Viernes'],['Sáb','Sábado'],['Dom','Domingo']
 ];
 // GUÍA: Auxiliar de normalizar dia: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: s.
 const   
normalizarDia = s => ({lun:'Lun',lunes:'Lun',mar:'Mar',martes:'Mar',mie:'Mié',miercoles:'Mié',jue:'Jue',jueves:'Jue',vie:'Vie',viernes:'Vie',sab:'Sáb',sabado:'Sáb',dom:'Dom',domingo:'Dom'})[
   String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase()];
 // GUÍA: Auxiliar de hora: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: text.
 const   
hora = text => /^([01]\d|2[0-3]):[0-5]\d$/.test(text);
 // Horarios institucionales con precisión de 1 minuto; la BD guarda HH:mm.
 const PRIMERA='07:00', ULTIMA='22:00';
 const   
escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

 /** Acepta el nuevo formato y formas legadas sin ambigüedad ("Lun y Mié").
  * "Lun-Mie" se deja para cotejo manual: puede ser un rango o solo dos días.
  */
  
// GUÍA: Convierte el texto de horario en días e intervalos estructurados; devuelve un resultado nulo si no puede interpretarlo de forma válida.
// Entradas: texto.
function interpretar(texto){
   const txt=String(texto??'').trim();
   if(!txt)return new Map();
   const bloques=txt.split(/\s*;\s*/);
   const encontrados=new Map();
   for(const bloque of bloques){
     const m=bloque.match(/^(.+?)\s+(\d{1,2}:\d{2})\s*[-–—]\s*(\d{1,2}:\d{2})$/);
     if(!m)return null;
     const inicio=m[2].padStart(5,'0'),fin=m[3].padStart(5,'0');
     if(!hora(inicio)||!hora(fin)||inicio>=fin)return null;
     const nombres=m[1].split(/\s+(?:y|Y)\s+|\s*,\s*/);
     for(const d of nombres){
       const dia=normalizarDia(d);
       if(!dia||encontrados.has(dia))return null;
       encontrados.set(dia,{inicio,fin});
     }
   }
   return encontrados;
 }
 // UI3: propone dos interpretaciones, sin seleccionar ni guardar ninguna por defecto.
 // GUÍA: Propone interpretaciones de un rango antiguo de días sin elegir ni guardar automáticamente ninguna.
 // Entradas: original.
 function opcionesLegadas(original){
   const m=String(original??'').trim().match(/^([\p{L}]+)\s*[-–—]\s*([\p{L}]+)\s+(\d{1,2}:\d{2})\s*[-–—]\s*(\d{1,2}:\d{2})$/u);
   if(!m)return [];
   const a=DIAS.findIndex(([d])=>d===normalizarDia(m[1])),b=DIAS.findIndex(([d])=>d===normalizarDia(m[2]));
   const inicio=m[3].padStart(5,'0'),fin=m[4].padStart(5,'0');
   if(a<0||b<a||!hora(inicio)||!hora(fin)||inicio>=fin)return [];
   // GUÍA: Operación de crear. Revisar sus entradas y las comprobaciones que preceden a la operación.
   // Entradas: indices.
   const crear=indices=>({label:indices.map(i=>DIAS[i][1]).join(', '),horario:indices.map(i=>`${DIAS[i][0]} ${inicio}-${fin}`).join('; ')});
   const extremos=a===b?[a]:[a,b],rango=Array.from({length:b-a+1},(_,i)=>a+i);
   return b-a>1?[crear(extremos),crear(rango)]:[crear(rango)];
 }
  
// GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: inputId='edit-horario_texto', original=''.
function html(inputId='edit-horario_texto',original=''){
   return SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-horarios#html-1", [`${escape(original)}`, `${escape(inputId)}`, `${escape(original)}`, `${DIAS.map(([clave,nombre])=>SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-horarios#fragmento-1", [`${clave}`, `${clave}`, `${nombre}`, `${clave}`, `${nombre}`, `${clave}`, `${nombre}`])).join('')}`]);
 }
  
// GUÍA: Consulta o preparación de cargar. Revisar los criterios de selección y el resultado que usa la función llamadora.
// Busca elementos: [data-horario-editor], [name=.
// Entradas: raiz, original.
function cargar(raiz,original){
   const editor=raiz.matches?.('[data-horario-editor]')?raiz:raiz.querySelector('[data-horario-editor]');
   if(!editor)return;
   editor.dataset.horarioOriginal=String(original??'');
   editor.dataset.horarioEditado='false';
   const m=interpretar(original);
   for(const [dia] of DIAS){
     const check=editor.querySelector(`[data-horario-activo="${dia}"]`);
     const desde=editor.querySelector(`[data-horario-inicio="${dia}"]`);
     const hasta=editor.querySelector(`[data-horario-fin="${dia}"]`);
     const datos=m?.get(dia);
     check.checked=!!datos;
     desde.value=datos?.inicio||'';hasta.value=datos?.fin||'';
     desde.disabled=hasta.disabled=!check.checked;
     inhabilitarFin(desde,hasta);
   }
   const hidden=editor.querySelector('[name="horario_texto"]');
   hidden.value=String(original??'');
   actualizarAviso(editor,m===null);
 }
 /** La hora final debe superar al inicio. En inputs time no existen options que deshabilitar. */
  
// GUÍA: Ajusta las restricciones de la hora final tomando como referencia la hora inicial.
// Entradas: desde, hasta.
function inhabilitarFin(desde,hasta){
   hasta.min=hora(desde.value)?desde.value:'07:01';
   if(hasta.value&&hora(desde.value)&&hasta.value<=desde.value)hasta.value='';
 }
  
// GUÍA: Auxiliar de total horas: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: editor.
function totalHoras(editor){
   let min=0;
   for(const [dia] of DIAS){
     if(!editor.querySelector(`[data-horario-activo="${dia}"]`).checked)continue;
     const a=editor.querySelector(`[data-horario-inicio="${dia}"]`).value,b=editor.querySelector(`[data-horario-fin="${dia}"]`).value;
     if(hora(a)&&hora(b)&&a<b)min+=(+b.slice(0,2)*60+ +b.slice(3))-(+a.slice(0,2)*60+ +a.slice(3));
   }
   return min/60;
 }
  
// GUÍA: Operación de actualizar aviso. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Conecta eventos del navegador con acciones. Busca elementos: .horario-leyenda.
// Entradas: editor, legado=false.
function actualizarAviso(editor,legado=false){
   const aviso=editor.querySelector('.horario-leyenda');
   const old=editor.dataset.horarioOriginal||'';
   if(legado){
     aviso.className='horario-leyenda horario-legado';
     aviso.textContent=`Horario anterior: ${old}. Confirma los días exactos antes de cambiar horario, lugar o docente.`;
     for(const opcion of opcionesLegadas(old)){
       const boton=document.createElement('button');boton.type='button';boton.className='btn';boton.textContent=opcion.label;
       boton.addEventListener('click',()=>{
         // Cargar controles con la elección; conservar el original hasta que el usuario guarde.
         cargar(editor,opcion.horario);editor.dataset.horarioOriginal=old;editor.dataset.horarioEditado='true';actualizarAviso(editor);
       });aviso.append(' ',boton);
     }
   }else{
     aviso.className='horario-leyenda';
     const dias=DIAS.filter(([d])=>editor.querySelector(`[data-horario-activo="${d}"]`).checked).length;
     const horas=totalHoras(editor);
     aviso.textContent=dias?`${dias} día(s) de clase · ${horas} hora(s) a la semana.`:'Sin días seleccionados; puedes guardarlo sin horario para asignarlo después.';
   }
 }
  
// GUÍA: Auxiliar de montar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Conecta eventos del navegador con acciones. Busca elementos: [data-horario-editor], [data-horario-activo],[data-horario-inicio],[data-horario-fin].
// Entradas: raiz.
function montar(raiz){
   const editor=raiz.matches?.('[data-horario-editor]')?raiz:raiz.querySelector('[data-horario-editor]');
   if(!editor)return null;
   cargar(editor,editor.dataset.horarioOriginal||'');
   if(editor.dataset.horarioVinculado==='1')return editor;
   editor.dataset.horarioVinculado='1';
   // GUÍA: Operación de actualizar. Revisar sus entradas y las comprobaciones que preceden a la operación.
   // Busca elementos: [data-horario-activo],[data-horario-inicio],[data-horario-fin].
   // Entradas: e.
   const     
actualizar=(e)=>{
     if(!e.target.matches('[data-horario-activo],[data-horario-inicio],[data-horario-fin]'))return;
     editor.dataset.horarioEditado='true';
     for(const [dia] of DIAS){
       const activo=editor.querySelector(`[data-horario-activo="${dia}"]`).checked;
       const desde=editor.querySelector(`[data-horario-inicio="${dia}"]`),hasta=editor.querySelector(`[data-horario-fin="${dia}"]`);
       desde.disabled=hasta.disabled=!activo;
       inhabilitarFin(desde,hasta);
     }
     actualizarAviso(editor);
   };
   editor.addEventListener('change',actualizar);
   // También responde al ajuste directo de minutos antes de perder el foco.
   editor.addEventListener('input',actualizar);
   return editor;
 }
  
// GUÍA: Auxiliar de valor: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: [data-horario-editor].
// Entradas: raiz, {obligatorio=false}={}.
function valor(raiz,{obligatorio=false}={}){
   const editor=raiz.matches?.('[data-horario-editor]')?raiz:raiz.querySelector('[data-horario-editor]');
   if(!editor)throw Error('No está disponible el editor de horarios.');
   if(editor.dataset.horarioEditado!=='true'){
     const old=editor.dataset.horarioOriginal||'';
     if(obligatorio&&!old)throw Error('Selecciona al menos un día de clase.');
     return old;
   }
   const partes=[];
   for(const [dia,nombre] of DIAS){
     if(!editor.querySelector(`[data-horario-activo="${dia}"]`).checked)continue;
     const desde=editor.querySelector(`[data-horario-inicio="${dia}"]`);
     const hasta=editor.querySelector(`[data-horario-fin="${dia}"]`);
     if(!hora(desde.value)||!hora(hasta.value)){
       desde.focus();throw Error(`Selecciona ambas horas para ${nombre}.`);
     }
     if(desde.value>=hasta.value){
       hasta.focus();throw Error(`La hora final de ${nombre} debe ser posterior a la inicial.`);
     }
     const limite=editor.dataset.selectivo==='true'?'23:00':ULTIMA;
     if(desde.value<PRIMERA||hasta.value>limite){
       desde.focus();throw Error(`El horario de ${nombre} debe estar entre 07:00 y ${limite}.`);
     }
     const duracion=(Number(hasta.value.slice(0,2))*60+Number(hasta.value.slice(3)))-(Number(desde.value.slice(0,2))*60+Number(desde.value.slice(3)));
     if(duracion>8*60){
       hasta.focus();throw Error(`El horario de ${nombre} no puede durar más de 8 horas.`);
     }
     partes.push(`${dia} ${desde.value}-${hasta.value}`);
   }
   if(obligatorio&&!partes.length)throw Error('Selecciona al menos un día de clase.');
   const texto=partes.join('; ');
   if(texto.length>150)throw Error('El horario excede los 150 caracteres permitidos por la base de datos.');
   return texto;
 }
 // UI5: el límite se ajusta al tipo de grupo, no se elimina la validación.
 // GUÍA: Auxiliar de tipo grupo: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Busca elementos: [data-horario-editor], [data-horario-inicio], [data-horario-fin].
 // Entradas: raiz, tipo.
 function tipoGrupo(raiz,tipo){const editor=raiz.matches?.('[data-horario-editor]')?raiz:raiz.querySelector('[data-horario-editor]');if(!editor)return;const selectivo=tipo==='Selectivo';editor.dataset.selectivo=String(selectivo);editor.querySelectorAll('[data-horario-inicio]').forEach(x=>x.max=selectivo?'22:59':'21:59');editor.querySelectorAll('[data-horario-fin]').forEach(x=>x.max=selectivo?'23:00':'22:00');}
 return {html,interpretar,montar,cargar,valor,opcionesLegadas,tipoGrupo};
})();
