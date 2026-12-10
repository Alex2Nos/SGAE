/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/alumno/js/secciones/03-show-notice.js
 * PARA QUÉ SIRVE: Acciones de alumno: 03 show notice. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L27–29 | Función escHtml | Comprueba una condición que otras funciones utilizan. | Entradas: s | llamadas: String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace, String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace, String(s ?? '').replace(/&/g,'&amp;').replace, String(s ?? '').replace, String | controles/rutas:
 * L35–42 | Función showNotice | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: type, msg | llamadas: document.getElementById, el.classList.add, el.classList.remove, setTimeout | controles/rutas: notice | Buscar también: src/main/resources/static/vistas/alumno/pestanas/plantillas/creditos.html:35 (HTML); src/main/resources/static/vistas/alumno/pestanas/plantillas/creditos.html:46 (HTML); src/main/resources/static/vistas/alumno/pestanas/plantillas/creditos.html:48 (HTML)
 * L36 | Control notice | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/pestanas/plantillas/creditos.html:35 (HTML); src/main/resources/static/vistas/alumno/pestanas/plantillas/creditos.html:46 (HTML); src/main/resources/static/vistas/alumno/pestanas/plantillas/creditos.html:48 (HTML)
 * L49 | Función fechaISOVisible | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: valor | llamadas: window.SGAEFormularios.fecha | controles/rutas:
 * L64–68 | Función renderAvisos | Prepara o actualiza lo que se muestra en pantalla. | Entradas: | llamadas: document.getElementById, avisosAlumno.filter, SGAEVistaHTML.render, avisosAlumno.map(a=>SGAEVistaHTML.render ("vistas/alumno/secciones/03-show-notice#fragmento-1", [`${escHtml(a.tipo==='HORARIO_CAMBIO'?'Cambio de horario':a.tipo==='BAJA_ACTIVIDAD'?'Actividad no vigente':a.tipo==='EVENTO_NUEVO'?'Nuevo evento':a.tipo==='EVENTO_RECORDATORIO'?'Próximo evento':'Aviso del departamento')}`, `${escHtml(a.mensaje)}`, `${escHtml(String(a.fecha_creacion||''))}`, `${consultaMatriculaLocal?'':a.leida===1||a.leida===true?'<span class="tag">Leído</span>':SGAEVistaHTML.render ("vistas/alumno/secciones/03-show-notice#fragmento-2", [`${Number(a.id)}`])}`])).join, avisosAlumno.map, escHtml, String, Number | controles/rutas: page-body, vistas/alumno/secciones/03-show-notice#renderAvisos-1, , vistas/alumno/secciones/03-show-notice#fragmento-1, vistas/alumno/secciones/03-show-notice#fragmento-2 | Buscar también: src/main/resources/static/vistas/alumno/pestanas/plantillas/secciones/03-show-notice.html:20 (Plantilla); src/main/resources/static/vistas/alumno/pestanas/plantillas/secciones/03-show-notice.html:24 (Plantilla); src/main/resources/static/vistas/alumno/pestanas/plantillas/secciones/03-show-notice.html:30 (Plantilla)
 * L65 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/alumno/js/alumno.js:176 (Control); src/main/resources/static/vistas/alumno/js/alumno.js:176 (Uso en JS); src/main/resources/static/vistas/alumno/js/alumno.js:247 (Uso en JS)
 */




'use strict';



// GUÍA: Escapa caracteres especiales para que el texto se represente sin confundirse con marcado.
// Entradas: s.
function escHtml(s) {
    return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}


// GUÍA: Auxiliar de mostrar aviso: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: notice.
// Entradas: type, msg.
function showNotice(type, msg) {
    const el = document.getElementById('notice');
    if (!msg) { el.classList.add('hidden'); return; }
    el.className = 'notice' + (type === 'error' ? ' error' : '');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (type !== 'error') setTimeout(() => el.classList.add('hidden'), 4000);
}

/** Fecha ISO uniforme de solo día, sin cambiar el valor persistido. */

// GUÍA: Auxiliar de fecha iso visible: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Llama a: fecha.
// Entradas: valor.
function fechaISOVisible(valor){return window.SGAEFormularios.fecha(valor,false);}

/** Avisos internos que permanecen visibles al volver a iniciar sesión. */

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderAvisos()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/secciones/03-show-notice.js
 * MENÚ: alumno -> «Avisos de actividades» (clave avisos). listado de avisos; notificaciones en showNotice().
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de avisos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderAvisos(){
 const body=document.getElementById('page-body');
 const unread=avisosAlumno.filter(a=>!(a.leida===1||a.leida===true)).length;
 body.innerHTML=SGAEVistaHTML.render("vistas/alumno/secciones/03-show-notice#renderAvisos-1", [`${unread}`, `${avisosAlumno.length?avisosAlumno.map(a=>SGAEVistaHTML.render("vistas/alumno/secciones/03-show-notice#fragmento-1", [`${escHtml(a.tipo==='HORARIO_CAMBIO'?'Cambio de horario':a.tipo==='BAJA_ACTIVIDAD'?'Actividad no vigente':a.tipo==='EVENTO_NUEVO'?'Nuevo evento':a.tipo==='EVENTO_RECORDATORIO'?'Próximo evento':'Aviso del departamento')}`, `${escHtml(a.mensaje)}`, `${escHtml(String(a.fecha_creacion||''))}`, `${consultaMatriculaLocal?'':a.leida===1||a.leida===true?'<span class="tag">Leído</span>':SGAEVistaHTML.render("vistas/alumno/secciones/03-show-notice#fragmento-2", [`${Number(a.id)}`])}`])).join(''):'<div class="empty">No tienes avisos pendientes.</div>'}`]);
}
window.marcarAviso=async function(id){
 if(consultaMatriculaLocal)return;
 try{await api(`/alumnos/notificaciones/${Number(id)}/leida`,{method:'POST'});
  await cargarDatos();renderAvisos();}catch(e){showNotice('error',e.message);}
};


