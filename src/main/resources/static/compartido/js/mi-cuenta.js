/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Componentes compartidos: mi cuenta. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/compartido/js/mi-cuenta.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: esc, enviar, render, mostrar, avisar.
 * Segmentos API: /api/auth/mi-clave, /api/auth/me.
 */


/* SGCC V20.24 | GUÍA DE EDICIÓN DE COMPONENTE COMPARTIDO
 * Archivo: /compartido/js/mi-cuenta.js
 * SECCIÓN "MI CUENTA" usada por Alumno, Docente y Secretaría; otras vistas la consumen indirectamente. Renombrar textos aquí repercute en todos esos roles. NO trasladar o duplicar sin actualizar los scripts que la cargan.
 * No renombres funciones, IDs de DOM ni rutas /api/ si sólo quieres cambiar un texto.
 */


/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE mi-cuenta.js
 * Archivo: src/main/resources/static/compartido/js/mi-cuenta.js
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * HTML: src/main/resources/static/vistas/docente/index.html
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgcc/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgcc/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgcc/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgcc/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgcc/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgcc/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgcc/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgcc/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgcc/modulos/secretaria/SecretariaController.java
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
 * SGCC - mi-cuenta.js | Componente compartido "Mi cuenta" (cambio de contraseña propia).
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
    
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > CUENTA > Mi cuenta [cuenta] | render
 * Estudiantes > CUENTA > Mi cuenta [cuenta] | render
 * Docentes > CUENTA > Mi cuenta [cuenta] | render
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara el marcado o la presentación de los datos del componente; no guardar datos institucionales en el HTML.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: contenedor, me.
function render(contenedor, me) {
    const temporal = me && me.requiereCambioContrasena;
    contenedor.innerHTML = SGCCVistaHTML.render("compartido/mi-cuenta#render-1", [`${esc(me?.username || '—')}`, `${esc(({alumno:'Estudiante',docente:'Docente',secretaria:'Secretaría',maestro:'Docente'})[me?.role]||me?.role||'—')}`, `${temporal ? SGCCVistaHTML.render("compartido/mi-cuenta#render-2", []) : ''}`]);
    if(!temporal)window.SGCCCorreoSeguridad?.render(contenedor.querySelector('#mc-correo-seguridad'));
    const form = contenedor.querySelector('#mc-form');
    const msg = contenedor.querySelector('#mc-msg');
    window.SGCCFormularios.verClave(form);
    if(!temporal)window.SGCCFormularios.dialogo(form,'Cambiar contraseña');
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
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: me, irACuenta.
function avisar(me, irACuenta) {
    if (!me || !me.requiereCambioContrasena) return;
    const aviso = document.getElementById('notice');
    if (!aviso) return;
    aviso.innerHTML = SGCCVistaHTML.render("compartido/mi-cuenta#avisar-1", []);
    aviso.className = 'notice error';
    aviso.dataset.miCuenta = '1';
    document.getElementById('mc-ir').onclick = irACuenta;
  }

  window.SGCCMiCuenta = {render, avisar};
})();
