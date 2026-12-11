// [BÁSICO] Código de secretaria que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/secretaria/js/secciones/02-sec-render-constancias.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';




// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secCertCursor=0,secCertAnteriores=[],secCertPeticion=0,secCertActividad="",secCertEstado="";
// [BÁSICO] Función/método secRenderConstancias: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secRenderConstancias(version, despues=0, actividad="", estado="", anteriores=[]) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const peticion=++secCertPeticion;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let pagina,catalogo;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    try{[pagina,catalogo]=await Promise.all([secApi(`/secretaria/constancias?despues=${despues}&actividad=${encodeURIComponent(actividad)}&estado=${encodeURIComponent(estado)}`),secApi('/secretaria/constancias/actividades')]);}catch(e){if(version!==secVersion||peticion!==secCertPeticion)return;throw e;}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(version!==secVersion||peticion!==secCertPeticion)return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(!Array.isArray(pagina.filas)||!Array.isArray(catalogo))throw Error('Respuesta de constancias incompleta.');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secCertCursor=despues;secCertAnteriores=anteriores;secCertActividad=actividad;secCertEstado=estado;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secSelections.clear();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    secCertificates=pagina.filas.map(c=>({...c,folio:String(c.folio??'').trim()?c.folio:null}));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const opts=catalogo.map(x=>String(x.actividad));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const gen=secCertificates.filter(x=>x.folio&&x.estadoConstancia==='Generada').length;  
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const html=secPage('Constancias','Consulta constancias históricas. Para nuevos créditos entra a Seguimiento de créditos.')+
      await SGAEPlantillas.renderPortal('secretaria','constancias/listado',{emitidas:gen, pendientes:secCertificates.length-gen, actividades:opts.map(x=>`<option value="${secEscape(x)}">${secEscape(x)}</option>`).join(''), anterior_disabled:anteriores.length?'':'disabled', pagina:anteriores.length+1, siguiente_id:pagina.siguiente, siguiente_disabled:pagina.hayMas?'':'disabled'});
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(version!==secVersion||peticion!==secCertPeticion)return;  
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    secBody(html,version); document.getElementById("cert-act").value=actividad;document.getElementById("cert-status").value=estado;secFilterCerts();
}
// [BÁSICO] Función/método secCertPagina: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secCertPagina(dir,id){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const version=secVersion,actividad=document.getElementById('cert-act')?.value??'',estado=document.getElementById('cert-status')?.value??'';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const anteriores=[...secCertAnteriores];let cursor=0;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(dir==='next'){anteriores.push(secCertCursor);cursor=Number(id);}
    else if(dir==='prev'){cursor=anteriores.pop()??0;}else anteriores.length=0;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{await secRenderConstancias(version,cursor,actividad,estado,anteriores);}catch(e){if(version===secVersion) {secNotice(e.message,true);   document.getElementById('cert-act').value=secCertActividad;document.getElementById('cert-status').value=secCertEstado;}}
}

// [BÁSICO] Función/método secPuedeGenerar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secPuedeGenerar(c){
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return false;  
}

// [BÁSICO] Función/método secNotaConstancia: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secNotaConstancia(c){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const archivada=c.calificacion??'—';
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(Number(c.revisionCalificacion)===1)return `${archivada} (documental); vínculo en revisión`;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(c.calificacionVinculada!=null)return `${archivada} (documental); ${c.calificacionVinculada} (inscripción)`;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return String(archivada);
}
// [BÁSICO] Función/método secEstadoSeguimiento: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secEstadoSeguimiento(c){
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return c.folio?(c.estadoConstancia||'Estado sin registrar'):'Sin folio — requiere conciliación';
}

// [BÁSICO] Función/método secFilterCerts: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secFilterCerts() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
    const target=document.getElementById('cert-results'); if(!target)return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const activity=secCertActividad;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const status=secCertEstado;
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows=secCertificates.filter(c=>(!activity||String(c.actividad)===activity)&&
        (!status||(status==='generated'?c.folio&&c.estadoConstancia==='Generada':status==='review'?(!c.folio||c.estadoConstancia!=='Generada'):!c.folio)));
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const disponibles=rows;  
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const header='<input id="cert-all" class="sec-checkbox" type="checkbox" aria-label="Seleccionar constancias de esta página" '+(disponibles.length?'':'disabled')+'>';
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
    const html=rows.map(c=>SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#fragmento-1", [`${secEscape(c.id)}`, `${secSelections.has(String(c.id))?'checked':''}`, `${secEscape(c.alumno)}`, `${secEscape(c.alumno)}`, `${secEscape(c.matricula)}`, `${secEscape(c.actividad)}`, `${secEscape(c.periodo)}`, `${Number(c.requiereConciliacion)===1?'<br><small>Requiere conciliación</small>':''}`, `${secEscape(secNotaConstancia(c))}`, `${c.folio?`<strong>${secEscape(c.folio)}</strong><br><small>${secStatus(c.estadoConstancia||'Pendiente')}</small>`:`<small>${secEscape(secEstadoSeguimiento(c))}</small>`}`, `${SGAEIconos.boton('ver','Ver constancia',`data-action="preview-one" data-id="${secEscape(c.id)}"`)}`, `${!c.folio?'<small>Sin folio: revisar expediente</small>':c.estadoConstancia==='En revisión'?(Number(c.autorizadaHistorica)===1?SGAEIconos.boton('constancia','Emitir constancia histórica',`data-action="emit-historical" data-id="${secEscape(c.idConstancia)}"`,'primario'):`<small title="Jefatura debe cotejar la evidencia">Pendiente de Jefatura</small>`):c.folio?'':secPuedeGenerar(c)?SGAEIconos.boton('constancia','Generar constancia',`data-action="generate-one" data-id="${secEscape(c.id)}"`,'primario'):String(c.estadoInscripcion)!=='Acreditado'?SGAEIconos.boton('ir','Ir a validaciones','data-action="go-validation"'):`<small>${secEscape(secEstadoSeguimiento(c))}</small>`}`])).join('');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    target.innerHTML=secTable([header,'Estudiante','Matrícula','Actividad','Periodo','Calificación','Folio','Acciones'],html)+
        SGAEIconos.leyenda([['ver','Ver constancia'],['constancia','Generar o emitir'],['ir','Ir a validaciones']]);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const generar=document.querySelector('[data-action="generate-selected"]');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(generar){generar.disabled=!secCertificates.some(c=>secSelections.has(String(c.id))&&secPuedeGenerar(c));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        generar.title=generar.disabled?'Selecciona una constancia sin folio para generarla':'Generar constancias pendientes';}
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const imprimir=document.querySelector('[data-action="print-selected"]');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(imprimir) imprimir.disabled=!secCertificates.some(c=>secSelections.has(String(c.id))&&c.folio&&c.estadoConstancia==='Generada');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const all=document.getElementById('cert-all');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(all){all.checked=disponibles.length>0&&disponibles.every(x=>secSelections.has(String(x.id)));all.indeterminate=disponibles.some(x=>secSelections.has(String(x.id)))&&!all.checked;}
}

// [BÁSICO] Función/método secCertSelection: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secCertSelection() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    return secCertificates.filter(c=>secSelections.has(String(c.id)));
}

// [BÁSICO] Función/método secPrintableCerts: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secPrintableCerts(rows) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (rows.length === 1) {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const c=rows[0];
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const demo=String(c.folio??'').startsWith('DEMO-');
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const emitida=c.estadoConstancia==='Generada' && !!c.folio;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const enRevision=Number(c.requiereConciliacion)===1;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const aviso=demo?'DEMOSTRACIÓN — SIN VALIDEZ OFICIAL':
            enRevision?'COPIA DE CONSULTA — EXPEDIENTE PENDIENTE DE CONCILIACIÓN':emitida?'COPIA DE CONSULTA — REQUIERE VALIDACIÓN INSTITUCIONAL':
            'NO EMITIDA — REVISIÓN O REQUISITOS PENDIENTES';
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#secPrintableCerts-1", [`${demo?' sec-certificate-demo':''}`, `${demo?'Constancia de demostración':'Vista previa de constancia'}`, `${secEscape(aviso)}`, `${demo?'ficticio para practicar la impresión':'académico para su revisión'}`, `${secEscape(c.alumno)}`, `${secEscape(c.matricula)}`, `${secEscape(c.actividad)}`, `${secEscape(c.periodo)}`, `${secEscape(secNotaConstancia(c))}`, `${secEscape(c.folio??'Pendiente de emisión')}`, `${secEscape(window.SGAEFormularios.fecha(c.fechaGeneracion))}`, `${demo?'No acredita estudios, asistencia ni créditos reales.':'La firma, sello y validación final corresponden al personal institucional autorizado.'}`]);
    }
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sig…
    return SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#secPrintableCerts-2", [`${secEscape(secToday())}`, `${rows.map(c=>SGAEVistaHTML.render("vistas/secretaria/secciones/02-sec-render-constancias#fragmento-2", [`${secEscape(c.matricula)}`, `${secEscape(c.alumno)}`, `${secEscape(c.actividad)}`, `${secEscape(c.periodo)}`, `${secEscape(secNotaConstancia(c))}`, `${secEscape(c.folio??'Pendiente')}`, `${secEscape(window.SGAEFormularios.fecha(c.fechaGeneracion))}`, `${secEscape(c.estadoConstancia||'Pendiente')}`])).join('')}`]);
}

// [BÁSICO] Función/método secPrintableBatch: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secPrintableBatch(rows) {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return rows.map(c=>secPrintableCerts([c])).join('<div class="sec-print-break"></div>');
}

// [BÁSICO] Función/método secDemoCertificate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secDemoCertificate() {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const demo={alumno:'Andrea Ejemplo Castillo',matricula:'26999991',
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        actividad:'Fútbol Soccer',periodo:'2026-2',calificacion:90,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        folio:'DEMO-SGAE-26999991',estadoConstancia:'Generada',fechaGeneracion:secToday()};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secDialog('Prueba de impresión — SIN VALIDEZ OFICIAL',secPrintableCerts([demo]));
}

// [BÁSICO] Función/método secDialog: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secDialog(title,html){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('sec-dialog-title').textContent=title;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('sec-dialog-body').innerHTML=html;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('sec-dialog').showModal();
}