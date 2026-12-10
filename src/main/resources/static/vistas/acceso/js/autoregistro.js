/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/autoregistro.js
 * PARA QUÉ SIRVE: Acciones de acceso: autoregistro. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L28 | Función e | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: document.getElementById | controles/rutas:
 * L31 | Función aviso | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: m, error | llamadas: e, e('autoregistro-aviso').classList.toggle | controles/rutas:
 * L33–35 | Función estado | Comprueba una condición que otras funciones utilizan. | Entradas: | llamadas: e, e('autoregistro-confirmar').classList.toggle | controles/rutas:
 * L38 | Función abrir | Abre el apartado, formulario o ventana indicado por su nombre. | Entradas: | llamadas: ['screen-login','screen-register','screen-app'].forEach, e(id)?.classList.add, e, e('screen-autoregistro').classList.remove, estado, window.scrollTo | controles/rutas:
 * L42 | Función api | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: ruta, payload | llamadas: fetch, JSON.stringify, Error, r.json().catch, r.json | controles/rutas:
 * L42 | Ruta /api/autoregistro/ | Solicitud al servidor; mantenga los nombres y datos acordados.
 * L44 | Función identidad | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: e('autore-matricula').value.trim, e, e('autore-correo').value.trim | controles/rutas:
 * L48 | Función enviar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: ev | llamadas: ev.preventDefault, identidad, /^\d{8}$/.test, aviso, estado, api, e('autore-codigo').focus, e | controles/rutas: solicitar-codigo
 * L52 | Función confirmar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: ev | llamadas: ev.preventDefault, e, e('autore-codigo').value.trim, aviso, /^\d{6}$/.test, new TextEncoder().encode, /[A-Z]/.test, /[a-z]/.test, /[0-9]/.test, estado, api, identidad | controles/rutas: confirmar | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:39 (Campo); src/main/resources/static/vistas/jefatura/pestanas/plantillas/exportacion-y-cuenta/11-render-export.html:57 (Campo); src/main/resources/static/vistas/jefatura/js/inventario/03-render-inventario.js:137 (Uso en JS)
 * L55 | Función consultar | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: fetch, Error, Boolean, r.json, e('autoregistro-link')?.classList.add, e | controles/rutas: /api/altas/estado
 * L55 | Ruta /api/altas/estado | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java:50 (Ruta Java Get)
 * L57 | Función reenviar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: e('autoregistro-confirmar').reset, e, estado, aviso | controles/rutas:
 */

/* V20.29: activación ordinaria por padrón. El servidor comprueba el correo autorizado;
 * nunca se muestra el expediente a quien solo conoce una matrícula. Editar etiquetas en acceso/index.html. */
'use strict';
window.SGAEAutorregistro=(()=>{
 const e=id=>document.getElementById(id); let abierta=false,ocupado=false,confirmando=false;
 // GUÍA: Auxiliar de aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: m, error=false.
 const aviso=(m,error=false)=>{e('autoregistro-aviso').textContent=m;e('autoregistro-aviso').classList.toggle('error',error);};
 // GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
 function estado(){for(const id of ['autore-matricula','autore-correo'])e(id).disabled=confirmando||ocupado;
 e('autore-enviar').disabled=confirmando||ocupado;e('autore-confirmar').disabled=ocupado;
 e('autoregistro-confirmar').classList.toggle('hidden',!confirmando);}
 const previo=window.showScreen; window.showScreen=function(p){e('screen-autoregistro')?.classList.add('hidden');return previo(p);};
 // GUÍA: Control de acceso a la interfaz o flujo: abrir. Conservar el contexto y los identificadores utilizados.
 function abrir(){if(!abierta)return;['screen-login','screen-register','screen-app'].forEach(id=>e(id)?.classList.add('hidden'));e('screen-autoregistro').classList.remove('hidden');estado();window.scrollTo(0,0);}
 // GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
 // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
 // Entradas: ruta, payload.
 async function api(ruta,payload){let r;try{r=await fetch('/api/autoregistro/'+ruta,{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});}catch(_){throw Error('No hay conexión con el SGAE.');}const d=await r.json().catch(()=>null);if(!r.ok||!d||typeof d.mensaje!=='string')throw Error(d?.mensaje||'El servicio no está disponible.');return d;}
 // GUÍA: Auxiliar de identidad: revisar la transformación de entradas y el resultado utilizado por el módulo.
 const identidad=()=>({matricula:e('autore-matricula').value.trim(),correo:e('autore-correo').value.trim()});
 // GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
 // Es async: puede esperar operaciones mediante await.
 // Entradas: ev.
 async function enviar(ev){ev.preventDefault();if(ocupado||confirmando)return;const datos=identidad();if(!/^\d{8}$/.test(datos.matricula))return aviso('Ingresa ocho dígitos.',true);ocupado=true;estado();aviso('Solicitando código…');try{const d=await api('solicitar-codigo',datos);confirmando=true;aviso(d.mensaje);}catch(err){aviso(err.message,true);}finally{ocupado=false;estado();if(confirmando)e('autore-codigo').focus();}}
 // GUÍA: Operación de confirmar. Revisar sus entradas y las comprobaciones que preceden a la operación.
 // Es async: puede esperar operaciones mediante await.
 // Entradas: ev.
 async function confirmar(ev){ev.preventDefault();if(ocupado||!confirmando)return;const contrasena=e('autore-clave').value,codigo=e('autore-codigo').value.trim();if(contrasena!==e('autore-clave2').value||!e('autore-privacidad').checked)return aviso('Confirma la contraseña y el aviso de privacidad.',true);if(!/^\d{6}$/.test(codigo)||contrasena.length<10||new TextEncoder().encode(contrasena).length>72||!/[A-Z]/.test(contrasena)||!/[a-z]/.test(contrasena)||!/[0-9]/.test(contrasena))return aviso('Código de seis dígitos y contraseña de 10 caracteres (mayúsculas, minúsculas y números; máximo 72 bytes).',true);ocupado=true;estado();try{const d=await api('confirmar',{...identidad(),codigo,contrasena});if(typeof d.usuario!=='string')throw Error('Respuesta inesperada.');confirmando=false;e('autoregistro-confirmar').reset();e('autoregistro-solicitar').reset();window.showScreen('login');e('login-user').value=d.usuario;e('login-alert').textContent=d.mensaje;e('login-alert').classList.remove('hidden');}catch(err){aviso(err.message,true);}finally{ocupado=false;estado();}}
 // GUÍA: Consulta o preparación de consultar. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
 async function consultar(){try{const r=await fetch('/api/altas/estado',{credentials:'same-origin',cache:'no-store'});if(!r.ok)throw Error();abierta=Boolean((await r.json()).abierta);}catch(_){abierta=false;}abierta=false;e('autoregistro-link')?.classList.add('hidden');}
 e('autoregistro-solicitar')?.addEventListener('submit',enviar);e('autoregistro-confirmar')?.addEventListener('submit',confirmar);consultar();
 return {abrir,reenviar(){if(ocupado)return;confirmando=false;e('autoregistro-confirmar').reset();estado();aviso('Solicita otro código después del tiempo de espera.');}};
})();
