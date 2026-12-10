/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/correo-seguridad.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: correo seguridad. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L77–78 | Función esc | Comprueba una condición que otras funciones utilizan. | Entradas: valor | llamadas: String(valor ?? '').replace, String | controles/rutas:
 * L83–94 | Función api | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: path, body | llamadas: JSON.stringify, fetch, r.json().catch, r.json, Error | controles/rutas:
 * L100–136 | Función render | Prepara o actualiza lo que se muestra en pantalla. | Entradas: contenedor | llamadas: SGAEVistaHTML.render, api, esc, contenedor.querySelector, $, ev.preventDefault, $('sgae-correo-nuevo').value.trim, aviso, $('sgae-correo-codigo').value.trim, /^\d{6}$/.test, Error, document.getElementById('sgae-ui13-correo-aviso')?.remove | controles/rutas: compartido/correo-seguridad#render-1, /api/auth/mi-correo, compartido/correo-seguridad#render-2, /api/auth/mi-correo/configurar, /api/auth/mi-correo/confirmar, sgae-ui13-correo-aviso | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/correo-seguridad.html:36 (Plantilla); src/main/resources/static/compartido/pestanas/plantillas/correo-seguridad.html:38 (Plantilla)
 * L104 | Ruta /api/auth/mi-correo | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:53 (Ruta Java Get)
 * L108 | Control # | Localiza este elemento en el documento HTML.
 * L108 | Función $ | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: id | llamadas: contenedor.querySelector | controles/rutas:
 * L112 | Función aviso | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: mensaje, error | llamadas: $ | controles/rutas:
 * L117 | Ruta /api/auth/mi-correo/configurar | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:64 (Ruta Java Post)
 * L120 | Ruta /api/auth/mi-correo | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:53 (Ruta Java Get)
 * L130 | Ruta /api/auth/mi-correo/confirmar | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:77 (Ruta Java Post)
 * L133 | Control sgae-ui13-correo-aviso | Localiza este elemento en el documento HTML.
 * L141–155 | Función recordarVerificacion | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: document.getElementById, api, document.createElement, aviso.setAttribute, SGAEVistaHTML.render, aviso.querySelector, modal.querySelector, modal.close, modal.addEventListener, modal.remove, document.body.append, modal.showModal | controles/rutas: page-body, sgae-ui13-correo-aviso, /api/auth/mi-correo, compartido/correo-seguridad#recordarVerificacion-1, button, compartido/correo-seguridad#fragmento-1, close | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/correo-seguridad.html:59 (Plantilla); src/main/resources/static/compartido/pestanas/plantillas/correo-seguridad.html:61 (Plantilla); src/main/resources/static/compartido/js/altas-cuentas.js:210 (Uso en JS)
 * L142 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/anexos.js:52 (Control); src/main/resources/static/compartido/js/anexos.js:52 (Uso en JS); src/main/resources/static/compartido/js/paginas.js:96 (Control)
 * L143 | Control sgae-ui13-correo-aviso | Localiza este elemento en el documento HTML.
 * L144 | Ruta /api/auth/mi-correo | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java:53 (Ruta Java Get)
 * L149 | Control button | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/altas-cuentas.js:210 (Uso en JS); src/main/resources/static/compartido/js/formularios-simples.js:140 (Uso en JS); src/main/resources/static/compartido/js/formularios-simples.js:141 (Uso en JS)
 * L152 | Control button | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/js/altas-cuentas.js:210 (Uso en JS); src/main/resources/static/compartido/js/formularios-simples.js:140 (Uso en JS); src/main/resources/static/compartido/js/formularios-simples.js:141 (Uso en JS)
 */




/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE correo-seguridad.js
 * Archivo: src/main/resources/static/compartido/js/correo-seguridad.js
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * HTML: src/main/resources/static/vistas/docente/index.html
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgae/modulos/administracion/AdministracionController.java
 * Controller: src/main/java/sgae/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgae/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/secretaria/SecretariaController.java
 * Controller: src/main/java/sgae/modulos/usuarios/UsuarioController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/administracion/css/estilos-locales.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * CSS: /vistas/docente/css/estilos-locales.css
 * CSS: /vistas/docente/css/portal.css
 * CSS: /vistas/jefatura/css/vistas.css
 * CSS: /vistas/secretaria/css/estilos-locales.css
 * CSS: /vistas/secretaria/css/secretaria.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE V20.14 · Correo y recuperación | Componente compartido de "Mi cuenta".
 * Usado por Administrador, Jefatura, Secretaría, Docente y Estudiante.
 * Solo llama a /api/auth/mi-correo; Java comprueba sesión, contraseña y OTP.
 * No envía correos SMTP desde el navegador ni almacena contraseñas/códigos.
 */
(function () {
  'use strict';
  const    
esc = valor => String(valor ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    
// GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: path, body.
async function api(path, body) {
    const opciones = {credentials:'same-origin', cache:'no-store'};
    if (body !== undefined) {
      opciones.method='POST';
      opciones.headers={'Content-Type':'application/json'};
      opciones.body=JSON.stringify(body);
    }
    const r=await fetch(path,opciones);
    const data=await r.json().catch(()=>({}));
    if (!r.ok) throw Error(data.mensaje || `No fue posible completar la solicitud (${r.status}).`);
    return data;
  }
  /** Renderiza el mismo control de correo para los cinco perfiles. */
    
// GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: contenedor.
async function render(contenedor) {
    if (!contenedor) return;
    contenedor.innerHTML=SGAEVistaHTML.render("compartido/correo-seguridad#render-1", []);
    let estado;
    try { estado=await api('/api/auth/mi-correo'); }
    catch(e) {contenedor.textContent='No se pudo consultar la seguridad del correo: '+e.message; return;}
    contenedor.innerHTML=SGAEVistaHTML.render("compartido/correo-seguridad#render-2", [`${esc(estado.correo || 'Sin correo registrado')}`, `${estado.verificado ? 'status-ok' : 'warn'}`, `${estado.verificado ? 'Correo verificado: recuperación habilitada.' : 'Correo sin verificar: no podrás recuperar la contraseña hasta confirmar el código.'}`, `${esc(estado.correo || '')}`]);
    const      
$=(id)=>contenedor.querySelector('#'+id);
    // GUÍA: Auxiliar de aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: mensaje, error=false.
    const      
aviso=(mensaje,error=false)=>{const e=$('sgae-correo-mensaje');e.textContent=mensaje;e.className=error?'warn':'status-ok';};
    $('sgae-correo-configurar').onsubmit=async ev=>{
      ev.preventDefault();
      const boton=ev.submitter;if(boton)boton.disabled=true;
      try{
        const d=await api('/api/auth/mi-correo/configurar',{
          correo:$('sgae-correo-nuevo').value.trim(),actual:$('sgae-correo-clave').value});
        $('sgae-correo-clave').value='';aviso(d.mensaje);
        const nuevo=await api('/api/auth/mi-correo');
        $('sgae-correo-actual').textContent=nuevo.correo||'Sin correo registrado';
        $('sgae-correo-estado').textContent=nuevo.verificado?'Correo verificado.':'Pendiente de verificar mediante código.';
      }catch(e){aviso(e.message,true);}finally{if(boton)boton.disabled=false;}
    };
    $('sgae-correo-confirmar').onsubmit=async ev=>{
      ev.preventDefault();const boton=ev.submitter;if(boton)boton.disabled=true;
      try{
        const codigo=$('sgae-correo-codigo').value.trim();
        if(!/^\d{6}$/.test(codigo))throw Error('Ingresa el código completo de 6 dígitos.');
        const d=await api('/api/auth/mi-correo/confirmar',{codigo});
        $('sgae-correo-codigo').value='';
        $('sgae-correo-estado').textContent='Correo verificado: recuperación habilitada.';
        $('sgae-correo-estado').className='status-ok';aviso(d.mensaje);document.getElementById('sgae-ui13-correo-aviso')?.remove();
      }catch(e){aviso(e.message,true);}finally{if(boton)boton.disabled=false;}
    };
  }
  // UI13: aviso persistente durante la sesión mientras falte correo verificado.
  // No bloquea la cuenta ni solicita automáticamente códigos; el titular decide enviarlos.
  // GUÍA: Auxiliar de recordar verificacion: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
  async function recordarVerificacion(){
    const zona=document.getElementById('page-body');
    if(!zona||document.getElementById('sgae-ui13-correo-aviso'))return;
    let estado;try{estado=await api('/api/auth/mi-correo');}catch(e){return;} // sesión aún no disponible o cambio de clave obligatorio
    if(estado.verificado)return;
    const aviso=document.createElement('aside');aviso.id='sgae-ui13-correo-aviso';aviso.setAttribute('role','status');
    aviso.style.cssText='margin:12px 0;padding:14px 16px;background:#fff5e4;border:1px solid #ecd6af;border-radius:10px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;color:#563c16';
    aviso.innerHTML=SGAEVistaHTML.render("compartido/correo-seguridad#recordarVerificacion-1", []);
    aviso.querySelector('button').onclick=async()=>{
      const modal=document.createElement('dialog');modal.style.cssText='width:min(680px,92vw);max-height:90vh;overflow:auto;padding:20px;border:1px solid #dce3ed;border-radius:12px;color:inherit;background:#fff';
      modal.innerHTML=SGAEVistaHTML.render("compartido/correo-seguridad#fragmento-1", []);
      modal.querySelector('button').onclick=()=>modal.close();modal.addEventListener('close',()=>modal.remove(),{once:true});document.body.append(modal);modal.showModal();await render(modal.lastElementChild);
    };
    zona.before(aviso);
  }
  window.SGAECorreoSeguridad={render,recordarVerificacion};
  if(document.readyState==='loading')SGAEVistaHTML.alListo(recordarVerificacion,{once:true});else recordarVerificacion();
})();
