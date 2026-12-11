// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/inicio-y-navegacion/02-render-home.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método renderHome: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderHome(){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Supervisión del departamento','Resumen general','Indicadores del departamento para el periodo actual.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 let d=await api('/api/jefe/resumen');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=metrics([['Estudiantes activos',d.alumnos??'No disponible'],['Grupos habilitados',d.grupos??'No disponible'],['Inscripciones del periodo',d.inscripciones??'No disponible'],['Pendientes de revisión',d.pendientes??'No disponible'],['Constancias históricas no canceladas',d.constancias??'No disponible'],['Eventos vigentes',d.eventos??'No disponible'],...(state.inventarioHabilitado?[['Artículos activos',d.articulos??'No disponible']]:[]),['Periodos activos',d.periodos??'No disponible'],['Padrón acumulado',d.padron??'No disponible'],['Padrón con activación',d.padronActivado??'No disponible'],['Primer crédito validado',d.primerCredito??'No disponible'],['Segundo crédito validado',d.segundoCredito??'No disponible']])+
  SGAEVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderHome-1", [`${(d.periodoActual||[]).length?d.periodoActual.map(x=>escapeH(x.nombre_periodo)).join(', '):'Sin periodo actual disponible.'}`])+
  ((d.errores||[]).length?SGAEVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderHome-2", [`${d.errores.map(x=>`<li><strong>${escapeH(x.modulo)}</strong>: ${escapeH(x.detalle)}</li>`).join('')}`]):'');
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(el('resumen-diagnostico'))el('resumen-diagnostico').onclick=()=>navigate('diagnostico');
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar indicadores','line',()=>navigate('inicio'));
}

// [BÁSICO] Función/método archiveReport: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function archiveReport(d,rows){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!confirm('¿Guardar un corte de este reporte?'))return;
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const now=new Date();const folio='SGAE-'+now.toISOString().replace(/[-:.TZ]/g,'').slice(0,14)+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
  // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
  await api('/api/jefe/datos/reportes',{method:'POST',body:JSON.stringify({folio,tipo_reporte:'Seguimiento del Departamento',contenido_json:JSON.stringify({fecha:now.toISOString(),indicadores:d,filas:rows}),estado_reporte:'Vigente'})});
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  notify('Reporte archivado con folio '+folio);
 }catch(e){notify(e.message,true);}
}

// [BÁSICO] Función/método renderView: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderView(key){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(key==='listas'||key==='porgrupo'){await renderListasView(key);return;}
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const v=VIEWS[key];setHeading(v.title,v.subtitle,v.description);
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=await api('/api/jefe/vistas/'+key);state.rows=rows;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cols=columns(rows,[],key);state.cols=cols;state.displayRows=rows;
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderView-1", [`${escapeH(v.title)}`, `${rows.length}`, `${tableHTML(rows,cols,key)}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('search-rows').addEventListener('input',e=>filter(e.target.value,cols,key));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Descargar Excel (.xlsx)','primary',()=>downloadXLSX(state.displayRows,cols,'sgae_'+key));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Descargar CSV','line',()=>downloadCSV(state.displayRows,cols,'sgae_'+key));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Imprimir','line',()=>window.print());
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>navigate(key));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(key==='revisiones')button('Registrar dictamen','primary',()=>navigate('validaciones'));
}

// [BÁSICO] Función/método abrirImpresionPorSecciones: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function abrirImpresionPorSecciones(rows){
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!window.SGAEImprimirListas){notify('No se cargó el módulo de impresión. Recarga la página con Ctrl + F5.',true);return;}
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const grupos=new Map();
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 rows.forEach(r=>{const id=String(r.grupo_id??(r.actividad+'|'+r.grupo+'|'+r.periodo));
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!grupos.has(id))grupos.set(id,{id,seccion:r.seccion||'Sin categoría',actividad:r.actividad,grupo:r.grupo,periodo:r.periodo,turno:r.turno,filas:[]});
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  grupos.get(id).filas.push({matricula:r.matricula,nombre:String(r.alumno||'').replace(/\s+/g,' ').trim(),estado:r.estado});});
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!grupos.size){notify('No hay inscripciones para imprimir.',true);return;}
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 window.SGAEImprimirListas.abrir({origen:'Jefatura',grupos:[...grupos.values()],  
// [BÁSICO] Prepara un valor llamado cargar; se reutiliza en las instrucciones siguientes.
cargar:async id=>grupos.get(String(id))?.filas||[]});
}


// [BÁSICO] Función/método renderListasView: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderListasView(activeTab='listas'){
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.page='listas';
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 setHeading('Listas de estudiantes','Por estudiante y por grupo','Inscripciones y cupos del periodo actual. Cambia de pestaña para ver ambas vistas.');
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const rows=await api('/api/jefe/vistas/'+activeTab);
 // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
 state.rows=rows;state.displayRows=rows;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const cols=columns(rows,[],activeTab);state.cols=cols;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const info=VIEWS[activeTab];
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const tabBar=SGAEVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderListasView-1", [`${activeTab==='listas'?'btn-primary':'btn-line'}`, `${activeTab==='porgrupo'?'btn-primary':'btn-line'}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
 el('page-body').innerHTML=SGAEVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#renderListasView-2", [`${escapeH(info.title)}`, `${tabBar}`, `${rows.length}`, `${tableHTML(rows,cols,activeTab)}`]);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 el('search-rows').addEventListener('input',e=>filter(e.target.value,cols,activeTab));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 el('page-body').querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>window.SGAEPaginas?.ir('jefatura',btn.dataset.tab)||renderListasView(btn.dataset.tab)));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Descargar Excel (.xlsx)','primary',()=>downloadXLSX(state.displayRows,cols,'sgae_'+activeTab));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Descargar CSV','line',()=>downloadCSV(state.displayRows,cols,'sgae_'+activeTab));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Imprimir','line',()=>window.print());
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(activeTab==='listas')button('Imprimir por secciones','primary',()=>abrirImpresionPorSecciones(rows));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
 button('Actualizar','line',()=>renderListasView(activeTab));
 // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(activeTab==='porgrupo')button('Ir a Grupos','line',()=>navigate('grupos'));
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const INV_SECCIONES_FIJAS=[['Vestuario de danza','Vestuario y conjuntos'],['Tablero de ajedrez','Tableros de ajedrez']];

// [BÁSICO] Función/método invSeccion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function invSeccion(r){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const t=String(r.tipo_articulo||'Otro');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(t!=='Otro')return t;
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return r.tipo_otro?('otro:'+r.tipo_otro):'Otro';
}

// [BÁSICO] Función/método invDetalle: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function invDetalle(r){
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const t=String(r.tipo_articulo||'Otro');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(t==='Vestuario de danza')return [r.tipo_baile,r.estilo_vestuario,r.tipo_conjunto==='Unisex'?'Genérico':r.tipo_conjunto,r.numero_piezas?r.numero_piezas+' pieza(s)':''].filter(Boolean).join(' · ');
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(t==='Tablero de ajedrez')return r.tipo_tablero||'';
 // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return r.detalle_variante||r.descripcion||'';
}
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
const  
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
invActivo=a=>a.articulo_activo===true||a.articulo_activo===1||a.articulo_activo==='true';

// [BÁSICO] Función/método invTablaHTML: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function invTablaHTML(rows,meta){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(!rows.length)return '<div class="empty">Sin artículos en esta sección.</div>';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const mayEdit=!!meta?.editable,mayDelete=!!meta?.deletable;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 return SGAEVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#invTablaHTML-1", [`${mayEdit||mayDelete?'<th><span class="sr-only">Acciones</span></th>':''}`])+
 rows.map(r=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const disp=Number(r.existencia)||0,min=Number(r.punto_reorden)||0,prest=Number(r.prestadas)||0,falt=Number(r.faltantes)||0;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const estado=!invActivo(r)?'<span class="chip chip-gris">Inactivo</span>':disp<=min&&min>0?'<span class="chip chip-aviso">Reponer</span>':'<span class="chip chip-ok">Activo</span>';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const det=invDetalle(r);
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado …
  return SGAEVistaHTML.render("vistas/jefatura/inicio-y-navegacion/02-render-home#fragmento-1", [`${escapeH(r.nombre_articulo)}`, `${det?`<div class="sub">${escapeH(det)}</div>`:''}`, `${disp}`, `${escapeH(r.unidad||'')}`, `${prest?`<span class="chip chip-info">${prest}</span>`:'0'}`, `${falt?`<span class="chip chip-alerta">${falt}</span>`:'0'}`, `${estado}`, `${mayEdit||mayDelete?`<td class="action-cell"><div class="icon-row">${mayEdit?SGAEIconos.boton('editar','Editar',`data-act="edit" data-id="${r.id}"`):''}${mayDelete&&invActivo(r)?SGAEIconos.boton('eliminar','Eliminar',`data-act="remove" data-id="${r.id}"`,'peligro'):''}</div></td>`:''}`]);
 }).join('')+'</tbody></table>';
}