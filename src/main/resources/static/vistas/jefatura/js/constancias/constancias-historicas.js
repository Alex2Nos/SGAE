/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Jefatura: constancias historicas. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderHistoricasPendientes.
 * Segmentos API: /api/constancias-historicas/pendientes, /api/constancias-historicas/${id}/autorizar.
 */

/* SGCC V20.30.6 | Hallazgos: E05 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */


/* SGCC V20.17 | Referencia de mantenimiento
 * JavaScript: src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js
 * Vista(s): jefatura
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * CSS: /compartido/css/panel.css y /vistas/<rol>/css/ cuando aplica
 * Controllers: AltaMasivaController.java, ConstanciaHistoricaController.java, InventarioPrestamosController.java, JefeDepartamentoController.java, NoControlController.java, OfertaGestionController.java (y catálogo backend)
 */
/* SGCC V20.16 | REFERENCIAS ESPECÍFICAS DE constancias-historicas.js
 * Archivo: src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgcc/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgcc/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgcc/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgcc/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgcc/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgcc/modulos/reportes/ReporteDepartamentoController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGCC - constancias-historicas.js | Vista jefatura.
 * Depende de: DOM + fetch/API SGCC.
 * Backend: endpoints SGCC bajo /api; conexión exclusiva mediante sesión, nunca SQL directo.
 */
/* SGCC V13.1 — Revisión documental extraordinaria desde Jefatura.
   No acredita sin revisión manual ni cambia automáticamente los datos al consultar. */
'use strict';

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderHistoricasPendientes()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/constancias/constancias-historicas.js
 * MENÚ: jefatura -> «Regularización histórica» (clave historicas). pendientes de regularización; Controller ConstanciaHistoricaController.java.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > CONSTANCIAS > Regularización histórica [historicas] | renderHistoricasPendientes
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de historicas pendientes. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderHistoricasPendientes(){
 setHeading('Regularización histórica','Constancias','Autoriza el cotejo de identidad y evidencia de folios antiguos antes de que Secretaría los emita.');
 const rows=await api('/api/constancias-historicas/pendientes');
 el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/constancias/constancias-historicas#renderHistoricasPendientes-1", [`${rows.map(x=>SGCCVistaHTML.render("vistas/jefatura/constancias/constancias-historicas#fragmento-1", [`${escapeH(x.matricula)}`, `${escapeH(x.alumno)}`, `${escapeH(x.actividad)}`, `${escapeH(x.calificacion)}`, `${escapeH(x.folio)}`, `${Number(x.autorizada)===1?'<span class="tag">Autorizada, pendiente de emisión</span>':SGCCIconos.boton('validar','Revisar expediente',`data-autorizar-hist="${Number(x.id)}"`,'primario')}`])).join('')||'<tr><td colspan="6">No hay folios pendientes.</td></tr>'}`]);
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
