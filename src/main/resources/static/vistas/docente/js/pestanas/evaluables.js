// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/pestanas/evaluables.js.md




// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {estado,api,aviso,esc,dibujar,grupoId,titulo,entero} from '../comun.js?v=ui13.38';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let tareaActiva=null;


// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function renderEvaluables(){
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const criterios=estado.rubrica.filter(r=>r.tipo_criterio!=='asistencia');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const opciones=criterios.map(r=>`<option value="${Number(r.id_rubrica)}">${esc(r.nombre_criterio)}</option>`).join('');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
 const rows=estado.evaluables.map(t=>SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#fragmento-1", [`${esc(t.nombre_evaluable)}`, `${esc(estado.rubrica.find(r=>Number(r.id_rubrica)===Number(t.id_rubrica))?.nombre_criterio||'—')}`, `${esc(t.fecha_entrega||'—')}`, `${window.SGAEIconos.boton('calificar','Calificar',`data-grade="${Number(t.id_evaluable)}"`,'primario')}`, `${window.SGAEIconos.boton('eliminar','Eliminar',`data-off="${Number(t.id_evaluable)}"`,'peligro')}`])).join('');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#renderEvaluables-1", [`${titulo('Actividades evaluables','Registra actividades del grupo y asigna calificaciones de 0 a 100, sin subir archivos.')}`, `${opciones||'<option value="">Primero crea tu rúbrica</option>'}`, `${!opciones?'disabled':''}`, `${estado.evaluables.length}`, `${rows||SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#renderEvaluables-2", [])}`]));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('form-tarea').onsubmit=crear;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 document.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{tareaActiva=estado.evaluables.find(t=>Number(t.id_evaluable)===Number(b.dataset.grade));dibujarCalificacion();});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 document.querySelectorAll('[data-off]').forEach(b=>b.onclick=()=>desactivar(Number(b.dataset.off)));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(tareaActiva){tareaActiva=estado.evaluables.find(t=>Number(t.id_evaluable)===Number(tareaActiva.id_evaluable))||null;if(tareaActiva)dibujarCalificacion();}
}

// [BÁSICO] Función/método crear: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor llamado crear; se reutiliza en las instrucciones siguientes.
async function crear(e){e.preventDefault();const nombre=document.getElementById('nombre-tarea').value.trim();const id=Number(document.getElementById('criterio-tarea').value);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!nombre||!id)return aviso('Indica nombre y criterio válido.',true);
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las in…
 const idGrupo=grupoId();try{await api(`/maestro/grupos/${idGrupo}/evaluables`,{method:'POST',body:JSON.stringify({nombre_evaluable:nombre,id_rubrica:id})});const datos=await api(`/maestro/grupos/${idGrupo}/evaluables`);if(grupoId()===idGrupo){estado.evaluables=datos;if(estado.seccion==='evaluables')renderEvaluables();}if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso('Actividad evaluable registrada.');}catch(e){if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso(e.message,true);}
}

// [BÁSICO] Función/método desactivar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
async function desactivar(id){if(!confirm('¿Eliminar esta actividad evaluable? Ya no aparecerá en la lista; las calificaciones capturadas se conservan en el historial.'))return;
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las in…
 const idGrupo=grupoId();try{await api(`/maestro/evaluables/${id}`,{method:'DELETE'});const datos=await api(`/maestro/grupos/${idGrupo}/evaluables`);if(grupoId()===idGrupo){estado.evaluables=datos;if(Number(tareaActiva?.id_evaluable)===id)tareaActiva=null;if(estado.seccion==='evaluables')renderEvaluables();}if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso('Actividad evaluable eliminada.');}catch(e){if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso(e.message,true);}
}

// [BÁSICO] Función/método dibujarCalificacion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function dibujarCalificacion(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const t=tareaActiva;if(!t)return;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
 document.getElementById('panel-calificar').innerHTML=SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#dibujarCalificacion-1", [`${esc(t.nombre_evaluable)}`, `${estado.alumnos.map(a=>{
 const v=estado.notas.find(n=>Number(n.id_evaluable)===Number(t.id_evaluable)&&Number(n.id_inscripcion)===Number(a.id_inscripcion))?.calificacion;
 return SGAEVistaHTML.render("vistas/docente/pestanas/evaluables#fragmento-2", [`${esc(a.numero_control)}`, `${esc(a.nombre)}`, `${v??''}`, `${estado.calificaciones.some(c=>Number(c.id_inscripcion)===Number(a.id_inscripcion))||a.estado_inscripcion==='Acreditado'?'disabled title="Resultado final registrado"':''}`, `${v??''}`, `${Number(a.id_inscripcion)}`]);
 }).join('')||'<tr><td colspan="3">Sin estudiantes inscritos.</td></tr>'}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los…
 document.getElementById('cerrar-calificaciones').onclick=()=>{tareaActiva=null;document.getElementById('panel-calificar').innerHTML='';};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('guardar-notas-tarea').onclick=guardarNotas;
}

// [BÁSICO] Función/método guardarNotas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor llamado guardarNotas; se…
async function guardarNotas(){const regs=[...document.querySelectorAll('[data-tarea-alumno]')].filter(i=>!i.disabled&&i.value.trim()!==''&&i.value!==i.dataset.notaOriginal);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!regs.length)return aviso('No hay nuevas calificaciones o cambios para guardar. Un campo vacío significa pendiente.',true);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(regs.some(i=>!entero(i.value)))return aviso('Todas las notas deben ser enteros entre 0 y 100.',true);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(!tareaActiva)return;const idGrupo=grupoId(),idTarea=Number(tareaActiva.id_evaluable);
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finaliza…
 try{await api(`/maestro/evaluables/${idTarea}/calificaciones`,{method:'POST',body:JSON.stringify(regs.map(i=>({id_inscripcion:Number(i.dataset.tareaAlumno),calificacion:Number(i.value)})))});const datos=await api(`/maestro/grupos/${idGrupo}/calificaciones-tarea`);if(grupoId()===idGrupo){estado.notas=datos;if(estado.seccion==='evaluables'&&Number(tareaActiva?.id_evaluable)===idTarea)dibujarCalificacion();}if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso('Calificaciones de la actividad guardadas.');}catch(e){if(grupoId()===idGrupo&&estado.seccion==='evaluables')aviso(e.message,true);}
}
