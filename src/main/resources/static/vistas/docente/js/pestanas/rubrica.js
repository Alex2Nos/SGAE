/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/docente/js/pestanas/rubrica.js
 * PARA QUÉ SIRVE: Acciones de docente: rubrica. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L60 | Función desdeDB | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: estado.rubrica.map, Number | controles/rutas:
 * L64–67 | Función capturar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: document.querySelectorAll, fields.map, Number, el.querySelector('.crit-nombre').value.trim, el.querySelector, el.querySelector('.crit-peso').value.trim, el.querySelector('.crit-desc').value.trim | controles/rutas: .criterion-row, .crit-nombre, .crit-peso, .crit-tipo, .crit-desc
 * L65 | Control .criterion-row | Localiza este elemento en el documento HTML.
 * L66 | Control .crit-desc | Localiza este elemento en el documento HTML.
 * L66 | Control .crit-nombre | Localiza este elemento en el documento HTML.
 * L66 | Control .crit-peso | Localiza este elemento en el documento HTML.
 * L66 | Control .crit-tipo | Localiza este elemento en el documento HTML.
 * L78–95 | Función renderRubrica | Prepara o actualiza lo que se muestra en pantalla. | Entradas: reset | llamadas: grupoId, desdeDB, borrador.reduce, Number, dibujar, SGAEVistaHTML.render, titulo, borrador.map((c,i)=>SGAEVistaHTML.render ("vistas/docente/pestanas/rubrica#fragmento-1", [`${Number(c.id)||0}`, `${i}`, `${esc(c.nombre_criterio)}`, `${i+1}`, `${esc(c.descripcion)}`, `${i+1}`, `${i+1}`, `${c.tipo_criterio==='actividades'?'selected':''}`, `${c.tipo_criterio==='asistencia'?'selected':''}`, `${esc(c.ponderacion)}`, `${i+1}`, `${window.SGAEIconos.boton('eliminar','Eliminar criterio',`data-remove="${i}"`,'peligro')}`])).join, borrador.map, esc, window.SGAEIconos.boton, document.querySelectorAll('.crit-peso').forEach | controles/rutas: vistas/docente/pestanas/rubrica#renderRubrica-1, , vistas/docente/pestanas/rubrica#fragmento-1, .crit-peso, input, .rubric-summary, agregar-criterio, [data-remove], descartar-rubrica, guardar-rubrica | Buscar también: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:26 (Plantilla); src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:28 (Botón); src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:28 (HTML)
 * L83 | Control .crit-peso | Localiza este elemento en el documento HTML.
 * L84 | Control .crit-peso | Localiza este elemento en el documento HTML.
 * L87 | Control .rubric-summary | Localiza este elemento en el documento HTML.
 * L91 | Control agregar-criterio | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:28 (Botón); src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:28 (HTML)
 * L92 | Control [data-remove] | Localiza este elemento en el documento HTML.
 * L93 | Control descartar-rubrica | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:30 (Botón); src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:30 (HTML)
 * L94 | Control guardar-rubrica | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:30 (Botón); src/main/resources/static/vistas/docente/pestanas/plantillas/pestanas/rubrica.html:30 (HTML)
 * L99–109 | Función guardar | Recibe o prepara una operación de registro; revise las llamadas y el resultado. | Entradas: | llamadas: capturar, aviso, borrador.some, entero, borrador.filter, borrador.reduce, Number, grupoId, api, JSON.stringify, borrador.map, renderRubrica | controles/rutas: /maestro/grupos/${idGrupo}/rubrica
 */



/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/docente/js/pestanas/rubrica.js
 * Vista(s): docente
 * HTML: src/main/resources/static/vistas/docente/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AuthController.java, EventoAsistenciaController.java, MaestroController.java, RecuperacionController.java, SolicitudPrestamoDocenteController.java
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE rubrica.js
 * Archivo: src/main/resources/static/vistas/docente/js/pestanas/rubrica.js
 * HTML: src/main/resources/static/vistas/docente/index.html
 * Controller: src/main/java/sgae/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgae/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgae/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/docente/css/estilos-locales.css
 * CSS: /vistas/docente/css/portal.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - rubrica.js | Vista maestros.
 * Depende de: ./comun.js.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/** Edición de criterios de evaluación sobre rubrica_departamento. */
import {estado,api,aviso,esc,dibujar,grupoId,titulo,entero} from '../comun.js?v=ui13.38';
let borrador=null, grupoBorrador=null; // V20.30: un borrador pertenece a un único grupo.

// GUÍA: Auxiliar de desde db: revisar la transformación de entradas y el resultado utilizado por el módulo.
function desdeDB(){borrador=estado.rubrica.map(c=>({id:c.id_rubrica,nombre_criterio:c.nombre_criterio,ponderacion:Number(c.ponderacion),tipo_criterio:c.tipo_criterio||'actividades',descripcion:c.descripcion||''}));}

// GUÍA: Auxiliar de capturar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: .criterion-row, .crit-nombre, .crit-peso, .crit-tipo, .crit-desc.
function capturar(){
 const fields=[...document.querySelectorAll('.criterion-row')];
 borrador=fields.map(el=>({id:Number(el.dataset.id)||null,nombre_criterio:el.querySelector('.crit-nombre').value.trim(),ponderacion:el.querySelector('.crit-peso').value.trim(),tipo_criterio:el.querySelector('.crit-tipo').value,descripcion:el.querySelector('.crit-desc').value.trim()}));
}

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderRubrica()
 * ARCHIVO REAL: src/main/resources/static/vistas/docente/js/pestanas/rubrica.js
 * MENÚ: docente -> «Mi rúbrica» (clave rubrica). criterios, ponderaciones y guardar.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

export function renderRubrica(reset=false){
 if(!borrador||reset||grupoBorrador!==grupoId()){desdeDB();grupoBorrador=grupoId();}
 const suma=borrador.reduce((a,c)=>a+(Number(c.ponderacion)||0),0);const correcta=suma===100;
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/rubrica#renderRubrica-1", [`${titulo('Mi rúbrica','Define criterios y pesos enteros; la suma debe ser 100 %.')}`, `${borrador.map((c,i)=>SGAEVistaHTML.render("vistas/docente/pestanas/rubrica#fragmento-1", [`${Number(c.id)||0}`, `${i}`, `${esc(c.nombre_criterio)}`, `${i+1}`, `${esc(c.descripcion)}`, `${i+1}`, `${i+1}`, `${c.tipo_criterio==='actividades'?'selected':''}`, `${c.tipo_criterio==='asistencia'?'selected':''}`, `${esc(c.ponderacion)}`, `${i+1}`, `${window.SGAEIconos.boton('eliminar','Eliminar criterio',`data-remove="${i}"`,'peligro')}`])).join('')||'<tr><td colspan="5">Añade al menos un criterio.</td></tr>'}`, `${correcta?'good':'bad'}`, `${suma}`]));
 // U06: actualizar solo el total sin reconstruir los campos mientras se escribe.
 document.querySelectorAll('.crit-peso').forEach(input=>input.addEventListener('input',()=>{
  const pesos=[...document.querySelectorAll('.crit-peso')];
  const total=pesos.reduce((a,p)=>a+(Number(p.value)||0),0);
  const valido=total===100&&pesos.every(p=>p.value!==''&&entero(p.value));
  const resumen=document.querySelector('.rubric-summary');
  resumen.textContent=`Total: ${total}% de 100%`;
  resumen.classList.toggle('good',valido);resumen.classList.toggle('bad',!valido);
 }));
 document.getElementById('agregar-criterio').onclick=()=>{capturar();borrador.push({nombre_criterio:'',tipo_criterio:'actividades',ponderacion:0,descripcion:''});renderRubrica();};
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{capturar();borrador.splice(Number(b.dataset.remove),1);renderRubrica();});
 document.getElementById('descartar-rubrica').onclick=()=>renderRubrica(true);
 document.getElementById('guardar-rubrica').onclick=guardar;
}

// GUÍA: Operación de guardar. Revisar sus entradas y las comprobaciones que preceden a la operación.
// Es async: puede esperar operaciones mediante await.
async function guardar(){
 capturar();if(!borrador.length)return aviso('Añade al menos un criterio.',true);
 if(borrador.some(c=>!c.nombre_criterio||!entero(c.ponderacion)||c.nombre_criterio.length>150))return aviso('Nombre y porcentaje entero entre 0 y 100 son obligatorios.',true);
 if(borrador.filter(c=>c.tipo_criterio==='asistencia').length>1)return aviso('Solo se admite un criterio de asistencia.',true);
 if(borrador.reduce((a,c)=>a+Number(c.ponderacion),0)!==100)return aviso('La suma de ponderaciones debe ser exactamente 100 %.',true);
 const idGrupo=grupoId();
 try{
 await api(`/maestro/grupos/${idGrupo}/rubrica`,{method:'POST',body:JSON.stringify(borrador.map(c=>({...c,ponderacion:Number(c.ponderacion)})))});
 const datos=await api(`/maestro/grupos/${idGrupo}/rubrica`);if(grupoId()===idGrupo){estado.rubrica=datos;if(estado.seccion==='rubrica')renderRubrica(true);else if(grupoBorrador===idGrupo)borrador=null;}if(grupoId()===idGrupo&&estado.seccion==='rubrica')aviso('Rúbrica guardada correctamente.');
 }catch(e){if(grupoId()===idGrupo&&estado.seccion==='rubrica')aviso(e.message,true);}
}
