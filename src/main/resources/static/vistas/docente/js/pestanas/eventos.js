// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/pestanas/eventos.js.md




// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {estado,api,aviso,esc,dibujar,titulo} from '../comun.js?v=ui13.38';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let eventoElegido=0, versionEvento=0;  
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const bool=v=>v===true||v===1||v==='true';

// [BÁSICO] Función/método formatoFecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado formatoFecha; se reutiliza en las instrucciones siguientes.
function formatoFecha(v){return String(v||'').replace('T',' ');}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export async function renderEventos(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const version=++versionEvento,vigente=()=>version===versionEvento&&estado.seccion==='eventos';
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!vigente())return;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 dibujar(titulo('Eventos y asistencia','Consulta eventos y confirma únicamente a estudiantes que realmente asistieron.')+
  SGAEVistaHTML.render("vistas/docente/pestanas/eventos#renderEventos-1", []));
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const eventos=await api('/maestro/eventos');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!vigente())return;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!eventos.length){dibujar(titulo('Eventos y asistencia')+'<div class="empty">No hay eventos registrados.</div>');return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!eventos.some(e=>Number(e.id)===eventoElegido))eventoElegido=Number(eventos[0].id);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const idEvento=eventoElegido,elegido=eventos.find(e=>Number(e.id)===idEvento);
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const alumnos=await api(`/maestro/eventos/${idEvento}/alumnos`);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!vigente()||eventoElegido!==idEvento)return;
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/eventos#renderEventos-2", [`${titulo('Eventos y asistencia','Pase de lista o constatación presencial de tus propios estudiantes.')}`, `${eventos.map(e=>`<option value="${Number(e.id)}" ${Number(e.id)===eventoElegido?'selected':''}>${esc(e.nombre)} · ${esc(e.estado)}</option>`).join('')}`, `${esc(elegido.nombre)}`, `${esc(formatoFecha(elegido.inicio))}`, `${esc(formatoFecha(elegido.fin))}`, `${esc(elegido.lugar)}`, `${esc(elegido.estado)}`, `${Number(elegido.asistentesConfirmados)||0}`, `${alumnos.map(a=>SGAEVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-1", [`${bool(a.asistio)?'✓':SGAEVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-2", [`${Number(a.id)}`, `${esc(a.alumno)}`])}`, `${esc(a.matricula)}`, `${esc(a.alumno)}`, `${bool(a.asistio)?'Confirmada':'Sin confirmar'}`, `${bool(a.asistio)?esc(a.metodo):SGAEVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-3", [`${Number(a.id)}`, `${esc(a.alumno)}`])}`, `${bool(a.asistio)?(bool(a.esMio)?SGAEVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-4", [`${Number(a.id)}`]):'Registrado por otro docente'):SGAEVistaHTML.render("vistas/docente/pestanas/eventos#fragmento-5", [`${Number(a.id)}`])}`])).join('')||SGAEVistaHTML.render("vistas/docente/pestanas/eventos#renderEventos-3", [])}`]));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  document.getElementById('evento-seleccion').onchange=e=>{eventoElegido=Number(e.target.value);renderEventos();};
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  document.getElementById('refrescar-eventos').onclick=renderEventos;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  document.getElementById('guardar-lista-evento').onclick=async()=>{
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const ids=[...document.querySelectorAll('[data-lista-evento]:checked')].map(x=>Number(x.dataset.listaEvento));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!ids.length)return aviso('Selecciona al menos un estudiante que haya asistido al evento.',true);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!confirm(`¿Confirmar pase de lista de ${ids.length} estudiante(s) presentes?`))return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const btn=document.getElementById('guardar-lista-evento');btn.disabled=true;
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las in…
    try{const r=await api(`/maestro/eventos/${idEvento}/pase-lista`,{method:'POST',body:JSON.stringify({alumnos:ids})});if(vigente()&&eventoElegido===idEvento)await renderEventos();aviso(`Lista guardada: ${r.nuevos} nuevo(s), ${r.yaRegistrados} ya registrado(s).`);}
    catch(e){aviso(e.message,true);btn.disabled=false;}
  };
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  document.querySelectorAll('[data-registrar]').forEach(b=>b.onclick=async()=>{
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const id=Number(b.dataset.registrar);const metodo=document.querySelector(`[data-metodo="${id}"]`)?.value;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(metodo==='OBSERVACION'&&!confirm('¿Confirmas que viste personalmente a este estudiante en el evento?'))return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    b.disabled=true;
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{await api(`/maestro/eventos/${idEvento}/asistencia`,{method:'POST',body:JSON.stringify({id_estudiante:id,metodo})});aviso('Asistencia confirmada.');if(vigente()&&eventoElegido===idEvento)await renderEventos();}
    catch(e){aviso(e.message,true);b.disabled=false;}
  });
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  document.querySelectorAll('[data-quitar]').forEach(b=>b.onclick=async()=>{
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!confirm('¿Retirar tu confirmación de asistencia?'))return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    b.disabled=true;
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{await api(`/maestro/eventos/${idEvento}/asistencia/${Number(b.dataset.quitar)}`,{method:'DELETE'});aviso('Registro retirado.');if(vigente()&&eventoElegido===idEvento)await renderEventos();}
    catch(e){aviso(e.message,true);b.disabled=false;}
  });
 }catch(e){if(!vigente())return;aviso('No se pudieron cargar los eventos: '+e.message,true);dibujar(titulo('Eventos y asistencia')+SGAEVistaHTML.render("vistas/docente/pestanas/eventos#renderEventos-4", []));}
}
