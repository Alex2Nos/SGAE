/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/jefatura/js/docentes/13-guardar-acceso-docente.js
 * PARA QUÉ SIRVE: Acciones de jefatura: 13 guardar acceso docente. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L24–30 | Función abrirAccesoDocente | Abre el apartado, formulario o ventana indicado por su nombre. | Entradas: persona | llamadas: Number, el, SGAEVistaHTML.render, escapeH, el('edit-overlay').classList.remove | controles/rutas: vistas/jefatura/docentes/13-guardar-acceso-docente#abrirAccesoDocente-1 | Buscar también: src/main/resources/static/vistas/jefatura/pestanas/plantillas/docentes/13-guardar-acceso-docente.html:22 (Plantilla)
 * L34–42 | Función guardarAccesoDocente | Recibe o prepara una operación de registro; revise las llamadas y el resultado. | Entradas: | llamadas: Number.isInteger, el('doc-login').value.trim, el, el('doc-correo').value.trim, api, JSON.stringify, closeForm, navigate, notify | controles/rutas: /api/jefe/docentes/${id}/acceso
 * L38 | Ruta /api/jefe/docentes/${id}/acceso | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java:436 (Ruta Java Post)
 */




'use strict';


// GUÍA: Control de acceso a la interfaz o flujo: abrir acceso docente. Conservar el contexto y los identificadores utilizados.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: persona.
function abrirAccesoDocente(persona){
 state.editing=Number(persona.id_empleado);state.formResource='acceso-docente';state.formMeta=null;
 el('editor-title').textContent=`Habilitar acceso · ${persona.nombres} ${persona.primerApellido||''}`;
 el('form-message').className='error hidden';
 el('edit-fields').innerHTML=SGAEVistaHTML.render("vistas/jefatura/docentes/13-guardar-acceso-docente#abrirAccesoDocente-1", [`${escapeH(persona.correo||'')}`]);
 el('edit-overlay').classList.remove('hidden');
}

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
