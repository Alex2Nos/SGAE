/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Estudiante: mostrar aviso. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/alumno/js/secciones/03-show-notice.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: escHtml, showNotice, fechaISOVisible, renderAvisos.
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
function fechaISOVisible(valor){return window.SGCCFormularios.fecha(valor,false);}

/** Avisos internos que permanecen visibles al volver a iniciar sesión. */

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderAvisos()
 * ARCHIVO REAL: src/main/resources/static/vistas/alumno/js/secciones/03-show-notice.js
 * MENÚ: alumno -> «Avisos de actividades» (clave avisos). listado de avisos; notificaciones en showNotice().
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > MI PORTAL > Avisos de actividades [avisos] | renderAvisos
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de avisos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderAvisos(){
 const body=document.getElementById('page-body');
 const unread=avisosAlumno.filter(a=>!(a.leida===1||a.leida===true)).length;
 body.innerHTML=SGCCVistaHTML.render("vistas/alumno/secciones/03-show-notice#renderAvisos-1", [`${unread}`, `${avisosAlumno.length?avisosAlumno.map(a=>SGCCVistaHTML.render("vistas/alumno/secciones/03-show-notice#fragmento-1", [`${escHtml(a.tipo==='HORARIO_CAMBIO'?'Cambio de horario':a.tipo==='BAJA_ACTIVIDAD'?'Actividad no vigente':a.tipo==='EVENTO_NUEVO'?'Nuevo evento':a.tipo==='EVENTO_RECORDATORIO'?'Próximo evento':'Aviso del departamento')}`, `${escHtml(a.mensaje)}`, `${escHtml(String(a.fecha_creacion||''))}`, `${consultaMatriculaLocal?'':a.leida===1||a.leida===true?'<span class="tag">Leído</span>':SGCCVistaHTML.render("vistas/alumno/secciones/03-show-notice#fragmento-2", [`${Number(a.id)}`])}`])).join(''):'<div class="empty">No tienes avisos pendientes.</div>'}`]);
}
window.marcarAviso=async function(id){
 if(consultaMatriculaLocal)return;
 try{await api(`/alumnos/notificaciones/${Number(id)}/leida`,{method:'POST'});
  await cargarDatos();renderAvisos();}catch(e){showNotice('error',e.message);}
};


