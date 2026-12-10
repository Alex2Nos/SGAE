/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: creditos gestion. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/compartido/pestanas/plantillas/creditos-gestion.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   render, e, g, msg, cargar, guardar
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   #, [data-acreditar], [data-conciliar], form
 */

/* SGAE V20.30.6 | Hallazgos: E04 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */
/* V20.29 | Jefatura y Secretaría: seguimiento, regla y validación. No editar rutas sin revisar CreditoController.java. */
'use strict';
window.SGAECreditosGestion=Object.freeze({async render(host,jefe,api,vigente=()=>true){
 const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // V20.30.2: bloquear acciones antiguas durante una consulta y acotar paginación.
 let pagina=1,q='',ocupado=false,consultando=false,serie=0;
 host.innerHTML=SGAEVistaHTML.render("compartido/creditos-gestion#render-1", [`${jefe?'Continuidad y créditos':'Validación de créditos complementarios'}`]);
 // GUÍA: Auxiliar de msg: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Entradas: m.
 const g=id=>host.querySelector('#'+id),msg=m=>{if(vigente()&&g('creditos-mensaje'))g('creditos-mensaje').textContent=m;};
 // GUÍA: Consulta o preparación de cargar. Revisar los criterios de selección y el resultado que usa la función llamadora.
 // Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
 async function cargar(){if(!vigente())return;const token=++serie;consultando=true;g('creditos-tabla').innerHTML='';g('creditos-regla').innerHTML='';msg('Consultando…');try{const d=await api('/secretaria/creditos?q='+encodeURIComponent(q)+'&pagina='+pagina);if(!vigente()||token!==serie)return;
 g('creditos-regla').innerHTML=SGAEVistaHTML.render("compartido/creditos-gestion#html-local-1", [`${d.mismaDisciplina?'misma disciplina':'disciplinas diferentes permitidas'}`, `${jefe?SGAEVistaHTML.render("compartido/creditos-gestion#cargar-1", []):''}`]);
 if(jefe)g('creditos-cambiar-regla').onclick=async()=>{if(ocupado||consultando||token!==serie||!vigente()||!confirm('Confirma que el departamento autorizó cambiar la regla. No se modifican créditos ya registrados.'))return;ocupado=true;try{const r=await api('/jefe/regla-creditos',{method:'PUT',body:JSON.stringify({mismaDisciplina:!d.mismaDisciplina})});await cargar();msg(r.mensaje);}catch(err){msg(err.message);}finally{ocupado=false;}};
 const maxPagina=Math.max(1,Math.ceil(Number(d.total||0)/25));if(pagina>maxPagina){pagina=maxPagina;return await cargar();}
 const rows=d.filas||[];
 g('creditos-tabla').innerHTML=SGAEVistaHTML.render("compartido/creditos-gestion#cargar-2", [`${rows.map(f=>{const a=f.avance||{};if(a.revisionRequerida)return SGAEVistaHTML.render("compartido/creditos-gestion#fragmento-1", [`${e(f.matricula)}`, `${e(f.nombre)}`]);const hs=a.historicasPendientes||[],libres=a.aprobadasLibres||[];return SGAEVistaHTML.render("compartido/creditos-gestion#fragmento-2", [`${e(f.matricula)}`, `${e(f.nombre)}`, `${e(a.creditosValidados)}`, `${e(a.aprobadasAcumuladas)}`, `${e(a.creditosElegibles)}`, `${(a.aprobadasEnRevision||[]).length?'Asistencias en revisión':hs.length?'Revisión histórica':Number(a.creditosValidados)>=2?'Dos créditos validados':a.creditosElegibles?'Pendiente de acreditar':a.limite?'Límite de inscripción alcanzado; créditos pendientes de conciliación':e(a.continuidad||'Sin avance pendiente')}`, `${(a.creditos||[]).map(c=>SGAEVistaHTML.render("compartido/creditos-gestion#html-local-2", [`${e(c.numero)}`, `${e(c.folio)}`])).join('')}`, `${(a.evidencias||[]).map(x=>SGAEVistaHTML.render("compartido/creditos-gestion#html-local-3", [`${e(x.numero)}`, `${e(x.actividad)}`, `${e(x.periodo)}`, `${e(x.calificacion)}`])).join('')}`, `${libres.map(x=>SGAEVistaHTML.render("compartido/creditos-gestion#html-local-4", [`${e(x.id)}`, `${e(x.actividad)}`, `${e(x.periodo)}`, `${e(x.calificacion)}`])).join('')}`, `${(a.aprobadasEnRevision||[]).map(x=>SGAEVistaHTML.render("compartido/creditos-gestion#html-local-5", [`${e(x.id)}`, `${e(x.actividad)}`, `${e(x.periodo)}`])).join('')}`, `${hs.map(x=>SGAEVistaHTML.render("compartido/creditos-gestion#html-local-6", [`${e(x.folio)}`, `${e(x.id)}`])).join('')}`, `${jefe?'Consulta':hs.length?SGAEVistaHTML.render("compartido/creditos-gestion#fragmento-3", [`${e(f.id)}`]):a.creditosElegibles>0?SGAEVistaHTML.render("compartido/creditos-gestion#fragmento-4", [`${e(f.id)}`]):'—'}`]);}).join('')||'<tr><td colspan="5">No hay coincidencias.</td></tr>'}`, `${pagina<=1?'disabled':''}`, `${pagina}`, `${e(d.total)}`, `${pagina*25>=d.total?'disabled':''}`]);
 g('creditos-prev').onclick=()=>{if(!ocupado&&!consultando&&token===serie&&pagina>1){pagina--;cargar();}};g('creditos-next').onclick=()=>{if(!ocupado&&!consultando&&token===serie&&pagina<maxPagina){pagina++;cargar();}};
 // GUÍA: Operación de guardar. Revisar sus entradas y las comprobaciones que preceden a la operación.
 // Es async: puede esperar operaciones mediante await.
 // Entradas: id, body.
 async function guardar(id,body){if(ocupado||consultando||token!==serie||!vigente())return;ocupado=true;try{const r=await api('/secretaria/creditos/'+id,{method:'POST',body:JSON.stringify(body)});await cargar();msg(r.mensaje+' Folio: '+r.folio);}catch(err){msg(err.message);}finally{ocupado=false;}}
 host.querySelectorAll('[data-acreditar]').forEach(b=>b.onclick=()=>{if(ocupado||consultando||token!==serie||!vigente())return;const f=rows.find(x=>String(x.id)===b.dataset.acreditar),ids=f.avance.parejaSugerida||[],detalle=f.avance.aprobadasLibres.filter(x=>ids.includes(x.id)).map(x=>x.actividad+' · '+x.periodo).join(' / ');if(confirm('¿Validar el crédito para '+f.nombre+' con estas evidencias? '+detalle))guardar(f.id,{inscripciones:ids});});
 host.querySelectorAll('[data-conciliar]').forEach(b=>b.onclick=()=>{if(ocupado||consultando||token!==serie||!vigente())return;const f=rows.find(x=>String(x.id)===b.dataset.conciliar),a=f.avance,area=g('creditos-conciliacion');area.innerHTML=SGAEVistaHTML.render("compartido/creditos-gestion#fragmento-5", [`${e(f.nombre)}`, `${a.historicasPendientes.map(x=>SGAEVistaHTML.render("compartido/creditos-gestion#html-local-7", [`${e(x.id)}`, `${e(x.folio)}`, `${e(x.estado)}`])).join('')}`, `${[1,2].map(i=>SGAEVistaHTML.render("compartido/creditos-gestion#fragmento-6", [`${i}`, `${i}`, `${a.aprobadasLibres.map(x=>SGAEVistaHTML.render("compartido/creditos-gestion#html-local-8", [`${e(x.id)}`, `${e(x.actividad)}`, `${e(x.periodo)}`, `${e(x.calificacion)}`])).join('')}`])).join('')}`]);area.querySelector('form').onsubmit=ev=>{ev.preventDefault();const fd=new FormData(ev.target),ids=[Number(fd.get('ev1')),Number(fd.get('ev2'))];if(ids[0]===ids[1])return msg('Selecciona dos evidencias diferentes.');if(confirm('¿Confirmas que ambas aprobaciones corresponden a ese folio histórico?'))guardar(f.id,{historica:Number(fd.get('historica')),inscripciones:ids});};});msg('');
 }catch(err){if(token===serie)msg(err.message);}finally{if(token===serie)consultando=false;}}
 g('creditos-buscar').onsubmit=ev=>{ev.preventDefault();if(ocupado)return;q=g('creditos-q').value.trim();pagina=1;cargar();};await cargar();
}});
