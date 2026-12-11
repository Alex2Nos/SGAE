// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/pestanas/calificaciones.js.md




// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {estado,api,aviso,esc,dibujar,titulo,asistenciaPct,asistenciaEnRevision,calificacion,calificacionEnRevision,entero,fechaHoy} from '../comun.js?v=ui13.38';

// [BÁSICO] Función/método calcular: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function calcular(id){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(asistenciaEnRevision(id)||!estado.rubrica.length)return null;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let suma=0,pesoTotal=0;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for(const crit of estado.rubrica){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const peso=Number(crit.ponderacion);if(!Number.isFinite(peso))return null;pesoTotal+=peso;if(peso===0)continue;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let promedio;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(crit.tipo_criterio==='asistencia')promedio=asistenciaPct(id);
  else{
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const tareas=estado.evaluables.filter(t=>Number(t.id_rubrica)===Number(crit.id_rubrica));
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!tareas.length)return null;
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const notas=tareas.map(t=>{
     // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
     const filas=estado.notas.filter(n=>Number(n.id_evaluable)===Number(t.id_evaluable)&&Number(n.id_inscripcion)===Number(id));
     // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
     return filas.length===1?filas[0].calificacion:null;
   });
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(notas.some(v=>v===null||v===undefined||!Number.isFinite(Number(v))||Number(v)<0||Number(v)>100))return null;
   // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
   promedio=notas.reduce((a,b)=>a+Number(b),0)/notas.length;
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(promedio===null||promedio===undefined)return null;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  suma+=promedio*peso/100;
 }
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return pesoTotal===100?Math.round(suma):null;
}
/** Fecha límite del grupo (Jefatura). Después de ella el servidor rechaza cambios del docente. */

// [BÁSICO] Función/método plazoCerrado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado plazoCerrado; se reutiliza en las instrucciones siguientes.
function plazoCerrado(){const f=String(estado.grupo?.fecha_limite_calificaciones||'').slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(f)&&f<fechaHoy();}


// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function renderCalificaciones(){
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const filas=estado.alumnos.map(a=>{const nota=calcular(a.id_inscripcion);const vigente=calificacion(a.id_inscripcion);const conflicto=calificacionEnRevision(a.id_inscripcion)||asistenciaEnRevision(a.id_inscripcion);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#fragmento-1", [`${esc(a.numero_control)}`, `${esc(a.nombre)}`, `${asistenciaEnRevision(a.id_inscripcion)?'En revisión':asistenciaPct(a.id_inscripcion)??'Sin sesiones'}`, `${asistenciaPct(a.id_inscripcion)===null?'':'%'}`, `${nota===null?`<span class="pill warn">${conflicto?'En revisión':'Pendiente'}</span>`:`<span class="pill ${nota>=70?'good':'warn'}">${nota}</span>`}`, `${calificacionEnRevision(a.id_inscripcion)?'En revisión':vigente===null?'—':esc(vigente)}`, `${conflicto?'<span class="pill warn">Requiere revisión</span>':a.estado_inscripcion==='Acreditado'?'<span class="muted">Validada por Secretaría</span>':nota===null?'<span class="muted">Faltan criterios o notas</span>':SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#fragmento-2", [`${Number(a.id_inscripcion)}`])}`]);
 }).join('');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/calificaciones#renderCalificaciones-1", [`${titulo('Calificaciones finales','Resultado ponderado de la rúbrica y el registro de asistencia.')}`, `${estado.grupo?.fecha_limite_calificaciones?`<p><strong>Fecha límite de calificaciones: ${esc(window.SGAEFormularios.fecha(estado.grupo.fecha_limite_calificaciones))}</strong>${plazoCerrado()?' · El plazo terminó: solicita a Jefatura cualquier corrección.':''}</p>`:''}`, `${filas||'<tr><td colspan="6">Sin estudiantes inscritos.</td></tr>'}`]));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 document.querySelectorAll('[data-final]').forEach(b=>b.onclick=()=>guardarFinal(Number(b.dataset.final)));
}

// [BÁSICO] Función/método guardarFinal: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado guardarFin…
async function guardarFinal(id){if(calificacionEnRevision(id)||asistenciaEnRevision(id))return aviso('El expediente requiere revisión.',true);if(plazoCerrado())return aviso('Terminó la fecha límite de calificaciones de este grupo. Solicita a Jefatura la corrección.',true);const nota=calcular(id);if(nota===null||!entero(nota))return aviso('No hay una calificación final completa.',true);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!confirm(`¿Guardar calificación final ${nota} para esta inscripción?`))return;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const idGrupo=Number(estado.grupo?.id_grupo);
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{await api(`/maestro/inscripciones/${id}/calificacion`,{method:'PUT',body:JSON.stringify({calificacion:nota,observaciones:'Calculada con rúbrica del grupo'})});
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const datos=await api(`/maestro/grupos/${idGrupo}/calificaciones`);if(Number(estado.grupo?.id_grupo)===idGrupo){estado.calificaciones=datos;if(estado.seccion==='calificaciones')renderCalificaciones();}aviso(`Calificación ${nota} guardada. Pendiente de validación por Secretaría.`);
 }catch(e){aviso(e.message,true);}
}
