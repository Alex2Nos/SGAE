/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de jefatura: 11 render export. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/jefatura/pestanas/plantillas/exportacion-y-cuenta/11-render-export.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   downloadXLSX, quotedCSV, downloadCSV, exportarEstudiantesCompletos, renderExport, doExport
 *   renderAccount, renderMaestros
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   .sgae-profile-summary, dd, [data-asignar-grupo]
 */




'use strict';


// GUÍA: Auxiliar de descargar xlsx: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: rows, cols, name.
function downloadXLSX(rows,cols,name){
 if(typeof createXLSX!=='function'){notify('El exportador no pudo cargarse.',true);return;}
 const grid=[cols.map(c=>c.label),...rows.map(r=>cols.map(c=>{
  const val=exportValue(r[c.name],c);return val===undefined||val===null?'':val;
 }))];
 const blob=createXLSX([{name:name.slice(0,30),rows:grid,styles:['header',...Array(rows.length).fill(null)],widths:cols.map(()=>23)}]);
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name+'_'+fechaLocalHoy()+'.xlsx';
 document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
}

// GUÍA: Auxiliar de quoted csv: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: x.
function quotedCSV(x){let s=String(x??'');if(/^[\t\r\n ]*[=+@-]/.test(s))s="'"+s;return /[\r\n",]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;}

// GUÍA: Auxiliar de descargar csv: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: rows, cols, name.
function downloadCSV(rows,cols,name){
 const s=[cols.map(c=>quotedCSV(c.label)).join(','),...rows.map(r=>cols.map(c=>quotedCSV(exportValue(r[c.name],c))).join(','))].join('\r\n');
 const blob=new Blob(['﻿'+s],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name+'_'+fechaLocalHoy()+'.csv';document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
}

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderExport()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js
 * MENÚ: jefatura -> «Exportar a Excel / CSV» (clave exportar). descargas con downloadCSV / downloadXLSX.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// V20.30: para estudiantes se usa la paginación oficial, no la consulta histórica TOP 500.
// GUÍA: Auxiliar de exportar estudiantes completos: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos/alumnos/pagina.
async function exportarEstudiantesCompletos(){
 const filas=[],ids=new Set();let total=null,paginas=null;
 for(let pagina=1;pagina<=100000;pagina++){
  const d=await api('/api/jefe/datos/alumnos/pagina?pagina='+pagina+'&limite=100');
  if(!Array.isArray(d.filas)||Number(d.pagina)!==pagina||!Number.isSafeInteger(Number(d.total))||!Number.isSafeInteger(Number(d.paginas)))throw Error('Respuesta de paginación inválida.');
  if(total===null){total=Number(d.total);paginas=Number(d.paginas);}
  if(total!==Number(d.total)||paginas!==Number(d.paginas))throw Error('El padrón cambió durante la exportación. Vuelve a intentar.');
  for(const f of d.filas){if(f.id==null||ids.has(String(f.id)))throw Error('El padrón cambió durante la exportación. Vuelve a intentar.');ids.add(String(f.id));filas.push(f);}
  if(pagina===paginas){if(filas.length!==total)throw Error('La descarga no contiene todos los estudiantes. Vuelve a intentar.');return filas;}
 }
 throw Error('El padrón excede el límite de paginación.');
}
// GUÍA: Prepara la presentación de exportar. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderExport(){
 setHeading('Exportar información','Exportación de datos','Descarga archivos Excel o CSV con los registros del sistema.');
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderExport-1", []);
 const select=el('export-resource');
 select.innerHTML=[...state.meta.map(x=>({key:x.key,title:x.title})),...Object.entries(VIEWS).map(([key,x])=>({key,title:x.title}))].map(x=>SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#html-local-1", [`${escapeH(x.key)}`, `${escapeH(x.title)}`])).join('');
 // GUÍA: Auxiliar de do exportar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos, /api/jefe/vistas.
 // Entradas: format.
 const   
doExport=async(format)=>{try{
  const key=select.value,m=findMeta(key),rows=key==='alumnos'?await exportarEstudiantesCompletos():await api(m?'/api/jefe/datos/'+key:'/api/jefe/vistas/'+key);
  const cols=columns(rows,m?.fields,key);await preloadReferences(cols);if(format==='xlsx')downloadXLSX(rows,cols,'sgae_'+key);
  else downloadCSV(rows,cols,'sgae_'+key);
  notify('Exportación '+format.toUpperCase()+' generada con '+rows.length+' registros.');
 }catch(e){notify(e.message,true);}};
 el('export-go').onclick=()=>doExport('xlsx');el('export-csv').onclick=()=>doExport('csv');
}

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderAccount()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js
 * MENÚ: jefatura -> «Mis datos y seguridad» (clave micuenta). funciones de seguridad compartidas en /compartido/js/mi-cuenta.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de cuenta. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderAccount(){
 setHeading('Mis datos y seguridad','Cuenta de Jefe de Departamento','Datos de tu propia cuenta y cambio de contraseña.');
 const me=await api('/api/jefe/yo');state.logged=me;
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderAccount-1", [`${escapeH(me.usuario)}`, `${escapeH(me.rol)}`, `${escapeH(window.SGAEFormularios.fecha(me.ultimoAcceso,true))}`, `${[['nombres','Nombre(s)'],['paterno','Primer apellido'],['materno','Segundo apellido'],['correo','Correo institucional'],['telefono','Teléfono']].map(([field,label])=>SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#html-local-2", [`${label}`, `${escapeH(me[field]||'Sin registrar')}`])).join('')}`, `${[['nombres','Nombre(s)'],['paterno','Primer apellido'],['materno','Segundo apellido'],['correo','Correo institucional'],['telefono','Teléfono']].map(([field,label])=>SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-1", [`${field}`, `${label}`, `${field}`, `${field}`, `${escapeH(me[field]||'')}`, `${field==='telefono'?'maxlength="10" pattern="[0-9]{10}" inputmode="numeric" data-solo-digitos="10" title="10 dígitos, solo números" placeholder="10 dígitos"':''}`])).join('')}`]);
 if(!me.requiereCambio)window.SGAECorreoSeguridad?.render(el('jefe-correo-seguridad'));
 window.SGAEFormularios.dialogo(el('profile-form'),'Editar mis datos');
 window.SGAEFormularios.verClave(el('own-password'));
 if(!me.requiereCambio)window.SGAEFormularios.dialogo(el('own-password'),'Cambiar contraseña');
 window.SGAEFormularios.dialogo(el('cancel-own-account'),'Cancelar cuenta…');
 el('profile-form').onsubmit=async e=>{e.preventDefault();try{const body=Object.fromEntries(new FormData(e.target));await api('/api/jefe/yo',{method:'PUT',body:JSON.stringify(body)});Object.assign(me,body);const summary=el('page-body').querySelector('.sgae-profile-summary');summary.querySelectorAll('dd').forEach((dd,i)=>dd.textContent=me[['nombres','paterno','materno','correo','telefono'][i]]||'Sin registrar');e.target.closest('dialog')?.close();notify('Datos de tu cuenta actualizados.');}catch(x){window.SGAEFormularios.aviso(e.target,x.message);}};
 el('own-password').onsubmit=async e=>{e.preventDefault();const {actual,nueva,confirmar}=Object.fromEntries(new FormData(e.target));if(nueva!==confirmar){window.SGAEFormularios.aviso(e.target,'Las contraseñas nuevas no coinciden.');return;}try{await api('/api/jefe/yo/clave',{method:'POST',body:JSON.stringify({actual,nueva})});if(me.requiereCambio){location.reload();return;}e.target.reset();e.target.closest('dialog')?.close();notify('Contraseña actualizada correctamente.');}catch(x){window.SGAEFormularios.aviso(e.target,x.message);}};
 el('cancel-own-account').onsubmit=async e=>{
  e.preventDefault();if(!confirm('¿Seguro que deseas desactivar tu propia cuenta y cerrar la sesión?'))return;
  try{await api('/api/jefe/yo/cancelar',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});location.replace('/');}
  catch(x){window.SGAEFormularios.aviso(e.target,x.message);}
 };
}
// ── Gestión de Docentes ──────────────────────────────────────────────────────

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderMaestros()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js
 * MENÚ: jefatura -> «Gestión de Docentes» (clave maestros). modales de docentes en 12-render-maestros-modales.js y 13-guardar-acceso-docente.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de maestros. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderMaestros(){
 setHeading('Gestión de Docentes','PERSONAL','Docentes con cuenta creada por Administración: asígnalos o cámbialos de grupo.');
 // Las cuentas las crea y valida Administración; aquí solo se asignan a grupos.
 button('Ir a Grupos y cupos','line',()=>navigate('grupos'));
 let maestros;
 try{ maestros=await api('/api/jefe/maestros'); }catch(e){ notify(e.message,true);el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-1", []);return; }
 if(!maestros.length){el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-2", []);renderMaestrosModales();return;}
 const rows=maestros.map(m=>SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-2", [`${escapeH((m.titulo||'')+' '+(m.nombres||'')+' '+(m.primerApellido||'')).trim()}`, `${escapeH(m.segundoApellido||'')}`, `${escapeH(m.usuario_login||'—')}`, `${escapeH(m.numero_empleado||'—')}`, `${m.grupos_activos?SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#html-local-3", [`${escapeH(m.grupos_activos)}`]):'<span style="color:#98a2b3">Sin grupo</span>'}`, `${m.estado==='Activo'?'background:#d1fae5;color:#065f46':'background:#fee2e2;color:#991b1b'}`, `${escapeH(m.estado||'—')}`, `${m.usuario_login&&m.estado==='Activo'
     ?SGAEIconos.boton('asignar','Asignar o cambiar grupo',`data-asignar-grupo="${Number(m.id_empleado)}"`,'primario')
     :SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-3", [])}`])).join('');
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-3", [`${maestros.length}`, `${rows}`]);
 // Nunca interpretar nombres de docentes como instrucciones JavaScript.
 el('page-body').querySelectorAll('[data-asignar-grupo]').forEach(b=>b.addEventListener('click',()=>{
   const m=maestros.find(x=>Number(x.id_empleado)===Number(b.dataset.asignarGrupo));
   if(m)abrirAsignarGrupo(Number(m.id_empleado), [m.nombres,m.primerApellido].filter(Boolean).join(' '));
 }));
 renderMaestrosModales();
}