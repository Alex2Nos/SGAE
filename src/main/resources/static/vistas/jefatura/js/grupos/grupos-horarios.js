// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/grupos/grupos-horarios.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.HorarioGrupo = (() => {
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const DIAS = [
   ['Lun','Lunes'],['Mar','Martes'],['Mié','Miércoles'],['Jue','Jueves'],
   ['Vie','Viernes'],['Sáb','Sábado'],['Dom','Domingo']
 ];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
normalizarDia = s => ({lun:'Lun',lunes:'Lun',mar:'Mar',martes:'Mar',mie:'Mié',miercoles:'Mié',jue:'Jue',jueves:'Jue',vie:'Vie',viernes:'Vie',sab:'Sáb',sabado:'Sáb',dom:'Dom',domingo:'Dom'})[
   String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase()];
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
hora = text => /^([01]\d|2[0-3]):[0-5]\d$/.test(text);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const PRIMERA='07:00', ULTIMA='22:00';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const   
// [BÁSICO] Prepara un valor llamado escape; se reutiliza en las instrucciones siguientes.
escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  
// [BÁSICO] Función/método interpretar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function interpretar(texto){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const txt=String(texto??'').trim();
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!txt)return new Map();
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const bloques=txt.split(/\s*;\s*/);
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const encontrados=new Map();
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const bloque of bloques){
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const m=bloque.match(/^(.+?)\s+(\d{1,2}:\d{2})\s*[-–—]\s*(\d{1,2}:\d{2})$/);
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
     if(!m)return null;
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const inicio=m[2].padStart(5,'0'),fin=m[3].padStart(5,'0');
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
     if(!hora(inicio)||!hora(fin)||inicio>=fin)return null;
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const nombres=m[1].split(/\s+(?:y|Y)\s+|\s*,\s*/);
     // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     for(const d of nombres){
       // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       const dia=normalizarDia(d);
       // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
       if(!dia||encontrados.has(dia))return null;
       // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
       encontrados.set(dia,{inicio,fin});
     }
   }
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return encontrados;
 }
 // [BÁSICO] Función/método opcionesLegadas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 function opcionesLegadas(original){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const m=String(original??'').trim().match(/^([\p{L}]+)\s*[-–—]\s*([\p{L}]+)\s+(\d{1,2}:\d{2})\s*[-–—]\s*(\d{1,2}:\d{2})$/u);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!m)return [];
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const a=DIAS.findIndex(([d])=>d===normalizarDia(m[1])),b=DIAS.findIndex(([d])=>d===normalizarDia(m[2]));
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const inicio=m[3].padStart(5,'0'),fin=m[4].padStart(5,'0');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(a<0||b<a||!hora(inicio)||!hora(fin)||inicio>=fin)return [];
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const crear=indices=>({label:indices.map(i=>DIAS[i][1]).join(', '),horario:indices.map(i=>`${DIAS[i][0]} ${inicio}-${fin}`).join('; ')});
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const extremos=a===b?[a]:[a,b],rango=Array.from({length:b-a+1},(_,i)=>a+i);
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return b-a>1?[crear(extremos),crear(rango)]:[crear(rango)];
 }
  
// [BÁSICO] Función/método html: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function html(inputId='edit-horario_texto',original=''){
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
   return SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-horarios#html-1", [`${escape(original)}`, `${escape(inputId)}`, `${escape(original)}`, `${DIAS.map(([clave,nombre])=>SGAEVistaHTML.render("vistas/jefatura/grupos/grupos-horarios#fragmento-1", [`${clave}`, `${clave}`, `${nombre}`, `${clave}`, `${nombre}`, `${clave}`, `${nombre}`])).join('')}`]);
 }
  
// [BÁSICO] Función/método cargar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function cargar(raiz,original){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const editor=raiz.matches?.('[data-horario-editor]')?raiz:raiz.querySelector('[data-horario-editor]');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!editor)return;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   editor.dataset.horarioOriginal=String(original??'');
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   editor.dataset.horarioEditado='false';
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const m=interpretar(original);
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const [dia] of DIAS){
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
     const check=editor.querySelector(`[data-horario-activo="${dia}"]`);
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const desde=editor.querySelector(`[data-horario-inicio="${dia}"]`);
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const hasta=editor.querySelector(`[data-horario-fin="${dia}"]`);
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const datos=m?.get(dia);
     // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
     check.checked=!!datos;
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     desde.value=datos?.inicio||'';hasta.value=datos?.fin||'';
     // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
     desde.disabled=hasta.disabled=!check.checked;
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     inhabilitarFin(desde,hasta);
   }
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const hidden=editor.querySelector('[name="horario_texto"]');
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   hidden.value=String(original??'');
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   actualizarAviso(editor,m===null);
 }
  
// [BÁSICO] Función/método inhabilitarFin: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function inhabilitarFin(desde,hasta){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   hasta.min=hora(desde.value)?desde.value:'07:01';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(hasta.value&&hora(desde.value)&&hasta.value<=desde.value)hasta.value='';
 }
  
// [BÁSICO] Función/método totalHoras: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function totalHoras(editor){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   let min=0;
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const [dia] of DIAS){
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(!editor.querySelector(`[data-horario-activo="${dia}"]`).checked)continue;
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const a=editor.querySelector(`[data-horario-inicio="${dia}"]`).value,b=editor.querySelector(`[data-horario-fin="${dia}"]`).value;
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(hora(a)&&hora(b)&&a<b)min+=(+b.slice(0,2)*60+ +b.slice(3))-(+a.slice(0,2)*60+ +a.slice(3));
   }
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return min/60;
 }
  
// [BÁSICO] Función/método actualizarAviso: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function actualizarAviso(editor,legado=false){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const aviso=editor.querySelector('.horario-leyenda');
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const old=editor.dataset.horarioOriginal||'';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(legado){
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     aviso.className='horario-leyenda horario-legado';
     // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
     aviso.textContent=`Horario anterior: ${old}. Confirma los días exactos antes de cambiar horario, lugar o docente.`;
     // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     for(const opcion of opcionesLegadas(old)){
       // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       const boton=document.createElement('button');boton.type='button';boton.className='btn';boton.textContent=opcion.label;
       // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
       boton.addEventListener('click',()=>{
         // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
         cargar(editor,opcion.horario);editor.dataset.horarioOriginal=old;editor.dataset.horarioEditado='true';actualizarAviso(editor);
       });aviso.append(' ',boton);
     }
   }else{
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     aviso.className='horario-leyenda';
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const dias=DIAS.filter(([d])=>editor.querySelector(`[data-horario-activo="${d}"]`).checked).length;
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const horas=totalHoras(editor);
     // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
     aviso.textContent=dias?`${dias} día(s) de clase · ${horas} hora(s) a la semana.`:'Sin días seleccionados; puedes guardarlo sin horario para asignarlo después.';
   }
 }
  
// [BÁSICO] Función/método montar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function montar(raiz){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const editor=raiz.matches?.('[data-horario-editor]')?raiz:raiz.querySelector('[data-horario-editor]');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!editor)return null;
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   cargar(editor,editor.dataset.horarioOriginal||'');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(editor.dataset.horarioVinculado==='1')return editor;
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   editor.dataset.horarioVinculado='1';
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const     
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
actualizar=(e)=>{
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
     if(!e.target.matches('[data-horario-activo],[data-horario-inicio],[data-horario-fin]'))return;
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     editor.dataset.horarioEditado='true';
     // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     for(const [dia] of DIAS){
       // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       const activo=editor.querySelector(`[data-horario-activo="${dia}"]`).checked;
       // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       const desde=editor.querySelector(`[data-horario-inicio="${dia}"]`),hasta=editor.querySelector(`[data-horario-fin="${dia}"]`);
       // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
       desde.disabled=hasta.disabled=!activo;
       // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
       inhabilitarFin(desde,hasta);
     }
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     actualizarAviso(editor);
   };
   // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
   editor.addEventListener('change',actualizar);
   // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
   editor.addEventListener('input',actualizar);
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return editor;
 }
  
// [BÁSICO] Función/método valor: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function valor(raiz,{obligatorio=false}={}){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const editor=raiz.matches?.('[data-horario-editor]')?raiz:raiz.querySelector('[data-horario-editor]');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   if(!editor)throw Error('No está disponible el editor de horarios.');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(editor.dataset.horarioEditado!=='true'){
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const old=editor.dataset.horarioOriginal||'';
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
     if(obligatorio&&!old)throw Error('Selecciona al menos un día de clase.');
     // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
     return old;
   }
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const partes=[];
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   for(const [dia,nombre] of DIAS){
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(!editor.querySelector(`[data-horario-activo="${dia}"]`).checked)continue;
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const desde=editor.querySelector(`[data-horario-inicio="${dia}"]`);
     // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const hasta=editor.querySelector(`[data-horario-fin="${dia}"]`);
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(!hora(desde.value)||!hora(hasta.value)){
       // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
       desde.focus();throw Error(`Selecciona ambas horas para ${nombre}.`);
     }
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(desde.value>=hasta.value){
       // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
       hasta.focus();throw Error(`La hora final de ${nombre} debe ser posterior a la inicial.`);
     }
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const limite=editor.dataset.selectivo==='true'?'23:00':ULTIMA;
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(desde.value<PRIMERA||hasta.value>limite){
       // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
       desde.focus();throw Error(`El horario de ${nombre} debe estar entre 07:00 y ${limite}.`);
     }
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const duracion=(Number(hasta.value.slice(0,2))*60+Number(hasta.value.slice(3)))-(Number(desde.value.slice(0,2))*60+Number(desde.value.slice(3)));
     // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
     if(duracion>8*60){
       // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
       hasta.focus();throw Error(`El horario de ${nombre} no puede durar más de 8 horas.`);
     }
     // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
     partes.push(`${dia} ${desde.value}-${hasta.value}`);
   }
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   if(obligatorio&&!partes.length)throw Error('Selecciona al menos un día de clase.');
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const texto=partes.join('; ');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
   if(texto.length>150)throw Error('El horario excede los 150 caracteres permitidos por SGCC_DB.');
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return texto;
 }
 // [BÁSICO] Función/método tipoGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una cole…
 function tipoGrupo(raiz,tipo){const editor=raiz.matches?.('[data-horario-editor]')?raiz:raiz.querySelector('[data-horario-editor]');if(!editor)return;const selectivo=tipo==='Selectivo';editor.dataset.selectivo=String(selectivo);editor.querySelectorAll('[data-horario-inicio]').forEach(x=>x.max=selectivo?'22:59':'21:59');editor.querySelectorAll('[data-horario-fin]').forEach(x=>x.max=selectivo?'23:00':'22:00');}
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return {html,interpretar,montar,cargar,valor,opcionesLegadas,tipoGrupo};
})();
