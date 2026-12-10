/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de secretaria: 02 sec render constancias. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/secretaria/pestanas/plantillas/secciones/02-sec-render-constancias.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   secRenderConstancias, secCertPagina, secPuedeGenerar, secNotaConstancia, secEstadoSeguimiento, secFilterCerts
 *   secCertSelection, secPrintableCerts, secPrintableBatch, secDemoCertificate, secDialog
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   cert-act, cert-status, cert-results, [data-action=
 *   cert-all, sec-dialog-title, sec-dialog-body, sec-dialog
 */




'use strict';



/* SGAE V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: secRenderConstancias()
 * ARCHIVO REAL: src/main/resources/static/vistas/secretaria/js/secciones/02-sec-render-constancias.js
 * MENÚ: secretaria -> «Constancias» (clave constancias). tabla y filtros; generar y constancias históricas en 03-sec-generate.js.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

let secCertCursor=0,secCertAnteriores=[],secCertPeticion=0,secCertActividad="",secCertEstado="";
/* UI13.17 | Edita filtros, indicadores y paginación en pestanas/constancias/listado.html. La tabla dinámica está en secFilterCerts(). Emisión y elegibilidad se validan en servidor. */
// GUÍA: Prepara la presentación de constancias. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Llama a: renderPortal.
// Entradas: version, despues=0, actividad="", estado="", anteriores=[].
async function secRenderConstancias(version, despues=0, actividad="", estado="", anteriores=[]) {
    const peticion=++secCertPeticion;
    // K08: evitar consultas masivas secundarias que no intervienen en la emisión.
    let pagina,catalogo;
    try{[pagina,catalogo]=await Promise.all([secApi(`/secretaria/constancias?despues=${despues}&actividad=${encodeURIComponent(actividad)}&estado=${encodeURIComponent(estado)}`),secApi('/secretaria/constancias/actividades')]);}catch(e){if(version!==secVersion||peticion!==secCertPeticion)return;throw e;}
    if(version!==secVersion||peticion!==secCertPeticion)return;
    if(!Array.isArray(pagina.filas)||!Array.isArray(catalogo))throw Error('Respuesta de constancias incompleta.');
    secCertCursor=despues;secCertAnteriores=anteriores;secCertActividad=actividad;secCertEstado=estado;
    secSelections.clear();
    secCertificates=pagina.filas.map(c=>({...c,folio:String(c.folio??'').trim()?c.folio:null}));
    const opts=catalogo.map(x=>String(x.actividad));
    const gen=secCertificates.filter(x=>x.folio&&x.estadoConstancia==='Generada').length; // L06: sin folio no se cuenta como emitida.
    const html=secPage('Constancias','Consulta constancias históricas. Para nuevos créditos entra a Seguimiento de créditos.')+
      await SGAEPlantillas.renderPortal('secretaria','constancias/listado',{emitidas:gen, pendientes:secCertificates.length-gen, actividades:opts.map(x=>SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#html-local-1", [`${secEscape(x)}`, `${secEscape(x)}`])).join(''), anterior_disabled:anteriores.length?'':'disabled', pagina:anteriores.length+1, siguiente_id:pagina.siguiente, siguiente_disabled:pagina.hayMas?'':'disabled'});
    if(version!==secVersion||peticion!==secCertPeticion)return; // UI13.17: la plantilla también es asíncrona.
    secBody(html,version); document.getElementById("cert-act").value=actividad;document.getElementById("cert-status").value=estado;secFilterCerts();
}
// M11/M12: filtros en servidor; selección y conteos pertenecen únicamente a la página visible.
// GUÍA: Auxiliar de Secretaría cert pagina: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Busca elementos: cert-act, cert-status.
// Entradas: dir, id.
async function secCertPagina(dir,id){
    const version=secVersion,actividad=document.getElementById('cert-act')?.value??'',estado=document.getElementById('cert-status')?.value??'';
    const anteriores=[...secCertAnteriores];let cursor=0;
    if(dir==='next'){anteriores.push(secCertCursor);cursor=Number(id);}
    else if(dir==='prev'){cursor=anteriores.pop()??0;}else anteriores.length=0;
    try{await secRenderConstancias(version,cursor,actividad,estado,anteriores);}catch(e){if(version===secVersion) {secNotice(e.message,true); /* no presentar filtros nuevos como si se hubieran aplicado */ document.getElementById('cert-act').value=secCertActividad;document.getElementById('cert-status').value=secCertEstado;}}
}
// Seguimiento no equivale a constancia emitible: se requieren dos periodos acreditados.

// GUÍA: Auxiliar de Secretaría puede generar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: c.
function secPuedeGenerar(c){
    return false; // Nuevas acreditaciones: Seguimiento de créditos.
}

// L02/L06: las notas históricas y vinculadas se identifican por separado.
// GUÍA: Auxiliar de Secretaría nota constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: c.
function secNotaConstancia(c){
    const archivada=c.calificacion??'—';
    if(Number(c.revisionCalificacion)===1)return `${archivada} (documental); vínculo en revisión`;
    if(c.calificacionVinculada!=null)return `${archivada} (documental); ${c.calificacionVinculada} (inscripción)`;
    return String(archivada);
}
// GUÍA: Auxiliar de Secretaría estado seguimiento: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: c.
function secEstadoSeguimiento(c){
    return c.folio?(c.estadoConstancia||'Estado sin registrar'):'Sin folio — requiere conciliación';
}

// GUÍA: Auxiliar de Secretaría filtrar certs: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
function secFilterCerts() {
    const target=document.getElementById('cert-results'); if(!target)return;
    const activity=secCertActividad;
    const status=secCertEstado;
    const rows=secCertificates.filter(c=>(!activity||String(c.actividad)===activity)&&
        (!status||(status==='generated'?c.folio&&c.estadoConstancia==='Generada':status==='review'?(!c.folio||c.estadoConstancia!=='Generada'):!c.folio)));
    const disponibles=rows; // Permite seleccionar también las emitidas para imprimirlas.
    const header='<input id="cert-all" class="sec-checkbox" type="checkbox" aria-label="Seleccionar constancias de esta página" '+(disponibles.length?'':'disabled')+'>';
    const html=rows.map(c=>SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#fragmento-1", [`${secEscape(c.id)}`, `${secSelections.has(String(c.id))?'checked':''}`, `${secEscape(c.alumno)}`, `${secEscape(c.alumno)}`, `${secEscape(c.matricula)}`, `${secEscape(c.actividad)}`, `${secEscape(c.periodo)}`, `${Number(c.requiereConciliacion)===1?'<br><small>Requiere conciliación</small>':''}`, `${secEscape(secNotaConstancia(c))}`, `${c.folio?SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#html-local-2", [`${secEscape(c.folio)}`, `${secStatus(c.estadoConstancia||'Pendiente')}`]):SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#html-local-3", [`${secEscape(secEstadoSeguimiento(c))}`])}`, `${SGAEIconos.boton('ver','Ver constancia',`data-action="preview-one" data-id="${secEscape(c.id)}"`)}`, `${!c.folio?'<small>Sin folio: revisar expediente</small>':c.estadoConstancia==='En revisión'?(Number(c.autorizadaHistorica)===1?SGAEIconos.boton('constancia','Emitir constancia histórica',`data-action="emit-historical" data-id="${secEscape(c.idConstancia)}"`,'primario'):SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#html-local-4", [])):c.folio?'':secPuedeGenerar(c)?SGAEIconos.boton('constancia','Generar constancia',`data-action="generate-one" data-id="${secEscape(c.id)}"`,'primario'):String(c.estadoInscripcion)!=='Acreditado'?SGAEIconos.boton('ir','Ir a validaciones','data-action="go-validation"'):SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#html-local-5", [`${secEscape(secEstadoSeguimiento(c))}`])}`])).join('');
    target.innerHTML=secTable([header,'Estudiante','Matrícula','Actividad','Periodo','Calificación','Folio','Acciones'],html)+
        SGAEIconos.leyenda([['ver','Ver constancia'],['constancia','Generar o emitir'],['ir','Ir a validaciones']]);
    const generar=document.querySelector('[data-action="generate-selected"]');
    if(generar){generar.disabled=!secCertificates.some(c=>secSelections.has(String(c.id))&&secPuedeGenerar(c));
        generar.title=generar.disabled?'Selecciona una constancia sin folio para generarla':'Generar constancias pendientes';}
    const imprimir=document.querySelector('[data-action="print-selected"]');
    if(imprimir) imprimir.disabled=!secCertificates.some(c=>secSelections.has(String(c.id))&&c.folio&&c.estadoConstancia==='Generada');
    const all=document.getElementById('cert-all');
    if(all){all.checked=disponibles.length>0&&disponibles.every(x=>secSelections.has(String(x.id)));all.indeterminate=disponibles.some(x=>secSelections.has(String(x.id)))&&!all.checked;}
}

// GUÍA: Auxiliar de Secretaría cert selection: revisar la transformación de entradas y el resultado utilizado por el módulo.
function secCertSelection() {
    return secCertificates.filter(c=>secSelections.has(String(c.id)));
}
// Previsualización de una constancia individual, distinta de una relación tabular.

// GUÍA: Auxiliar de Secretaría printable certs: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGAEVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render, fecha.
// Entradas: rows.
function secPrintableCerts(rows) {
    if (rows.length === 1) {
        const c=rows[0];
        const demo=String(c.folio??'').startsWith('DEMO-');
        const emitida=c.estadoConstancia==='Generada' && !!c.folio;
        const enRevision=Number(c.requiereConciliacion)===1;
        const aviso=demo?'DEMOSTRACIÓN — SIN VALIDEZ OFICIAL':
            enRevision?'COPIA DE CONSULTA — EXPEDIENTE PENDIENTE DE CONCILIACIÓN':emitida?'COPIA DE CONSULTA — REQUIERE VALIDACIÓN INSTITUCIONAL':
            'NO EMITIDA — REVISIÓN O REQUISITOS PENDIENTES';
        return SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#secPrintableCerts-1", [`${demo?' sec-certificate-demo':''}`, `${demo?'Constancia de demostración':'Vista previa de constancia'}`, `${secEscape(aviso)}`, `${demo?'ficticio para practicar la impresión':'académico para su revisión'}`, `${secEscape(c.alumno)}`, `${secEscape(c.matricula)}`, `${secEscape(c.actividad)}`, `${secEscape(c.periodo)}`, `${secEscape(secNotaConstancia(c))}`, `${secEscape(c.folio??'Pendiente de emisión')}`, `${secEscape(window.SGAEFormularios.fecha(c.fechaGeneracion))}`, `${demo?'No acredita estudios, asistencia ni créditos reales.':'La firma, sello y validación final corresponden al personal institucional autorizado.'}`]);
    }
    return SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#secPrintableCerts-2", [`${secEscape(secToday())}`, `${rows.map(c=>SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#fragmento-2", [`${secEscape(c.matricula)}`, `${secEscape(c.alumno)}`, `${secEscape(c.actividad)}`, `${secEscape(c.periodo)}`, `${secEscape(secNotaConstancia(c))}`, `${secEscape(c.folio??'Pendiente')}`, `${secEscape(window.SGAEFormularios.fecha(c.fechaGeneracion))}`, `${secEscape(c.estadoConstancia||'Pendiente')}`])).join('')}`]);
}

// GUÍA: Auxiliar de Secretaría printable batch: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: rows.
function secPrintableBatch(rows) {
    // Una hoja por constancia emitida, sin mezclar registros aún en revisión.
    return rows.map(c=>secPrintableCerts([c])).join('<div class="sec-print-break"></div>');
}

// GUÍA: Auxiliar de Secretaría demo constancia: revisar la transformación de entradas y el resultado utilizado por el módulo.
function secDemoCertificate() {
    // Modelo estático: no inserta estudiante, folio ni acreditación en SGCC_DB.
    const demo={alumno:'Andrea Ejemplo Castillo',matricula:'26999991',
        actividad:'Fútbol Soccer',periodo:'2026-2',calificacion:90,
        folio:'DEMO-SGAE-26999991',estadoConstancia:'Generada',fechaGeneracion:secToday()};
    secDialog('Prueba de impresión — SIN VALIDEZ OFICIAL',secPrintableCerts([demo]));
}

// GUÍA: Auxiliar de Secretaría dialog: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: sec-dialog-title, sec-dialog-body, sec-dialog.
// Entradas: title, html.
function secDialog(title,html){
    document.getElementById('sec-dialog-title').textContent=title;
    document.getElementById('sec-dialog-body').innerHTML=html;
    document.getElementById('sec-dialog').showModal();
}