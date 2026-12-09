/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Componentes compartidos: correo seguridad. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/compartido/js/correo-seguridad.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: esc, api, render, $, aviso, recordarVerificacion.
 * Segmentos API: /api/auth/mi-correo, /api/auth/mi-correo/configurar, /api/auth/mi-correo/confirmar.
 */




/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE correo-seguridad.js
 * Archivo: src/main/resources/static/compartido/js/correo-seguridad.js
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * HTML: src/main/resources/static/vistas/docente/index.html
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgcc/modulos/administracion/AdministracionController.java
 * Controller: src/main/java/sgcc/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgcc/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java
 * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java
 * Controller: src/main/java/sgcc/modulos/usuarios/UsuarioController.java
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
 * SGCC V20.14 · Correo y recuperación | Componente compartido de "Mi cuenta".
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
    contenedor.innerHTML=SGCCVistaHTML.render("compartido/correo-seguridad#render-1", []);
    let estado;
    try { estado=await api('/api/auth/mi-correo'); }
    catch(e) {contenedor.textContent='No se pudo consultar la seguridad del correo: '+e.message; return;}
    contenedor.innerHTML=SGCCVistaHTML.render("compartido/correo-seguridad#render-2", [`${esc(estado.correo || 'Sin correo registrado')}`, `${estado.verificado ? 'status-ok' : 'warn'}`, `${estado.verificado ? 'Correo verificado: recuperación habilitada.' : 'Correo sin verificar: no podrás recuperar la contraseña hasta confirmar el código.'}`, `${esc(estado.correo || '')}`]);
    const      
$=(id)=>contenedor.querySelector('#'+id);
    // GUÍA: Auxiliar de aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Entradas: mensaje, error=false.
    const      
aviso=(mensaje,error=false)=>{const e=$('sgcc-correo-mensaje');e.textContent=mensaje;e.className=error?'warn':'status-ok';};
    $('sgcc-correo-configurar').onsubmit=async ev=>{
      ev.preventDefault();
      const boton=ev.submitter;if(boton)boton.disabled=true;
      try{
        const d=await api('/api/auth/mi-correo/configurar',{
          correo:$('sgcc-correo-nuevo').value.trim(),actual:$('sgcc-correo-clave').value});
        $('sgcc-correo-clave').value='';aviso(d.mensaje);
        const nuevo=await api('/api/auth/mi-correo');
        $('sgcc-correo-actual').textContent=nuevo.correo||'Sin correo registrado';
        $('sgcc-correo-estado').textContent=nuevo.verificado?'Correo verificado.':'Pendiente de verificar mediante código.';
      }catch(e){aviso(e.message,true);}finally{if(boton)boton.disabled=false;}
    };
    $('sgcc-correo-confirmar').onsubmit=async ev=>{
      ev.preventDefault();const boton=ev.submitter;if(boton)boton.disabled=true;
      try{
        const codigo=$('sgcc-correo-codigo').value.trim();
        if(!/^\d{6}$/.test(codigo))throw Error('Ingresa el código completo de 6 dígitos.');
        const d=await api('/api/auth/mi-correo/confirmar',{codigo});
        $('sgcc-correo-codigo').value='';
        $('sgcc-correo-estado').textContent='Correo verificado: recuperación habilitada.';
        $('sgcc-correo-estado').className='status-ok';aviso(d.mensaje);document.getElementById('sgcc-ui13-correo-aviso')?.remove();
      }catch(e){aviso(e.message,true);}finally{if(boton)boton.disabled=false;}
    };
  }
  // UI13: aviso persistente durante la sesión mientras falte correo verificado.
  // No bloquea la cuenta ni solicita automáticamente códigos; el titular decide enviarlos.
  // GUÍA: Auxiliar de recordar verificacion: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
  async function recordarVerificacion(){
    const zona=document.getElementById('page-body');
    if(!zona||document.getElementById('sgcc-ui13-correo-aviso'))return;
    let estado;try{estado=await api('/api/auth/mi-correo');}catch(e){return;} // sesión aún no disponible o cambio de clave obligatorio
    if(estado.verificado)return;
    const aviso=document.createElement('aside');aviso.id='sgcc-ui13-correo-aviso';aviso.setAttribute('role','status');
    aviso.style.cssText='margin:12px 0;padding:14px 16px;background:#fff5e4;border:1px solid #ecd6af;border-radius:10px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;color:#563c16';
    aviso.innerHTML=SGCCVistaHTML.render("compartido/correo-seguridad#recordarVerificacion-1", []);
    aviso.querySelector('button').onclick=async()=>{
      const modal=document.createElement('dialog');modal.style.cssText='width:min(680px,92vw);max-height:90vh;overflow:auto;padding:20px;border:1px solid #dce3ed;border-radius:12px;color:inherit;background:#fff';
      modal.innerHTML=SGCCVistaHTML.render("compartido/correo-seguridad#fragmento-1", []);
      modal.querySelector('button').onclick=()=>modal.close();modal.addEventListener('close',()=>modal.remove(),{once:true});document.body.append(modal);modal.showModal();await render(modal.lastElementChild);
    };
    zona.before(aviso);
  }
  window.SGCCCorreoSeguridad={render,recordarVerificacion};
  if(document.readyState==='loading')SGCCVistaHTML.alListo(recordarVerificacion,{once:true});else recordarVerificacion();
})();
