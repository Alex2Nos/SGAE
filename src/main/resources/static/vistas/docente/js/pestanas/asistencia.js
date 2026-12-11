// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/pestanas/asistencia.js.md




// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {estado,api,aviso,esc,dibujar,grupoId,titulo,fechaHoy,asistenciaPct,asistenciaEnRevision,csv} from '../comun.js?v=ui13.38';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let fecha=fechaHoy();


// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function renderAsistencia(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const g=estado.grupo;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!g)return dibujar('<div class="empty">Selecciona un grupo.</div>');
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const filas=estado.alumnos.map(a=>{
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const regs=estado.asistencias.filter(x=>Number(x.id_inscripcion)===Number(a.id_inscripcion));
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const delDia=regs.filter(x=>String(x.fecha_clase||'').slice(0,10)===fecha);const reg=new Set(delDia.map(x=>x.estado_asistencia)).size===1?delDia[0]:null;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const pct=asistenciaPct(a.id_inscripcion);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
  return SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#fragmento-1", [`${esc(a.numero_control)}`, `${esc(a.nombre)}`, `${esc(a.carrera)}`, `${asistenciaEnRevision(a.id_inscripcion)?'<span class="pill warn">En revisión</span>':pct===null?'<span class="pill warn">Sin captura</span>':SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#fragmento-2", [`${pct}`, `${new Set(estado.asistencias.map(r=>String(r.fecha_clase||'').slice(0,10)).filter(Boolean)).size}`, `${new Set(regs.map(r=>String(r.fecha_clase||'').slice(0,10)).filter(Boolean)).size}`])}`, `${Number(a.id_inscripcion)}`, `${esc(a.nombre)}`, `${['Presente','Ausente','Justificada'].map(e=>`<option value="${e}" ${reg?.estado_asistencia===e?'selected':''}>${e}</option>`).join('')}`]);
 }).join('');
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#renderAsistencia-1", [`${titulo('Mis estudiantes y asistencia',`${g.nombre_actividad} · ${g.nombre_grupo} · ${g.horario_texto||'Horario por definir'} · ${g.nombre_lugar||'Lugar por definir'}`)}`, `${fecha}`, `${fechaHoy()}`, `${filas||SGAEVistaHTML.render("vistas/docente/pestanas/asistencia#renderAsistencia-2", [])}`]));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('fecha-asistencia').onchange=e=>{fecha=e.target.value;renderAsistencia();};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('guardar-asistencia').onclick=guardar;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('btn-imprimir-asistencia').onclick=()=>print();
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 document.getElementById('btn-exportar-asistencia').onclick=()=>csv(`asistencia_grupo_${grupoId()}.csv`,['Matrícula','Estudiante','Carrera','Asistencia acumulada'],estado.alumnos.map(a=>[a.numero_control,a.nombre,a.carrera,asistenciaEnRevision(a.id_inscripcion)?'En revisión':asistenciaPct(a.id_inscripcion)??'Sin sesiones']));
}

// [BÁSICO] Función/método guardar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function guardar(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const controles=[...document.querySelectorAll('[data-asistencia]')];
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!controles.length)return aviso('No hay estudiantes inscritos para pasar lista.',true);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(controles.some(el=>!el.value))return aviso('Selecciona asistencia para todos los estudiantes del grupo en esta fecha.',true);
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const regs=controles.map(el=>({id_inscripcion:Number(el.dataset.asistencia),estado:el.value}));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const idGrupo=grupoId(),boton=document.getElementById('guardar-asistencia');boton.disabled=true;
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las in…
 try{await api(`/maestro/grupos/${idGrupo}/asistencias`,{method:'POST',body:JSON.stringify({fecha,registros:regs})});const datos=await api(`/maestro/grupos/${idGrupo}/asistencias`);if(grupoId()===idGrupo){estado.asistencias=datos;if(estado.seccion==='alumnos')renderAsistencia();}if(grupoId()===idGrupo&&estado.seccion==='alumnos')aviso('Asistencia registrada correctamente.');}
 catch(e){if(grupoId()===idGrupo&&estado.seccion==='alumnos')aviso(e.message,true);}finally{if(boton.isConnected)boton.disabled=false;}
}
