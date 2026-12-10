/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js
 * PARA QUÉ SIRVE: Acciones de jefatura: constancias historicas. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L60–80 | Función renderHistoricasPendientes | Prepara o actualiza lo que se muestra en pantalla. | Entradas: | llamadas: setHeading, api, el, SGAEVistaHTML.render, rows.map(x=>SGAEVistaHTML.render ("vistas/jefatura/constancias/constancias-historicas#fragmento-1", [`${escapeH(x.matricula)}`, `${escapeH(x.alumno)}`, `${escapeH(x.actividad)}`, `${escapeH(x.calificacion)}`, `${escapeH(x.folio)}`, `${Number(x.autorizada)===1?'<span class="tag">Autorizada, pendiente de emisión</span>':SGAEIconos.boton('validar','Revisar expediente',`data-autorizar-hist="${Number(x.id)}"`,'primario')}`])).join, rows.map, escapeH, Number, SGAEIconos.boton, el('page-body').querySelectorAll('[data-autorizar-hist]').forEach, el('page-body').querySelectorAll, btn.addEventListener | controles/rutas: /api/constancias-historicas/pendientes, vistas/jefatura/constancias/constancias-historicas#renderHistoricasPendientes-1, , vistas/jefatura/constancias/constancias-historicas#fragmento-1, [data-autorizar-hist], click, /api/constancias-historicas/${id}/autorizar | Buscar también: src/main/resources/static/vistas/jefatura/pestanas/plantillas/constancias/constancias-historicas.html:18 (Plantilla); src/main/resources/static/vistas/jefatura/pestanas/plantillas/constancias/constancias-historicas.html:24 (Plantilla)
 * L62 | Ruta /api/constancias-historicas/pendientes | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java:39 (Ruta Java Get)
 * L64 | Control [data-autorizar-hist] | Localiza este elemento en el documento HTML.
 * L74 | Ruta /api/constancias-historicas/${id}/autorizar | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java:51 (Ruta Java Post)
 */

/* SGAE V20.30.6 | Hallazgos: E05 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */


/* SGAE V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE constancias-historicas.js
 * Archivo: src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE - constancias-historicas.js | Vista jefatura.
 * Depende de: DOM + fetch/API SGAE.
 * Backend: endpoints SGAE bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGAE V13.1 — Revisión documental extraordinaria desde Jefatura.
   No acredita sin revisión manual ni cambia automáticamente los datos al consultar. */
'use strict';

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderHistoricasPendientes()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js
 * MENÚ: jefatura -> «Regularización histórica» (clave historicas). pendientes de regularización; Controller ConstanciaHistoricaController.java.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de historicas pendientes. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderHistoricasPendientes(){
 setHeading('Regularización histórica','Constancias','Autoriza el cotejo de identidad y evidencia de folios antiguos antes de que Secretaría los emita.');
 const rows=await api('/api/constancias-historicas/pendientes');
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/constancias-historicas#renderHistoricasPendientes-1", [`${rows.map(x=>SGAEVistaHTML.render("vistas/jefatura/constancias/constancias-historicas#fragmento-1", [`${escapeH(x.matricula)}`, `${escapeH(x.alumno)}`, `${escapeH(x.actividad)}`, `${escapeH(x.calificacion)}`, `${escapeH(x.folio)}`, `${Number(x.autorizada)===1?'<span class="tag">Autorizada, pendiente de emisión</span>':SGAEIconos.boton('validar','Revisar expediente',`data-autorizar-hist="${Number(x.id)}"`,'primario')}`])).join('')||'<tr><td colspan="6">No hay folios pendientes.</td></tr>'}`]);
 el('page-body').querySelectorAll('[data-autorizar-hist]').forEach(btn=>btn.addEventListener('click',async()=>{
   const id=Number(btn.dataset.autorizarHist),x=rows.find(r=>Number(r.id)===id);
   const inscripcion=prompt(`Selecciona el ID de la inscripción del documento original (${x?.fecha_original||'sin fecha registrada'}): ${x?.inscripciones||'sin opciones'}`);
   if(!inscripcion||!/^\d+$/.test(inscripcion))return;
   const referencia=prompt(`Referencia del documento cotejado para ${x?.alumno||'el estudiante'} (folio o acta):`);
   if(referencia===null)return;
   const justificacion=prompt('Justificación documental (mínimo 30 caracteres). Incluye la evidencia de identidad y de acreditación histórica:');
   if(justificacion===null)return;
   if(!confirm('Confirma que comprobaste la identidad y el documento original. Esta autorización permite que Secretaría emita el folio histórico.'))return;
   try{
     await api(`/api/constancias-historicas/${id}/autorizar`,{method:'POST',body:JSON.stringify({
       id_inscripcion:Number(inscripcion),referencia:referencia.trim(),justificacion:justificacion.trim(),identidadCotejada:true,confirmacion:'AUTORIZAR'})});
     await renderHistoricasPendientes();notify('Autorización documental guardada. Secretaría ya puede emitir el folio.');
   }catch(e){notify(e.message,true);}
 }));
 button('Actualizar','line',()=>navigate('historicas'));
}
