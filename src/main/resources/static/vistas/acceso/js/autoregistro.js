/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Acceso e Invitados: autoregistro. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/acceso/js/autoregistro.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: e, aviso, estado, abrir, api, identidad, enviar, confirmar, consultar.
 * Segmentos API: /api/autoregistro, /api/altas/estado.
 */

/* V20.29: activación ordinaria por padrón. El servidor comprueba el correo autorizado;
 * nunca se muestra el expediente a quien solo conoce una matrícula. Editar etiquetas en acceso/index.html. */
'use strict';
window.SGCCAutorregistro=(()=>{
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
 async function api(ruta,payload){let r;try{r=await fetch('/api/autoregistro/'+ruta,{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});}catch(_){throw Error('No hay conexión con el SGCC.');}const d=await r.json().catch(()=>null);if(!r.ok||!d||typeof d.mensaje!=='string')throw Error(d?.mensaje||'El servicio no está disponible.');return d;}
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
