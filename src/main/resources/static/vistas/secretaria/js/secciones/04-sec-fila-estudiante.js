/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Secretaría: Secretaría fila estudiante. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/secretaria/js/secciones/04-sec-fila-estudiante.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: secFilaEstudiante, secPintarLeyendaPadron, secFilterStudents, secStudentDialog, fill, secSaveStudent, secRenderSinInscripcion, secRenderActividades, secRenderExportar.
 */




'use strict';


/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > ESTUDIANTES > Padrón completo [padron] | secFilaEstudiante
 * Secretaría > ESTUDIANTES > Sin inscripción [sin-inscripcion] | secFilaEstudiante
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría fila estudiante: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render, boton.
// Entradas: s.
function secFilaEstudiante(s){
    return SGCCVistaHTML.render("vistas/secretaria/secciones/04-sec-fila-estudiante#secFilaEstudiante-1", [`${secEscape(s.nc)}`, `${secEscape(s.name)}`, `${secEscape(s.career||'—')}`, `${secGenero(s.gender)}`, `${secTurno(s.turno)}`, `${secEscape(s.periodo||'—')}`, `${secStatus(s.estado)}`, `${SGCCIconos.boton('editar','Editar',`data-action="edit-student" data-id="${secEscape(s.idSql)}"`)}`]);
}

// GUÍA: Auxiliar de Secretaría pintar leyenda padron: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: sec-student-results, .icon-leyenda.
// Entradas: arr.
function secPintarLeyendaPadron(arr){
    const box=document.getElementById('sec-student-results');if(!box)return;
    box.querySelectorAll('.icon-leyenda').forEach(x=>x.remove());
    box.insertAdjacentHTML('beforeend',secLeyendas({turnos:arr.map(s=>s.turno),generos:arr.map(s=>s.gender)}));
}

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > ESTUDIANTES > Padrón completo [padron] | secFilterStudents
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría filtrar students: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Actualiza el marcado del navegador. Busca elementos: sec-student-search, sec-student-results.
function secFilterStudents(){
    const q=document.getElementById('sec-student-search')?.value.toLocaleLowerCase('es').trim();
    const arr=secStudents.filter(s=>!q||[s.nc,s.name,s.career].some(v=>String(v??'').toLocaleLowerCase('es').includes(q)));
    const rows=arr.map(secFilaEstudiante).join('');
    document.getElementById('sec-student-results').innerHTML=secTable(['Matrícula','Estudiante','Carrera','Género','Turno','Periodo','Estatus','Acción'],rows);
    secPintarLeyendaPadron(arr);
}

/* SGCC V20.24 | PUNTO EXACTO PARA EDITAR: MODAL DE ESTUDIANTE: aquí están etiquetas, inputs y botones del padrón; guardado en secSaveStudent. */
// M03: una sola consulta vigente del formulario y un solo guardado activo.
let secStudentDialogToken=0,secStudentSaving=false;
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > ESTUDIANTES > Padrón completo [padron] | secStudentDialog
 * Secretaría > ESTUDIANTES > Sin inscripción [sin-inscripcion] | secStudentDialog
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría estudiante dialog: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id=null.
async function secStudentDialog(id=null){
 if(globalThis.SGCCPaginas?.abrir('secretaria','padron',id==null?'registrar':'editar',id==null?{}:{id:String(id)}))return;
    if(secStudentSaving)return;
    const version=secVersion,token=++secStudentDialogToken;
    const alumno=id==null?null:secStudents.find(s=>Number(s.idSql)===Number(id));
    if(id!=null&&!alumno){secNotice('Estudiante no encontrado.',true);return;}
    let carreras,generos,opciones;
    try{[carreras,generos,opciones]=await Promise.all([
        secApi('/catalogos/carreras'),secApi('/catalogos/generos'),secApi('/secretaria/opciones-alumno')]);}catch(e){if(version!==secVersion||token!==secStudentDialogToken)return;throw e;}
    if(version!==secVersion||token!==secStudentDialogToken||secStudentSaving)return;
    const form=document.getElementById('student-form');form.reset();secEditingId=alumno?Number(id):null;
    document.getElementById('student-dialog-title').textContent=alumno?'Modificar estudiante':'Registrar estudiante';
    // GUÍA: Auxiliar de fill: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Actualiza el marcado del navegador.
    // Entradas: key, rows, defaultText, code, name.
    const      
fill=(key,rows,defaultText,code,name)=>{const sel=document.getElementById(key);
        sel.innerHTML=`<option value="">${secEscape(defaultText)}</option>`+rows.map(r=>`<option value="${secEscape(r[code])}">${secEscape(r[name])}</option>`).join('');};
    fill('sec-carrera',carreras,'Seleccione una carrera','codigo','nombre');
    fill('sec-genero',generos,'Seleccione','codigo','nombre');
    fill('sec-turno',opciones.turnos,'Sin turno','id','nombre');
    fill('sec-periodo',opciones.periodos,'Sin periodo','id','nombre');
    if(alumno){const map={nc:alumno.nc,name:alumno.givenName||alumno.name,paterno:alumno.paterno,materno:alumno.materno,
        career:alumno.career,gender:alumno.gender,turnoId:alumno.turnoId,periodoId:alumno.periodoId};
        for(const [field,value] of Object.entries(map)){const control=form.elements.namedItem(field);if(control)control.value=value??'';}}
    const dialogo=document.getElementById('student-dialog');if(!dialogo.open&&!globalThis.SGCCPaginas?.dialogo('secretaria',dialogo))dialogo.showModal();
}

// GUÍA: Auxiliar de Secretaría guardar estudiante: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Llama a: volver.
// Entradas: e.
async function secSaveStudent(e){
    e.preventDefault();const f=e.currentTarget;if(secStudentSaving||!f.reportValidity())return;
    const version=secVersion,token=secStudentDialogToken,id=secEditingId;
    const data={nc:f.elements.nc.value.trim(),name:f.elements.name.value.trim(),paterno:f.elements.paterno.value.trim(),
        materno:f.elements.materno.value.trim(),career:f.elements.career.value,gender:f.elements.gender.value,
        turnoId:f.elements.turnoId.value?Number(f.elements.turnoId.value):null,
        periodoId:f.elements.periodoId.value?Number(f.elements.periodoId.value):null};
    if(!/^\d{8}$/.test(data.nc)){secNotice('El número de control debe tener ocho dígitos.',true);return;}
    const save=document.getElementById('student-save');save.disabled=true;secStudentSaving=true;
    try{await secApi(id==null?'/estudiantes':`/estudiantes/${id}`,
        {method:id==null?'POST':'PUT',body:JSON.stringify(data)});
        if(token===secStudentDialogToken&&version===secVersion){if(window.SGCCPaginas?.sub('secretaria')?.action==='estudiante'){alert('Datos guardados correctamente en SQL Server.');window.SGCCPaginas.volver('secretaria');return;}document.getElementById('student-dialog').close();secChange('padron');secNotice('Datos guardados correctamente en SQL Server.');}
    }catch(err){if(token===secStudentDialogToken&&version===secVersion){secNotice(err.message,true);alert(err.message);}}finally{save.disabled=false;secStudentSaving=false;}
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: secRenderSinInscripcion()
 * ARCHIVO REAL: src/main/resources/static/vistas/secretaria/js/secciones/04-sec-fila-estudiante.js
 * MENÚ: secretaria -> «Sin inscripción» (clave sin-inscripcion). tablas y filtros de estudiantes sin grupo.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > ESTUDIANTES > Sin inscripción [sin-inscripcion] | secRenderSinInscripcion
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de sin inscripcion. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await.
// Entradas: version.
async function secRenderSinInscripcion(version){
    const data=await secApi('/secretaria/sin-inscripcion');if(version!==secVersion)return;
    secBody(secPage('Sin inscripción',`${data.length} estudiantes sin una inscripción vigente en el periodo actual.`)+
        secTable(['Matrícula','Estudiante','Carrera','Estatus','Cuenta'],data.map(a=>`<tr><td>${secEscape(a.nc)}</td><td>${secEscape(a.nombre)}</td><td>${secEscape(a.carrera)}</td><td>${secStatus(a.estado)}</td><td>${secEscape(a.estadoCuenta)}</td></tr>`).join('')),version);
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: secRenderActividades()
 * ARCHIVO REAL: src/main/resources/static/vistas/secretaria/js/secciones/04-sec-fila-estudiante.js
 * MENÚ: secretaria -> «Actividades» (clave actividades). listado de actividades.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > OFERTA Y REPORTES > Actividades [actividades] | secRenderActividades
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de actividades. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados.
// Entradas: version.
async function secRenderActividades(version){
    const data=await secApi('/actividades');if(version!==secVersion)return;
    secBody(secPage('Actividades','Oferta académica disponible en SGCC.')+
        secTable(['Actividad','Grupo','Docente','Horario','Turno','Ocupación','Estatus'],data.map(a=>SGCCVistaHTML.render("vistas/secretaria/secciones/04-sec-fila-estudiante#fragmento-1", [`${secEscape(a.name)}`, `${secEscape(a.group)}`, `${secEscape(a.teacher)}`, `${secEscape(a.schedule)}`, `${secEscape(a.turno)}`, `${secEscape(a.taken??0)}`, `${secEscape(a.capacity??0)}`, `${secStatus(a.status)}`])).join('')),version);
}

/* SGCC V20.24 | EDITAR PESTAÑA EN ESTE PUNTO: secRenderExportar()
 * ARCHIVO REAL: src/main/resources/static/vistas/secretaria/js/secciones/04-sec-fila-estudiante.js
 * MENÚ: secretaria -> «Exportar reportes» (clave exportar). exportación CSV en secDownloadCsv/secExport.
 * Textos/títulos: buscar setHeading, head, titulo, h1/h2 o literales de este renderizador.
 * Columnas: buscar <th>, .map, columnas/campos; si son genéricas, consultar el catálogo Java/función de tabla común.
 * Botones y ventanas: buscar addEventListener, onclick, button, modal, openForm y funciones invocadas aquí.
 * NO CAMBIAR para renombrar: IDs DOM, claves del menú, nombres JSON/SQL ni rutas /api/.
 */

/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > OFERTA Y REPORTES > Exportar reportes [exportar] | secRenderExportar
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de exportar. Los cambios visuales deben respetar identificadores y datos recibidos.
// Rellena bloques HTML de SGCCVistaHTML; no cambiar la cantidad ni el orden de los espacios numerados. Llama a: render.
// Entradas: version.
function secRenderExportar(version){
    secBody(secPage('Exportar reportes','Descarga datos reales de la base SGCC_DB en CSV compatible con Excel.')+
        SGCCVistaHTML.render("vistas/secretaria/secciones/04-sec-fila-estudiante#secRenderExportar-1", []),version);
}
// Formato CSV UTF-8 con BOM, delimitador coma y protección contra fórmulas de Excel.

// GUÍA: Auxiliar de Secretaría csv cell: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: value.
function secCSVCell(value){let str=String(value??'').replace(/\r\n|\r/g,'\n');if(/^[\x00-\x20]*[=+@\-]/.test(str))str="'"+str;
    return '"'+str.replace(/"/g,'""')+'"';}

// GUÍA: Auxiliar de Secretaría descargar csv: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: name, headers, rows.
function secDownloadCsv(name,headers,rows){
    const content='\ufeff'+[headers,...rows].map(r=>r.map(secCSVCell).join(',')).join('\r\n');
    const blob=new Blob([content],{type:'text/csv;charset=utf-8;'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
}

// M05/M11: recorrer todas las páginas sin truncar el CSV; no continuar al abandonar la vista.
// GUÍA: Auxiliar de Secretaría exportar paginas: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await.
// Entradas: ruta, version.
async function secExportPaginas(ruta,version){
    let cursor=0;const filas=[];
    for(;;){
        const p=await secApi(`${ruta}?despues=${cursor}`);
        if(version!==secVersion)return null;
        if(!Array.isArray(p.filas)||typeof p.hayMas!=='boolean')throw Error('Respuesta de exportación incompleta.');
        filas.push(...p.filas);
        if(!p.hayMas)return filas;
        if(!Number.isSafeInteger(p.siguiente)||p.siguiente<=cursor)throw Error('Cursor de exportación inválido.');
        cursor=p.siguiente;
    }
}
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Secretaría > OFERTA Y REPORTES > Exportar reportes [exportar] | secExport
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Auxiliar de Secretaría exportar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await.
// Entradas: kind.
async function secExport(kind){
    const version=secVersion;
    try{
        if(kind==='list'){
            if(!secListaDisponible()) throw Error('Espera a que se cargue la lista del grupo.');
            secDownloadCsv('lista_grupo_sgcc.csv',['Matrícula','Estudiante','Carrera','Semestre','Turno','Estatus'],
                secGroupStudents.map(a=>[a.matricula,a.nombre,a.carrera,a.semestre,a.turno,a.estado]));
        }else if(kind==='history'){
            const r=await secExportPaginas('/secretaria/historial-completo',version);if(r===null)return;
            secDownloadCsv('historial_sgcc.csv',['Matrícula','Estudiante','Actividad','Categoría','Grupo','Periodo','Estatus','Calificación','Revisión de calificación','Validado','Folio'],
                r.map(x=>[x.matricula,x.alumno,x.actividad,x.categoria,x.grupo,x.periodo,x.estatus,x.calificacion,Number(x.revision_calificacion)===1?'Calificaciones duplicadas: conciliar':'',x.validado,x.folio]));
        }else if(kind==='certs'){
            const r=await secExportPaginas('/secretaria/constancias',version);if(r===null)return;
            secDownloadCsv('constancias_sgcc.csv',['Matrícula','Estudiante','Actividad','Periodo','Calificación documental','Calificación inscripción','Revisión','Folio','Fecha','Conciliada en libro (no sumar dos veces)'],
                r.filter(x=>String(x.folio??'').trim()&&x.estadoConstancia==='Generada').map(x=>[x.matricula,x.alumno,x.actividad,x.periodo,x.calificacion,x.calificacionVinculada,Number(x.requiereConciliacion)===1?'Requiere conciliación':'',x.folio,secDate(x.fechaGeneracion),Number(x.conciliadaEnLibro)===1?'Sí':'No']));
        }else if(kind==='creditos'){
            const r=await secExportPaginas('/secretaria/constancias/libro-creditos',version);if(r===null)return;
            secDownloadCsv('libro_creditos_sgcc.csv',['Matrícula','Estudiante','Número de crédito','Folio','ID constancia histórica conciliada','Fecha validación UTC','Evidencias','Periodo 1','Actividad 1','Nota 1','Periodo 2','Actividad 2','Nota 2','Revisión'],r.map(x=>[x.matricula,x.alumno,x.numero,x.folio,x.idHistorica,x.fecha,x.evidencias,x.periodo1,x.actividad1,x.nota1,x.periodo2,x.actividad2,x.nota2,Number(x.evidencias)!==2||x.nota1==null||x.nota2==null?'Requiere conciliación':'']));
        }else if(kind==='gender'){
            const r=await secApi('/secretaria/reportes/genero');if(version!==secVersion)return;
            // V20.28: el reporte no debe invisibilizar opciones distintas de M/F.
            secDownloadCsv('actividades_genero_sgcc.csv',
                ['Actividad','Mujeres','Hombres','No binarios','Otros','Sin dato','Total'],
                r.map(x=>[x.actividad,x.mujeres,x.hombres,x.no_binarios,x.otros,x.sin_dato,x.total]));
        }
        if(version===secVersion)secNotice('Reporte preparado. Revisa la carpeta Descargas.');
    }catch(e){if(version===secVersion)secNotice(e.message,true);}
}