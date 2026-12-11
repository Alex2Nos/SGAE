// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/docentes/13-guardar-acceso-docente.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método abrirAccesoDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrirAccesoDocente(persona){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.editing=Number(persona.id_empleado);state.formResource='acceso-docente';state.formMeta=null;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 el('editor-title').textContent=`Habilitar acceso · ${persona.nombres} ${persona.primerApellido||''}`;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('form-message').className='error hidden';
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('edit-fields').innerHTML=SGAEVistaHTML.render("vistas/jefatura/docentes/13-guardar-acceso-docente#abrirAccesoDocente-1", [`${escapeH(persona.correo||'')}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 el('edit-overlay').classList.remove('hidden');
}

// [BÁSICO] Función/método guardarAccesoDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function guardarAccesoDocente(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const id=state.editing;if(!Number.isInteger(id))return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 const body={usuario_login:el('doc-login').value.trim(),correo:el('doc-correo').value.trim(),contrasena:el('doc-pass').value};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
 state.busy=true;el('submit-editor').disabled=true;
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{await api(`/api/jefe/docentes/${id}/acceso`,{method:'POST',body:JSON.stringify(body)});
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  closeForm();state.refCache={};await navigate('docentes');notify('Acceso Docente habilitado. Se envió la verificación al correo. Entrega la contraseña temporal por un medio seguro.');}
 catch(e){el('form-message').textContent=e.message;el('form-message').className='error';}
 finally{state.busy=false;el('submit-editor').disabled=false;}
}
