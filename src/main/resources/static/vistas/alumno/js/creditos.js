/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Estudiante: creditos. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/alumno/js/creditos.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderCreditos.
 */

/* SGCC V20.30.6 | Hallazgos: E04 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* V20.29 | Mi trayectoria: editar títulos aquí. Los cálculos se reciben del servidor (CreditoService.java). */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Estudiantes > MI PORTAL > Mis créditos complementarios [creditos] | renderCreditos
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de creditos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderCreditos(){
 const d=expediente?.avanceCreditos,host=document.getElementById('page-body');
 if(!d){host.innerHTML=SGCCVistaHTML.render("vistas/alumno/creditos#renderCreditos-1", []);return;}
 if(d.revisionRequerida){host.innerHTML=SGCCVistaHTML.render("vistas/alumno/creditos#renderCreditos-2", []);return;}
 const validados=Number(d.creditosValidados),elegibles=Number(d.creditosElegibles),libres=d.aprobadasLibres||[],historicas=d.historicasPendientes||[];
 const evidencia=(d.evidencias||[]);
 const e=escHtml;
 host.innerHTML=SGCCVistaHTML.render("vistas/alumno/creditos#renderCreditos-3", [`${validados}`, `${e(d.aprobadasAcumuladas)}`, `${elegibles}`, `${e(d.continuidad)}`, `${(d.aprobadasEnRevision||[]).length?SGCCVistaHTML.render("vistas/alumno/creditos#renderCreditos-4", []):''}`, `${d.limite&&validados<2&&elegibles===0?SGCCVistaHTML.render("vistas/alumno/creditos#renderCreditos-5", []):''}`, `${historicas.length?SGCCVistaHTML.render("vistas/alumno/creditos#renderCreditos-6", []):''}`, `${[1,2].map(numero=>{const c=(d.creditos||[]).find(x=>Number(x.numero)===numero),ev=evidencia.filter(x=>Number(x.numero)===numero);return SGCCVistaHTML.render("vistas/alumno/creditos#fragmento-1", [`${numero}`, `${c?'Validado':numero<=validados+elegibles?'Pendiente de validación':d.limite?'Pendiente de revisión':numero===2?'Opcional · sin completar':'En progreso'}`, `${ev.map(x=>`<p>${e(x.actividad)} · ${e(x.periodo)} · ${e(x.calificacion)}</p>`).join('')}`, `${c?SGCCVistaHTML.render("vistas/alumno/creditos#fragmento-2", [`${e(c.folio)}`, `${numero}`]):''}`]);}).join('')}`, `${libres.map(x=>`<tr><td>${e(x.actividad)}</td><td>${e(x.periodo)}</td><td>${e(x.calificacion)}</td></tr>`).join('')||'<tr><td colspan="3">Sin aprobaciones disponibles.</td></tr>'}`, `${d.mismaDisciplina?'Regla vigente: ambas aprobaciones de cada nuevo crédito deben pertenecer a la misma disciplina.':'Regla vigente: se admiten disciplinas diferentes.'}`]);
 host.querySelectorAll('[data-credito]').forEach(b=>b.onclick=()=>{const c=(d.creditos||[]).find(x=>Number(x.numero)===Number(b.dataset.credito));if(!c)return;const area=document.getElementById('credito-comprobante');area.innerHTML=SGCCVistaHTML.render("vistas/alumno/creditos#fragmento-3", [`${e(c.numero)}`, `${e(expediente.perfil.nombre)}`, `${e(expediente.perfil.matricula)}`, `${e(c.folio)}`, `${e(c.fecha)}`, `${evidencia.filter(x=>Number(x.numero)===Number(c.numero)).map(x=>`<p>${e(x.actividad)} · ${e(x.periodo)} · ${e(x.calificacion)}</p>`).join('')}`]);area.querySelector('#credito-print').onclick=()=>window.print();area.scrollIntoView({block:'nearest'});});
}
