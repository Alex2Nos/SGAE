// [BÁSICO] Código de alumno que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/alumno/js/mis-datos.js.md

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(function(global){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 'use strict';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const vacio=s=>s===null||s===undefined||s===''?'No registrado':String(s);
 // [BÁSICO] Función/método enviar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 async function enviar(url,body){
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const r=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||'Error de verificación.');return d;
 }
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let versionDatos=0;  
 // [BÁSICO] Función/método renderMisDatos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
 async function renderMisDatos(){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const version=++versionDatos, vigente=()=>version===versionDatos&&vistaActual==='mis-datos';
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const caja=document.getElementById('page-body');
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  caja.innerHTML=SGAEVistaHTML.render("vistas/alumno/mis-datos#renderMisDatos-1", []);
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  try{
   // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const r=await fetch('/api/alumno/mis-datos',{credentials:'same-origin',cache:'no-store'});
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||'No se pudo consultar el expediente.');
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!vigente())return;
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const campos=[['Matrícula',d.matricula],['Nombre(s)',d.nombres],['Primer apellido',d.primerApellido],
    ['Segundo apellido',d.segundoApellido],['Carrera',d.carrera],['Género',d.genero],
    ['Semestre',d.semestre],['Turno',d.turno],
    ['Periodo de ingreso',d.periodoIngreso ? `${d.periodoIngreso}${/^\d{4}-/.test(d.inicioPeriodoIngreso||'')?' · '+d.inicioPeriodoIngreso.slice(0,4):''}` : null],
    ['País de nacionalidad',d.pais],['Idioma',d.idioma],['Estatus',d.situacion],
    ['Correo del expediente',d.correoExpediente],['Teléfono del expediente',d.telefono||d.telefonoExpediente]];
   // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   caja.innerHTML=SGAEVistaHTML.render("vistas/alumno/mis-datos#renderMisDatos-2", [`${campos.map(([titulo,valor])=>`<div><small>${esc(titulo)}</small><strong>${esc(vacio(valor))}</strong></div>`).join('')}`, `${esc(vacio(d.telefono||d.telefonoExpediente))}`, `${d.telefonoVerificado?'Verificado':'Sin verificación SMS registrada'}`, `${d.telefonoEnvio?`<p class="notice">${d.telefonoEnvio==='Aceptado'?'El proveedor aceptó una solicitud reciente; confirma el código si lo recibiste.':'Hay una solicitud reciente de entrega no confirmada. Si recibiste el código, confírmalo; si no, puedes solicitar otro respetando la pausa y el límite diario.'}</p>`:''}`, `${esc(d.telefono||'')}`]);
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const aviso=caja.querySelector('#mis-datos-telefono-mensaje');
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
   caja.querySelector('#mis-datos-solicitar').addEventListener('submit',async ev=>{
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     ev.preventDefault();const b=ev.submitter;b.disabled=true;
     // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     try{const res=await enviar('/api/alumno/mis-datos/telefono/solicitar',{
       // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
       telefono:caja.querySelector('#mis-datos-telefono').value.trim(),
       // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
       contrasena:caja.querySelector('#mis-datos-contrasena').value});
       // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
       aviso.textContent=res.mensaje;}
     catch(e){aviso.textContent=e.message;}finally{b.disabled=false;}
   });
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
   caja.querySelector('#mis-datos-confirmar').addEventListener('submit',async ev=>{
     // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     ev.preventDefault();const b=ev.submitter;b.disabled=true;
     // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     try{const res=await enviar('/api/alumno/mis-datos/telefono/confirmar',{
       // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
       codigo:caja.querySelector('#mis-datos-codigo').value});
       // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
       aviso.textContent=res.mensaje;if(res.mensaje)setTimeout(()=>{if(document.getElementById('mis-datos-confirmar'))renderMisDatos();},600);}
     catch(e){aviso.textContent=e.message;}finally{b.disabled=false;}
   });
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
   global.SGAECorreoSeguridad?.render(caja.querySelector('#mis-datos-correo'));
  }catch(e){if(vigente())caja.textContent='No se pudo consultar Mis datos: '+e.message;}
 }
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 global.renderMisDatos=renderMisDatos;
})(window);
