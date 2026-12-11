// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/maestro.js.md




// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {estado,api,aviso,esc,dibujar,grupoId} from './comun.js?v=ui13.38';
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {renderAsistencia} from './pestanas/asistencia.js?v=ui13.38';
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {renderRubrica} from './pestanas/rubrica.js?v=ui13.38';
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {renderEvaluables} from './pestanas/evaluables.js?v=ui13.38';
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {renderCalificaciones} from './pestanas/calificaciones.js?v=ui13.38';
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {renderInventario} from './pestanas/inventario.js?v=ui13.38';
// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {renderEventos} from './pestanas/eventos.js?v=ui13.38';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const secciones={alumnos:renderAsistencia,rubrica:renderRubrica,evaluables:renderEvaluables,calificaciones:renderCalificaciones,eventos:renderEventos,inventario:renderInventario,
   
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
cuenta:()=>window.SGAEMiCuenta?.render(document.getElementById('page-body'),estado.usuario)};

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let versionCargaGrupo=0, cargandoGrupo=false;
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const vistasDeGrupo=new Set(['alumnos','rubrica','evaluables','calificaciones']);
// [BÁSICO] Función/método cargarGrupo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarGrupo(){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const version=++versionCargaGrupo,id=grupoId();
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 for(const k of ['alumnos','asistencias','rubrica','evaluables','notas','calificaciones','inventario','errores'])estado[k]=[];
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 cargandoGrupo=!!id;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
 if(!id){document.getElementById('grupo-resumen').textContent='Sin grupo asignado';pintar();return;}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 document.getElementById('grupo-resumen').textContent=`${estado.grupo.nombre_actividad} · ${estado.grupo.nombre_grupo} · Cargando…`;
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(vistasDeGrupo.has(estado.seccion)||estado.seccion==='inventario')pintar();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const tareas=[['alumnos',`/maestro/grupos/${id}/alumnos`],['asistencias',`/maestro/grupos/${id}/asistencias`],['rubrica',`/maestro/grupos/${id}/rubrica`],['evaluables',`/maestro/grupos/${id}/evaluables`],['notas',`/maestro/grupos/${id}/calificaciones-tarea`],['calificaciones',`/maestro/grupos/${id}/calificaciones`],['inventario',`/maestro/grupos/${id}/inventario`]];
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(estado.usuario?.inventarioHabilitado!==true)tareas.pop();
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const resultados=await Promise.allSettled(tareas.map(t=>api(t[1])));
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(version!==versionCargaGrupo||grupoId()!==id)return;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 cargandoGrupo=false;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 estado.errores=[];
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 resultados.forEach((r,i)=>{const key=tareas[i][0];if(r.status==='fulfilled')estado[key]=Array.isArray(r.value)?r.value:[];else{estado[key]=[];estado.errores.push(`${key}: ${r.reason.message}`);}});
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(estado.errores.length)aviso('Algunas consultas no pudieron completarse: '+estado.errores.join(' · '),true);else aviso('');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 document.getElementById('grupo-resumen').textContent=`${estado.grupo.nombre_actividad} · ${estado.grupo.nombre_grupo} · ${estado.grupo.horario_texto||'Horario pendiente'}`;
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 mostrarAjustesDocente();
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(vistasDeGrupo.has(estado.seccion)||estado.seccion==='inventario')pintar();
}
// [BÁSICO] Función/método mostrarAjustesDocente: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function mostrarAjustesDocente(grupos=estado.grupos){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
 const host=document.getElementById('ajustes-docente-ui5');if(!host)return;
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const lista=(grupos||[]).flatMap(g=>(g.ajustes||[]).map(a=>({g,a})));
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const avisos=(grupos||[]).flatMap(g=>(g.avisosHorario||[]).map(a=>({g,a}))).sort((a,b)=>String(b.a.fecha_creacion).localeCompare(String(a.a.fecha_creacion)));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!lista.length&&!avisos.length){host.hidden=true;host.textContent='';return;}
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const abierto=host.querySelector?.('details')?.open;host.hidden=false;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 host.innerHTML=`<details ${abierto?'open':''}><summary><strong>Avisos de programación · ${lista.length} ajuste(s) próximo(s) · ${avisos.length} aviso(s) recientes</strong></summary>
 ${lista.length?'<h4>Próximas sesiones modificadas</h4>':''}${lista.map(({g,a})=>`<p>${esc(g.nombre_actividad)} / ${esc(g.nombre_grupo)} · ${esc(a.fecha)} · ${esc(a.tipo==='SUSPENDIDA'?'Suspendida':a.inicio+'–'+a.fin)} · ${esc(a.nombre_lugar||'')} · ${esc(a.motivo||'')}</p>`).join('')}
 ${avisos.length?'<h4>Notificaciones recibidas</h4>':''}${avisos.map(({a})=>`<p>${esc(a.mensaje)} <small>${esc(a.fecha_creacion)}</small></p>`).join('')}</details>`;
}

// [BÁSICO] Función/método pintar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function pintar(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(vistasDeGrupo.has(estado.seccion)||estado.seccion==='inventario'){
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
  if(cargandoGrupo){dibujar(SGAEVistaHTML.render("vistas/docente/maestro#pintar-1", []));return;}
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const requisitos={alumnos:['alumnos','asistencias'],rubrica:['rubrica'],evaluables:['alumnos','rubrica','evaluables','notas'],calificaciones:['alumnos','asistencias','rubrica','evaluables','notas','calificaciones']};
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
  if((requisitos[estado.seccion]||[]).some(k=>estado.errores.some(e=>e.startsWith(k+':')))){dibujar(SGAEVistaHTML.render("vistas/docente/maestro#pintar-2", []));return;}
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo …
  if(!grupoId()&&estado.seccion!=='inventario'){dibujar(SGAEVistaHTML.render("vistas/docente/maestro#pintar-3", []));return;}
 }
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 secciones[estado.seccion]?.();
}

// [BÁSICO] Función/método navegar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que lla…
function navegar(sec){if(sec==='inventario'&&estado.usuario?.inventarioHabilitado!==true)return;if(window.SGAEPaginas?.cambio('docente',sec))return;estado.seccion=sec;window.SGAEDocenteMenu.seleccionar(sec);pintar();if(innerWidth<=900)document.querySelector('.sidebar').classList.remove('show');}

// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export async function refrescar(){if(grupoId()){const gs=await api('/maestro/mis-grupos');if(Array.isArray(gs)){estado.grupos=gs;estado.grupo=gs.find(g=>String(g.id_grupo)===String(grupoId()))||null;}await cargarGrupo();}}

// [BÁSICO] Función/método iniciar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function iniciar(){
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutil…
  const usuario=await api('/auth/me');if(usuario.role!=='maestro'){location.replace('/');return;}estado.usuario=usuario;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.SGAEDocenteMenu.iniciar(navegar,usuario.inventarioHabilitado===true);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  document.getElementById('identity').textContent=`${usuario.username} · Docente`;
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const permitidos=window.SGAEDocenteMenu.ids.filter(id=>id!=='inventario'||usuario.inventarioHabilitado===true);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const pagina=window.SGAEPaginas?.inicio('docente',usuario.requiereCambioContrasena?'cuenta':null,permitidos);if(window.SGAEPaginas&&!pagina)return;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(usuario.requiereCambioContrasena){document.body.style.visibility='visible';navegar('cuenta');return;}
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  estado.seccion=pagina||'alumnos';window.SGAEDocenteMenu.seleccionar(estado.seccion);
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const grupos=await api('/maestro/mis-grupos');estado.grupos=Array.isArray(grupos)?grupos:[];
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
  const sel=document.getElementById('selector-grupo');sel.innerHTML=estado.grupos.length?estado.grupos.map(g=>`<option value="${Number(g.id_grupo)}">${esc(g.nombre_actividad)} — ${esc(g.nombre_grupo)}</option>`).join(''):'<option value="">Sin grupos asignados</option>';
  // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let elegido=null;try{elegido=sessionStorage.getItem('sgae.docente.grupo');}catch(_){}
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  estado.grupo=estado.grupos.find(g=>String(g.id_grupo)===elegido)||estado.grupos[0]||null;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  if(estado.grupo)sel.value=String(estado.grupo.id_grupo);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  document.body.style.visibility='visible';await cargarGrupo();if(!vistasDeGrupo.has(estado.seccion)&&estado.seccion!=='inventario')pintar();
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  window.SGAEMiCuenta?.avisar(usuario,()=>navegar('cuenta'));
 }catch(err){document.body.style.visibility='visible';aviso('No se pudo cargar la sesión: '+err.message,true);dibujar(SGAEVistaHTML.render("vistas/docente/maestro#iniciar-1", []));}
}
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
SGAEVistaHTML.alListo(()=>{
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigui…
 document.getElementById('selector-grupo').addEventListener('change',e=>{estado.grupo=estado.grupos.find(g=>String(g.id_grupo)===e.target.value)||null;try{sessionStorage.setItem('sgae.docente.grupo',e.target.value);}catch(_){}cargarGrupo();});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('refresh-teacher').addEventListener('click',refrescar);
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Maneja errores…
 document.getElementById('btn-exit').addEventListener('click',async()=>{await fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'}).catch(()=>{});location.replace('/');});
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 iniciar();
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llam…
 setInterval(async()=>{if(document.hidden||!estado.usuario||estado.usuario.requiereCambioContrasena)return;try{const g=await api('/maestro/mis-grupos');if(Array.isArray(g))mostrarAjustesDocente(g);}catch(e){ }},60000);
});
