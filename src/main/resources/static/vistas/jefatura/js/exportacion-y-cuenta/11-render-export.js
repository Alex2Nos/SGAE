/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Jefatura: mostrar exportar. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: downloadXLSX, quotedCSV, downloadCSV, exportarEstudiantesCompletos, renderExport, doExport, renderAccount, renderMaestros.
 * Segmentos API: /api/jefe/datos/alumnos/pagina, /api/jefe/datos, /api/jefe/vistas, /api/jefe/yo, /api/jefe/yo/clave.
 */




'use strict';


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > CONSTANCIAS > Exportar a Excel / CSV [exportar] | downloadXLSX
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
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

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > CONSTANCIAS > Exportar a Excel / CSV [exportar] | downloadCSV
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de descargar csv: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: rows, cols, name.
function downloadCSV(rows,cols,name){
 const s=[cols.map(c=>quotedCSV(c.label)).join(','),...rows.map(r=>cols.map(c=>quotedCSV(exportValue(r[c.name],c))).join(','))].join('\r\n');
 const blob=new Blob(['﻿'+s],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name+'_'+fechaLocalHoy()+'.csv';document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderExport()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js
 * MENÚ: jefatura -> «Exportar a Excel / CSV» (clave exportar). descargas con downloadCSV / downloadXLSX.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// V20.30: para estudiantes se usa la paginación oficial, no la consulta histórica TOP 500.
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > CONSTANCIAS > Exportar a Excel / CSV [exportar] | exportarEstudiantesCompletos
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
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
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > CONSTANCIAS > Exportar a Excel / CSV [exportar] | renderExport
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de exportar. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderExport(){
 setHeading('Exportar información','Exportación de datos','Descarga archivos Excel o CSV con los registros del sistema.');
 el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderExport-1", []);
 const select=el('export-resource');
 select.innerHTML=[...state.meta.map(x=>({key:x.key,title:x.title})),...Object.entries(VIEWS).map(([key,x])=>({key,title:x.title}))].map(x=>`<option value="${escapeH(x.key)}">${escapeH(x.title)}</option>`).join('');
 // GUÍA: Auxiliar de do exportar: revisar la transformación de entradas y el resultado utilizado por el módulo.
 // Es async: puede esperar operaciones mediante await. Segmentos o rutas API: /api/jefe/datos, /api/jefe/vistas.
 // Entradas: format.
 const   
doExport=async(format)=>{try{
  const key=select.value,m=findMeta(key),rows=key==='alumnos'?await exportarEstudiantesCompletos():await api(m?'/api/jefe/datos/'+key:'/api/jefe/vistas/'+key);
  const cols=columns(rows,m?.fields,key);await preloadReferences(cols);if(format==='xlsx')downloadXLSX(rows,cols,'sgcc_'+key);
  else downloadCSV(rows,cols,'sgcc_'+key);
  notify('Exportación '+format.toUpperCase()+' generada con '+rows.length+' registros.');
 }catch(e){notify(e.message,true);}};
 el('export-go').onclick=()=>doExport('xlsx');el('export-csv').onclick=()=>doExport('csv');
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderAccount()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js
 * MENÚ: jefatura -> «Mis datos y seguridad» (clave micuenta). funciones de seguridad compartidas en /compartido/js/mi-cuenta.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > PERSONAL > Mis datos y seguridad [micuenta] | renderAccount
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de cuenta. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderAccount(){
 setHeading('Mis datos y seguridad','Cuenta de Jefe de Departamento','Datos de tu propia cuenta y cambio de contraseña.');
 const me=await api('/api/jefe/yo');state.logged=me;
 el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderAccount-1", [`${escapeH(me.usuario)}`, `${escapeH(me.rol)}`, `${escapeH(window.SGCCFormularios.fecha(me.ultimoAcceso,true))}`, `${[['nombres','Nombre(s)'],['paterno','Primer apellido'],['materno','Segundo apellido'],['correo','Correo institucional'],['telefono','Teléfono']].map(([field,label])=>`<dt>${label}</dt><dd>${escapeH(me[field]||'Sin registrar')}</dd>`).join('')}`, `${[['nombres','Nombre(s)'],['paterno','Primer apellido'],['materno','Segundo apellido'],['correo','Correo institucional'],['telefono','Teléfono']].map(([field,label])=>SGCCVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-1", [`${field}`, `${label}`, `${field}`, `${field}`, `${escapeH(me[field]||'')}`, `${field==='telefono'?'maxlength="10" pattern="[0-9]{10}" inputmode="numeric" data-solo-digitos="10" title="10 dígitos, solo números" placeholder="10 dígitos"':''}`])).join('')}`]);
 if(!me.requiereCambio)window.SGCCCorreoSeguridad?.render(el('jefe-correo-seguridad'));
 window.SGCCFormularios.dialogo(el('profile-form'),'Editar mis datos');
 window.SGCCFormularios.verClave(el('own-password'));
 if(!me.requiereCambio)window.SGCCFormularios.dialogo(el('own-password'),'Cambiar contraseña');
 window.SGCCFormularios.dialogo(el('cancel-own-account'),'Cancelar cuenta…');
 el('profile-form').onsubmit=async e=>{e.preventDefault();try{const body=Object.fromEntries(new FormData(e.target));await api('/api/jefe/yo',{method:'PUT',body:JSON.stringify(body)});Object.assign(me,body);const summary=el('page-body').querySelector('.sgcc-profile-summary');summary.querySelectorAll('dd').forEach((dd,i)=>dd.textContent=me[['nombres','paterno','materno','correo','telefono'][i]]||'Sin registrar');e.target.closest('dialog')?.close();notify('Datos de tu cuenta actualizados.');}catch(x){window.SGCCFormularios.aviso(e.target,x.message);}};
 el('own-password').onsubmit=async e=>{e.preventDefault();const {actual,nueva,confirmar}=Object.fromEntries(new FormData(e.target));if(nueva!==confirmar){window.SGCCFormularios.aviso(e.target,'Las contraseñas nuevas no coinciden.');return;}try{await api('/api/jefe/yo/clave',{method:'POST',body:JSON.stringify({actual,nueva})});if(me.requiereCambio){location.reload();return;}e.target.reset();e.target.closest('dialog')?.close();notify('Contraseña actualizada correctamente.');}catch(x){window.SGCCFormularios.aviso(e.target,x.message);}};
 el('cancel-own-account').onsubmit=async e=>{
  e.preventDefault();if(!confirm('¿Seguro que deseas desactivar tu propia cuenta y cerrar la sesión?'))return;
  try{await api('/api/jefe/yo/cancelar',{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});location.replace('/');}
  catch(x){window.SGCCFormularios.aviso(e.target,x.message);}
 };
}
// ── Gestión de Docentes ──────────────────────────────────────────────────────

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderMaestros()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/exportacion-y-cuenta/11-render-export.js
 * MENÚ: jefatura -> «Gestión de Docentes» (clave maestros). modales de docentes en 12-render-maestros-modales.js y 13-guardar-acceso-docente.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Jefe de Departamento > PERSONAL > Gestión de Docentes [maestros] | renderMaestros
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de maestros. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderMaestros(){
 setHeading('Gestión de Docentes','PERSONAL','Docentes con cuenta creada por Administración: asígnalos o cámbialos de grupo.');
 // Las cuentas las crea y valida Administración; aquí solo se asignan a grupos.
 button('Ir a Grupos y cupos','line',()=>navigate('grupos'));
 let maestros;
 try{ maestros=await api('/api/jefe/maestros'); }catch(e){ notify(e.message,true);el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-1", []);return; }
 if(!maestros.length){el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-2", []);renderMaestrosModales();return;}
 const rows=maestros.map(m=>SGCCVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-2", [`${escapeH((m.titulo||'')+' '+(m.nombres||'')+' '+(m.primerApellido||'')).trim()}`, `${escapeH(m.segundoApellido||'')}`, `${escapeH(m.usuario_login||'—')}`, `${escapeH(m.numero_empleado||'—')}`, `${m.grupos_activos?`<span class="tag">${escapeH(m.grupos_activos)}</span>`:'<span style="color:#98a2b3">Sin grupo</span>'}`, `${m.estado==='Activo'?'background:#d1fae5;color:#065f46':'background:#fee2e2;color:#991b1b'}`, `${escapeH(m.estado||'—')}`, `${m.usuario_login&&m.estado==='Activo'
     ?SGCCIconos.boton('asignar','Asignar o cambiar grupo',`data-asignar-grupo="${Number(m.id_empleado)}"`,'primario')
     :SGCCVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#fragmento-3", [])}`])).join('');
 el('page-body').innerHTML=SGCCVistaHTML.render("vistas/jefatura/exportacion-y-cuenta/11-render-export#renderMaestros-3", [`${maestros.length}`, `${rows}`]);
 // Nunca interpretar nombres de docentes como instrucciones JavaScript.
 el('page-body').querySelectorAll('[data-asignar-grupo]').forEach(b=>b.addEventListener('click',()=>{
   const m=maestros.find(x=>Number(x.id_empleado)===Number(b.dataset.asignarGrupo));
   if(m)abrirAsignarGrupo(Number(m.id_empleado), [m.nombres,m.primerApellido].filter(Boolean).join(' '));
 }));
 renderMaestrosModales();
}