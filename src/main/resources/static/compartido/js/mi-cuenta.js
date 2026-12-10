/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/mi-cuenta.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: mi cuenta. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L66 | Función esc | Comprueba una condición que otras funciones utilizan. | Entradas: v | llamadas: String(v ?? '').replace, String | controles/rutas:
 * L72–78 | Función enviar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: datos | llamadas: fetch, JSON.stringify, r.json().catch, r.json | controles/rutas: /api/auth/mi-clave
 * L73 | Ruta /api/auth/mi-clave | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AuthController.java:74 (Ruta Java Post)
 * L85–114 | Función render | Prepara o actualiza lo que se muestra en pantalla. | Entradas: contenedor, me | llamadas: SGAEVistaHTML.render, esc, window.SGAECorreoSeguridad?.render, contenedor.querySelector, window.SGAEFormularios.verClave, window.SGAEFormularios.dialogo, e.preventDefault, Object.fromEntries, mostrar, /[A-Za-z]/.test, /\d/.test, enviar | controles/rutas: compartido/mi-cuenta#render-1, compartido/mi-cuenta#render-2, #mc-correo-seguridad, #mc-form, #mc-msg, notice | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/impresion-listas.html:55 (HTML); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:32 (Plantilla); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:36 (Control)
 * L88 | Control #mc-correo-seguridad | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:43 (HTML); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:43 (Control)
 * L89 | Control #mc-form | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:36 (HTML); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:36 (Control)
 * L90 | Control #mc-msg | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:41 (Control); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:41 (HTML)
 * L96 | Función mostrar | Prepara o actualiza lo que se muestra en pantalla. | Entradas: texto, error | llamadas: | controles/rutas:
 * L110 | Control notice | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/impresion-listas.html:55 (HTML); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:41 (HTML); src/main/resources/static/vistas/administracion/js/admin.js:101 (Uso en JS)
 * L121–129 | Función avisar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: me, irACuenta | llamadas: document.getElementById, SGAEVistaHTML.render | controles/rutas: notice, compartido/mi-cuenta#avisar-1, mc-ir | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/impresion-listas.html:55 (HTML); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:41 (HTML); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:47 (Botón)
 * L123 | Control notice | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/impresion-listas.html:55 (HTML); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:41 (HTML); src/main/resources/static/vistas/administracion/js/admin.js:101 (Uso en JS)
 * L128 | Control mc-ir | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:47 (Botón); src/main/resources/static/compartido/pestanas/plantillas/mi-cuenta.html:47 (HTML)
 */


/* SGAE V20.24 | GUÍA DE EDICIÓN DE COMPONENTE COMPARTIDO
 * Archivo: /compartido/js/mi-cuenta.js
 * SECCIÓN "MI CUENTA" usada por Alumno, Docente y Secretaría; otras vistas la consumen indirectamente. Renombrar textos aquí repercute en todos esos roles. NO trasladar o duplicar sin actualizar los scripts que la cargan.
 * No renombres funciones, IDs de DOM ni rutas /api/ si sólo quieres cambiar un texto.
 */


/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE mi-cuenta.js
 * Archivo: src/main/resources/static/compartido/js/mi-cuenta.js
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * HTML: src/main/resources/static/vistas/docente/index.html
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgae/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgae/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgae/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgae/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgae/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgae/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgae/modulos/secretaria/SecretariaController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * CSS: /vistas/docente/css/estilos-locales.css
 * CSS: /vistas/docente/css/portal.css
 * CSS: /vistas/secretaria/css/estilos-locales.css
 * CSS: /vistas/secretaria/css/secretaria.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - mi-cuenta.js | Componente compartido "Mi cuenta" (cambio de contraseña propia).
 * Vista(s): maestro.html, alumno.html, secretaria.html.
 * Backend: POST /api/auth/mi-clave (AuthController / AuthService.cambiarMiClave).
 * Docente, Estudiante y Secretaría no tenían dónde cambiar una contraseña temporal;
 * Jefatura y Administración conservan su propio apartado.
 */
(function () {
  'use strict';
  const    
esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

    
// GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
// Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
// Entradas: datos.
async function enviar(datos) {
    const r = await fetch('/api/auth/mi-clave', {method: 'POST', credentials: 'same-origin',
      headers: {'Content-Type': 'application/json'}, body: JSON.stringify(datos)});
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.mensaje || `Error ${r.status}`);
    return d;
  }

  /** Dibuja el formulario dentro de `contenedor`. `me` es la respuesta de /api/auth/me. */
    
// GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: contenedor, me.
function render(contenedor, me) {
    const temporal = me && me.requiereCambioContrasena;
    contenedor.innerHTML = SGAEVistaHTML.render("compartido/mi-cuenta#render-1", [`${esc(me?.username || '—')}`, `${esc(({alumno:'Estudiante',docente:'Docente',secretaria:'Secretaría',maestro:'Docente'})[me?.role]||me?.role||'—')}`, `${temporal ? SGAEVistaHTML.render("compartido/mi-cuenta#render-2", []) : ''}`]);
    if(!temporal)window.SGAECorreoSeguridad?.render(contenedor.querySelector('#mc-correo-seguridad'));
    const form = contenedor.querySelector('#mc-form');
    const msg = contenedor.querySelector('#mc-msg');
    window.SGAEFormularios.verClave(form);
    if(!temporal)window.SGAEFormularios.dialogo(form,'Cambiar contraseña');
    // GUÍA: Prepara la presentación de mostrar. Los cambios visuales deben respetar identificadores y datos recibidos.
    // Entradas: texto, error.
    const      
mostrar = (texto, error) => { msg.textContent = texto; msg.className = 'notice' + (error ? ' error' : ''); };
    form.onsubmit = async e => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      if (!f.actual || !f.nueva) return mostrar('Completa la contraseña actual y la nueva.', true);
      if (f.nueva !== f.confirmar) return mostrar('La confirmación no coincide con la nueva contraseña.', true);
      if (f.nueva.length < 10 || !/[A-Za-z]/.test(f.nueva) || !/\d/.test(f.nueva))
        return mostrar('La nueva contraseña debe tener al menos 10 caracteres y combinar letras y números.', true);
      try {
        const r = await enviar({actual: f.actual, nueva: f.nueva});
        form.reset();
        if (me) me.requiereCambioContrasena = false;
        if(temporal){location.reload();return;}
        mostrar(r.mensaje || 'Contraseña actualizada.', false);
        const aviso = document.getElementById('notice');
        if (aviso && aviso.dataset.miCuenta === '1') { aviso.className = 'notice hidden'; aviso.textContent = ''; delete aviso.dataset.miCuenta; }
      } catch (err) { mostrar(err.message, true); }
    };
  }

  /** Si la cuenta tiene contraseña temporal, muestra un aviso con acceso directo a "Mi cuenta". */
    
// GUÍA: Auxiliar de avisar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: me, irACuenta.
function avisar(me, irACuenta) {
    if (!me || !me.requiereCambioContrasena) return;
    const aviso = document.getElementById('notice');
    if (!aviso) return;
    aviso.innerHTML = SGAEVistaHTML.render("compartido/mi-cuenta#avisar-1", []);
    aviso.className = 'notice error';
    aviso.dataset.miCuenta = '1';
    document.getElementById('mc-ir').onclick = irACuenta;
  }

  window.SGAEMiCuenta = {render, avisar};
})();
