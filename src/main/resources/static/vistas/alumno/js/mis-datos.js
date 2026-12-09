/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Estudiante: mis datos. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/alumno/js/mis-datos.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: esc, vacio, enviar, renderMisDatos, vigente.
 * Segmentos API: /api/alumno/mis-datos, /api/alumno/mis-datos/telefono/solicitar, /api/alumno/mis-datos/telefono/confirmar.
 */

/* SGCC V20.28.3 | Alumno > Mis datos
 * Ruta de menú: alumno/js/navegacion/menu.js :: "mis-datos".
 * Render: renderMisDatos() en este archivo; CSS: alumno/css/estilos-locales.css.
 * API GET /api/alumno/mis-datos: solo datos propios; NUNCA permite cambiar
 * matrícula, carrera, género, apellidos o semestre desde la sesión del alumno.
 * Correo: reutiliza /compartido/js/correo-seguridad.js y su OTP.
 * Teléfono: POST solicitar + confirmar con proveedor SMS real configurado.
 */
(function(global){
 'use strict';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // GUÍA: Auxiliar de vacio: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: s.
 const vacio=s=>s===null||s===undefined||s===''?'No registrado':String(s);
 // GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
 // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
 // Entradas: url, body.
 async function enviar(url,body){
  const r=await fetch(url,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||'Error de verificación.');return d;
 }
 let versionDatos=0; // V20.30: no reemplazar otra pestaña con una consulta tardía.
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > CUENTA > Mis datos [mis-datos] | renderMisDatos
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
 // GUÍA: Prepara la presentación de mis datos. Los cambios visuales deben respetar identificadores y datos recibidos.
 // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
 async function renderMisDatos(){
  // GUÍA: Auxiliar de vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
  const version=++versionDatos, vigente=()=>version===versionDatos&&vistaActual==='mis-datos';
  const caja=document.getElementById('page-body');
  caja.innerHTML=SGCCVistaHTML.render("vistas/alumno/mis-datos#renderMisDatos-1", []);
  try{
   const r=await fetch('/api/alumno/mis-datos',{credentials:'same-origin',cache:'no-store'});
   const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.mensaje||'No se pudo consultar el expediente.');
   if(!vigente())return;
   // Solo campos mostrados por GET; todos son de lectura, excepto correo/teléfono con OTP.
   const campos=[['Matrícula',d.matricula],['Nombre(s)',d.nombres],['Primer apellido',d.primerApellido],
    ['Segundo apellido',d.segundoApellido],['Carrera',d.carrera],['Género',d.genero],
    ['Semestre',d.semestre],['Turno',d.turno],
    ['Periodo de ingreso',d.periodoIngreso ? `${d.periodoIngreso}${/^\d{4}-/.test(d.inicioPeriodoIngreso||'')?' · '+d.inicioPeriodoIngreso.slice(0,4):''}` : null],
    ['País de nacionalidad',d.pais],['Idioma',d.idioma],['Estatus',d.situacion],
    ['Correo del expediente',d.correoExpediente],['Teléfono del expediente',d.telefono||d.telefonoExpediente]];
   caja.innerHTML=SGCCVistaHTML.render("vistas/alumno/mis-datos#renderMisDatos-2", [`${campos.map(([titulo,valor])=>`<div><small>${esc(titulo)}</small><strong>${esc(vacio(valor))}</strong></div>`).join('')}`, `${esc(vacio(d.telefono||d.telefonoExpediente))}`, `${d.telefonoVerificado?'Verificado':'Sin verificación SMS registrada'}`, `${d.telefonoEnvio?`<p class="notice">${d.telefonoEnvio==='Aceptado'?'El proveedor aceptó una solicitud reciente; confirma el código si lo recibiste.':'Hay una solicitud reciente de entrega no confirmada. Si recibiste el código, confírmalo; si no, puedes solicitar otro respetando la pausa y el límite diario.'}</p>`:''}`, `${esc(d.telefono||'')}`]);
   const aviso=caja.querySelector('#mis-datos-telefono-mensaje');
   caja.querySelector('#mis-datos-solicitar').addEventListener('submit',async ev=>{
     ev.preventDefault();const b=ev.submitter;b.disabled=true;
     try{const res=await enviar('/api/alumno/mis-datos/telefono/solicitar',{
       telefono:caja.querySelector('#mis-datos-telefono').value.trim(),
       contrasena:caja.querySelector('#mis-datos-contrasena').value});
       aviso.textContent=res.mensaje;}
     catch(e){aviso.textContent=e.message;}finally{b.disabled=false;}
   });
   caja.querySelector('#mis-datos-confirmar').addEventListener('submit',async ev=>{
     ev.preventDefault();const b=ev.submitter;b.disabled=true;
     try{const res=await enviar('/api/alumno/mis-datos/telefono/confirmar',{
       codigo:caja.querySelector('#mis-datos-codigo').value});
       aviso.textContent=res.mensaje;if(res.mensaje)setTimeout(()=>{if(document.getElementById('mis-datos-confirmar'))renderMisDatos();},600);}
     catch(e){aviso.textContent=e.message;}finally{b.disabled=false;}
   });
   global.SGCCCorreoSeguridad?.render(caja.querySelector('#mis-datos-correo'));
  }catch(e){if(vigente())caja.textContent='No se pudo consultar Mis datos: '+e.message;}
 }
 global.renderMisDatos=renderMisDatos;
})(window);
