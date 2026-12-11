// [BÁSICO] Código de alumno que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/alumno/js/secciones/03-show-notice.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método escHtml: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function escHtml(s) {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}


// [BÁSICO] Función/método showNotice: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function showNotice(type, msg) {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const el = document.getElementById('notice');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!msg) { el.classList.add('hidden'); return; }
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    el.className = 'notice' + (type === 'error' ? ' error' : '');
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    el.textContent = msg;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    el.classList.remove('hidden');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (type !== 'error') setTimeout(() => el.classList.add('hidden'), 4000);
}


// [BÁSICO] Función/método fechaISOVisible: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function fechaISOVisible(valor){return window.SGAEFormularios.fecha(valor,false);}



// [BÁSICO] Función/método renderAvisos: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderAvisos(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const body=document.getElementById('page-body');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const unread=avisosAlumno.filter(a=>!(a.leida===1||a.leida===true)).length;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 body.innerHTML=SGAEVistaHTML.render("vistas/alumno/secciones/03-show-notice#renderAvisos-1", [`${unread}`, `${avisosAlumno.length?avisosAlumno.map(a=>SGAEVistaHTML.render("vistas/alumno/secciones/03-show-notice#fragmento-1", [`${escHtml(a.tipo==='HORARIO_CAMBIO'?'Cambio de horario':a.tipo==='BAJA_ACTIVIDAD'?'Actividad no vigente':a.tipo==='EVENTO_NUEVO'?'Nuevo evento':a.tipo==='EVENTO_RECORDATORIO'?'Próximo evento':'Aviso del departamento')}`, `${escHtml(a.mensaje)}`, `${escHtml(String(a.fecha_creacion||''))}`, `${consultaMatriculaLocal?'':a.leida===1||a.leida===true?'<span class="tag">Leído</span>':SGAEVistaHTML.render("vistas/alumno/secciones/03-show-notice#fragmento-2", [`${Number(a.id)}`])}`])).join(''):'<div class="empty">No tienes avisos pendientes.</div>'}`]);
}
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.marcarAviso=async function(id){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(consultaMatriculaLocal)return;
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{await api(`/alumnos/notificaciones/${Number(id)}/leida`,{method:'POST'});
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
  await cargarDatos();renderAvisos();}catch(e){showNotice('error',e.message);}
};


