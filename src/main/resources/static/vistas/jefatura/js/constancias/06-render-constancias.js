/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de jefatura: 06 render constancias. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/jefatura/pestanas/plantillas/constancias/06-render-constancias.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderConstancias, est, dibujar, abrirConstanciasGlobal
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   #result-table .gcard
 */

/* SGAE V20.30.6 | Hallazgos: H01, H02, H03 | Ver docs/42_CORRECCIONES_V20_30_6.md antes de editar. */



'use strict';


/* ── Constancias por grupo ─────────────────────────────────────────────────── */

/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: renderConstancias()
 * ARCHIVO REAL: src/main/resources/static/vistas/jefatura/js/constancias/06-render-constancias.js
 * MENÚ: jefatura -> «Constancias» (clave constancias). generación/cierre en 07-cerrar-constancias.js; históricos en constancias/.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

// GUÍA: Prepara la presentación de constancias. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function renderConstancias(){
 setHeading('Constancias','Por grupo','Revisa qué estudiantes tienen constancia generada en cada grupo.');
 const [grupos]=await Promise.all([
  api('/api/jefe/datos/grupos'),
  loadReference('actividades').catch(()=>[])
 ]);
 if(!grupos.length){
  el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#renderConstancias-1", []);
  button('Actualizar','line',()=>navigate('constancias'));
  button('Consultar todas las constancias','line',abrirConstanciasGlobal);return;
 }
 const grupoCards=grupos.map(g=>{
  const nombre=g.nombre_grupo||'(Sin nombre)';
  const actLabel=refLabel('actividades',g.id_actividad)||'—';
  const estado=g.estado_grupo||'';
  const estadoStyle={
   'Activo':'background:#e8f5e9;color:#2e7d32','Activa':'background:#e8f5e9;color:#2e7d32',
   'Concluido':'background:#f2f4f7;color:#667085','Cerrado':'background:#fde8e8;color:#a62f34',
  }[estado]||'background:#f2f4f7;color:#344054';
  const inscritos=Number(g.lugares_reservados||0);
  const searchText=(nombre+' '+actLabel+' '+estado).toLowerCase();
  return SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-1", [`${escapeH(searchText)}`, `${escapeH(nombre)}`, `${escapeH(actLabel)}`, `${estado?SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#html-local-1", [`${estadoStyle}`, `${escapeH(estado)}`]):''}`, `${inscritos}`, `${g.id}`, `${escapeH(nombre)}`, `${g.id_actividad||0}`]);
 }).join('');
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#renderConstancias-2", [`${grupos.length}`, `${grupoCards}`]);
 el('search-grp-const').addEventListener('input',e=>{
  const q=e.target.value.trim().toLowerCase();let n=0;
  document.querySelectorAll('#result-table .gcard').forEach(c=>{
   const show=!q||(c.dataset.search||'').includes(q);c.style.display=show?'':'none';if(show)n++;
  });
  const ctr=el('grp-const-counter');if(ctr)ctr.textContent=q?`${n} de ${grupos.length} grupo(s)`:grupos.length+' grupo(s)';
 });
 button('Actualizar','line',()=>navigate('constancias'));
 button('Consultar todas las constancias','line',abrirConstanciasGlobal);
}
/**
 * Ventana de constancias. No emite PDFs firmados: consulta expedientes reales.
 * Relación por estudiante + actividad, no por grupo (la tabla constancia no tiene id_grupo).
 */
window.verConstanciasDeGrupo=async function(grupoId,grupoNombre,actividadId){
 if(window.SGAEPaginas?.abrir('jefatura','constancias','por-grupo',{id:String(grupoId)}))return;
 const modal=el('constancias-overlay'),contenido=el('constancias-content');
 el('constancias-title').textContent='Constancias · '+grupoNombre;
 contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-2", []);
 modal.classList.remove('hidden');
 try{
  const [inscritos,registradas]=await Promise.all([
   api('/api/jefe/grupos/'+grupoId+'/inscritos'),api('/api/jefe/datos/constancias')
  ]);
  // Solo unir constancias que pertenezcan a la actividad; sin fallback a otra actividad.
  const porAlumno=new Map();
  registradas.filter(c=>actividadId && Number(c.id_actividad)===Number(actividadId))
    .sort((a,b)=>Number(a.id)-Number(b.id))
    .forEach(c=>{if(String(c.estado_constancia)!=='Cancelada'){const k=String(c.id_estudiante),prev=porAlumno.get(k)||[];prev.push(c);porAlumno.set(k,prev);}});
  const disponibles=inscritos.filter(s=>porAlumno.has(String(s.id_estudiante))).length;
  const opciones=inscritos.map(s=>SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#html-local-2", [`${Number(s.id_estudiante)}`, `${escapeH(s.alumno||'Estudiante')}`, `${escapeH(s.matricula||'')}`])).join('');
  contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-3", [`${disponibles}`, `${inscritos.length}`, `${opciones}`]);
  const alumnoSel=el('constancias-alumno'),modo=el('constancias-mode'),resultado=el('constancias-resultado');
  // GUÍA: Comprobación de est. Revisar qué condición permite o impide continuar antes de modificarla.
  // Entradas: s.
  const    
est= s=>{
   const coincidencias=porAlumno.get(String(s.id_estudiante))||[];
   const c=coincidencias.length===1?coincidencias[0]:null;
   const estado=coincidencias.length>1?'Múltiples folios: revisar historial':c?.estado_constancia||'Sin constancia';
   return {alumno:s.alumno||'',matricula:s.matricula||'',estado_inscripcion:s.estado||'',
    calificacion:s.revision_calificacion==='En revisión'?'En revisión':s.calificacion??'',constancia:estado,folio:c?.folio||'',
    fecha_generacion:c?.fecha_generacion?fechaSoloDia(c.fecha_generacion):'',
    id_constancia:c?.id||'',id_estudiante:s.id_estudiante};
  };
  const filas=inscritos.map(est);
  // GUÍA: Prepara la presentación de dibujar. Los cambios visuales deben respetar identificadores y datos recibidos.
  // Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
  const    
dibujar=()=>{
   const individual=modo.value==='individual';
   alumnoSel.classList.toggle('hidden',!individual);el('constancias-label-alumno').classList.toggle('hidden',!individual);
   if(!individual){
    resultado.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-1", [`${filas.map(f=>SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-4", [`${escapeH(f.alumno)}`, `${escapeH(f.matricula)}`, `${escapeH(f.calificacion||'—')}`, `${escapeH(f.constancia)}`, `${escapeH(f.folio||'—')}`, `${escapeH(f.fecha_generacion||'—')}`])).join('')}`]);
    if(!filas.length)resultado.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-2", []);
    return;
   }
   const f=filas.find(x=>String(x.id_estudiante)===alumnoSel.value);
   if(!f){resultado.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-3", []);return;}
   resultado.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-4", [`${escapeH(f.alumno)}`, `${escapeH(f.matricula||'—')}`, `${escapeH(refLabel('actividades',actividadId)||'—')}`, `${escapeH(f.estado_inscripcion||'—')}`, `${escapeH(f.calificacion||'—')}`, `${escapeH(f.constancia)}`, `${escapeH(f.folio||'—')}`, `${escapeH(f.fecha_generacion||'—')}`, `${!f.id_constancia?SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-5", []):''}`, `${f.id_constancia?SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-6", []):''}`]);
   const nuevo=el('constancia-generar');if(nuevo)nuevo.onclick=()=>{
    modal.classList.add('hidden');openForm('constancias',null,{id_estudiante:f.id_estudiante,id_actividad:actividadId});};
   const editar=el('constancia-editar');if(editar)editar.onclick=()=>{
    const constancia=registradas.find(c=>Number(c.id)===Number(f.id_constancia));
    if(constancia){state.rows=[constancia];modal.classList.add('hidden');openForm('constancias',Number(f.id_constancia));}
   };
  };
  modo.onchange=dibujar;alumnoSel.onchange=dibujar;dibujar();
  el('constancias-exportar').onclick=()=>{
    const exportar=modo.value==='individual'?filas.filter(x=>String(x.id_estudiante)===alumnoSel.value):filas;
    if(!exportar.length){notify('Selecciona un estudiante para exportar.',true);return;}
    downloadCSV(exportar,columns(exportar,[]),'constancias_grupo_'+grupoId);
  };
  el('constancias-imprimir').onclick=()=>window.print();
 }catch(error){contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-5", [`${escapeH(error.message)}`]);}
};

// GUÍA: Control de acceso a la interfaz o flujo: abrir constancias global. Conservar el contexto y los identificadores utilizados.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function abrirConstanciasGlobal(){
 if(window.SGAEPaginas?.abrir('jefatura','constancias','consulta-general'))return;
 const modal=el('constancias-overlay'),contenido=el('constancias-content');
 el('constancias-title').textContent='Constancias registradas · Consulta general';
 modal.classList.remove('hidden');contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#abrirConstanciasGlobal-1", []);
 try{
  const [registros,alumnos,actividades]=await Promise.all([
    api('/api/jefe/datos/constancias'),loadReference('alumnos'),loadReference('actividades')
  ]);
  const alumnosIds=new Map(alumnos.map(a=>[String(a.id),a]));
  const actividadIds=new Map(actividades.map(a=>[String(a.id),a]));
  const filas=registros.map(c=>{
   const a=alumnosIds.get(String(c.id_estudiante));const act=actividadIds.get(String(c.id_actividad));
   return {folio:c.folio||'',alumno:a?[a.nombreLegalEstudiante,a.primerApellidoLegalEstudiante,a.segundoApellidoLegalEstudiante].filter(Boolean).join(' '):'ID '+c.id_estudiante,
    matricula:a?.numero_control||'',actividad:act?.nombre_actividad||'ID '+c.id_actividad,
    estado:c.estado_constancia||'',fecha:fechaSoloDia(c.fecha_generacion),id:c.id};
  });
  contenido.innerHTML=SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#abrirConstanciasGlobal-2", [`${filas.map(f=>SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#html-local-3", [`${Number(f.id)}`, `${escapeH(f.folio)}`, `${escapeH(f.alumno)}`])).join('')}`]);
  const modo=el('constancias-global-modo'),sel=el('constancias-global-seleccion'),resultado=el('constancias-global-resultado');
  // GUÍA: Prepara la presentación de dibujar. Los cambios visuales deben respetar identificadores y datos recibidos.
  // Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
  const    
dibujar=()=>{
   const individual=modo.value==='individual';sel.classList.toggle('hidden',!individual);
   el('constancias-global-label').classList.toggle('hidden',!individual);
   const data=individual?filas.filter(f=>String(f.id)===sel.value):filas;
   resultado.innerHTML=data.length?SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-7", [`${data.map(f=>SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#fragmento-6", [`${escapeH(f.folio)}`, `${escapeH(f.alumno)}`, `${escapeH(f.matricula)}`, `${escapeH(f.actividad)}`, `${escapeH(f.estado)}`, `${escapeH(f.fecha)}`])).join('')}`]):SGAEVistaHTML.render("vistas/jefatura/constancias/06-render-constancias#dibujar-8", []);
  };
  modo.onchange=dibujar;sel.onchange=dibujar;dibujar();
  el('constancias-global-exportar').onclick=()=>{
   const data=modo.value==='individual'?filas.filter(f=>String(f.id)===sel.value):filas;
   if(data.length)downloadCSV(data,columns(data,[]),'constancias_general');
   else notify('Selecciona una constancia.',true);
  };
  el('constancias-global-imprimir').onclick=()=>window.print();
 }catch(error){contenido.innerHTML='<div class="empty">'+escapeH(error.message)+'</div>';}
}