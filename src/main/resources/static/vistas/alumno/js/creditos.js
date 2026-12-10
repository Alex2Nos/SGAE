/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de alumno: creditos. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/alumno/pestanas/plantillas/creditos.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderCreditos
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   page-body, #credito-print, [data-credito], credito-comprobante
 */

/* SGAE V20.30.6 | Hallazgos: E04 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* V20.29 | Mi trayectoria: editar títulos aquí. Los cálculos se reciben del servidor (CreditoService.java). */
// GUÍA: Prepara la presentación de creditos. Los cambios visuales deben respetar identificadores y datos recibidos.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function renderCreditos(){
 const d=expediente?.avanceCreditos,host=document.getElementById('page-body');
 if(!d){host.innerHTML=SGAEVistaHTML.render("vistas/alumno/creditos#renderCreditos-1", []);return;}
 if(d.revisionRequerida){host.innerHTML=SGAEVistaHTML.render("vistas/alumno/creditos#renderCreditos-2", []);return;}
 const validados=Number(d.creditosValidados),elegibles=Number(d.creditosElegibles),libres=d.aprobadasLibres||[],historicas=d.historicasPendientes||[];
 const evidencia=(d.evidencias||[]);
 const e=escHtml;
 host.innerHTML=SGAEVistaHTML.render("vistas/alumno/creditos#renderCreditos-3", [`${validados}`, `${e(d.aprobadasAcumuladas)}`, `${elegibles}`, `${e(d.continuidad)}`, `${(d.aprobadasEnRevision||[]).length?SGAEVistaHTML.render("vistas/alumno/creditos#renderCreditos-4", []):''}`, `${d.limite&&validados<2&&elegibles===0?SGAEVistaHTML.render("vistas/alumno/creditos#renderCreditos-5", []):''}`, `${historicas.length?SGAEVistaHTML.render("vistas/alumno/creditos#renderCreditos-6", []):''}`, `${[1,2].map(numero=>{const c=(d.creditos||[]).find(x=>Number(x.numero)===numero),ev=evidencia.filter(x=>Number(x.numero)===numero);return SGAEVistaHTML.render("vistas/alumno/creditos#fragmento-1", [`${numero}`, `${c?'Validado':numero<=validados+elegibles?'Pendiente de validación':d.limite?'Pendiente de revisión':numero===2?'Opcional · sin completar':'En progreso'}`, `${ev.map(x=>SGAEVistaHTML.render("vistas/alumno/creditos#html-local-1", [`${e(x.actividad)}`, `${e(x.periodo)}`, `${e(x.calificacion)}`])).join('')}`, `${c?SGAEVistaHTML.render("vistas/alumno/creditos#fragmento-2", [`${e(c.folio)}`, `${numero}`]):''}`]);}).join('')}`, `${libres.map(x=>SGAEVistaHTML.render("vistas/alumno/creditos#html-local-2", [`${e(x.actividad)}`, `${e(x.periodo)}`, `${e(x.calificacion)}`])).join('')||'<tr><td colspan="3">Sin aprobaciones disponibles.</td></tr>'}`, `${d.mismaDisciplina?'Regla vigente: ambas aprobaciones de cada nuevo crédito deben pertenecer a la misma disciplina.':'Regla vigente: se admiten disciplinas diferentes.'}`]);
 host.querySelectorAll('[data-credito]').forEach(b=>b.onclick=()=>{const c=(d.creditos||[]).find(x=>Number(x.numero)===Number(b.dataset.credito));if(!c)return;const area=document.getElementById('credito-comprobante');area.innerHTML=SGAEVistaHTML.render("vistas/alumno/creditos#fragmento-3", [`${e(c.numero)}`, `${e(expediente.perfil.nombre)}`, `${e(expediente.perfil.matricula)}`, `${e(c.folio)}`, `${e(c.fecha)}`, `${evidencia.filter(x=>Number(x.numero)===Number(c.numero)).map(x=>SGAEVistaHTML.render("vistas/alumno/creditos#html-local-3", [`${e(x.actividad)}`, `${e(x.periodo)}`, `${e(x.calificacion)}`])).join('')}`]);area.querySelector('#credito-print').onclick=()=>window.print();area.scrollIntoView({block:'nearest'});});
}
