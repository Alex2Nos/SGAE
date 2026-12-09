/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Jefatura: guardar acceso docente. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/docentes/13-guardar-acceso-docente.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: abrirAccesoDocente, guardarAccesoDocente.
 * Segmentos API: /api/jefe/docentes/${id}/acceso.
 */




'use strict';


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > PERSONAL > Docentes y empleados [docentes] | abrirAccesoDocente
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Control de acceso a la interfaz o flujo: abrir acceso docente. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: persona.
function abrirAccesoDocente(persona){
 state.editing=Number(persona.id_empleado);state.formResource='acceso-docente';state.formMeta=null;
 el('editor-title').textContent=`Habilitar acceso · ${persona.nombres} ${persona.primerApellido||''}`;
 el('form-message').className='error hidden';
 el('edit-fields').innerHTML=SGCCVistaHTML.render("vistas/jefatura/docentes/13-guardar-acceso-docente#abrirAccesoDocente-1", [`${escapeH(persona.correo||'')}`]);
 el('edit-overlay').classList.remove('hidden');
}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > PERSONAL > Docentes y empleados [docentes] | guardarAccesoDocente
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Operación de guardar acceso docente. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/docentes/${id}/acceso.
async function guardarAccesoDocente(){
 const id=state.editing;if(!Number.isInteger(id))return;
 const body={usuario_login:el('doc-login').value.trim(),correo:el('doc-correo').value.trim(),contrasena:el('doc-pass').value};
 state.busy=true;el('submit-editor').disabled=true;
 try{await api(`/api/jefe/docentes/${id}/acceso`,{method:'POST',body:JSON.stringify(body)});
  closeForm();state.refCache={};await navigate('docentes');notify('Acceso Docente habilitado. Se envió la verificación al correo. Entrega la contraseña temporal por un medio seguro.');}
 catch(e){el('form-message').textContent=e.message;el('form-message').className='error';}
 finally{state.busy=false;el('submit-editor').disabled=false;}
}
