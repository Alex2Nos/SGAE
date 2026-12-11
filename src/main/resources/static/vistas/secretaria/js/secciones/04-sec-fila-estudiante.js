// [BÁSICO] Código de secretaria que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/secretaria/js/secciones/04-sec-fila-estudiante.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método secFilaEstudiante: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secFilaEstudiante(s){
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado …
    return SGAEVistaHTML.render("vistas/secretaria/secciones/04-sec-fila-estudiante#secFilaEstudiante-1", [`${secEscape(s.nc)}`, `${secEscape(s.name)}`, `${secEscape(s.career||'—')}`, `${secGenero(s.gender)}`, `${secTurno(s.turno)}`, `${secEscape(s.periodo||'—')}`, `${secStatus(s.estado)}`, `${SGAEIconos.boton('editar','Editar',`data-action="edit-student" data-id="${secEscape(s.idSql)}"`)}`]);
}

// [BÁSICO] Función/método secPintarLeyendaPadron: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secPintarLeyendaPadron(arr){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
    const box=document.getElementById('sec-student-results');if(!box)return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    box.querySelectorAll('.icon-leyenda').forEach(x=>x.remove());
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    box.insertAdjacentHTML('beforeend',secLeyendas({turnos:arr.map(s=>s.turno),generos:arr.map(s=>s.gender)}));
}

// [BÁSICO] Función/método secFilterStudents: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secFilterStudents(){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const q=document.getElementById('sec-student-search')?.value.toLocaleLowerCase('es').trim();
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const arr=secStudents.filter(s=>!q||[s.nc,s.name,s.career].some(v=>String(v??'').toLocaleLowerCase('es').includes(q)));
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const rows=arr.map(secFilaEstudiante).join('');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.getElementById('sec-student-results').innerHTML=secTable(['Matrícula','Estudiante','Carrera','Género','Turno','Periodo','Estatus','Acción'],rows);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secPintarLeyendaPadron(arr);
}

// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let secStudentDialogToken=0,secStudentSaving=false;
// [BÁSICO] Función/método secStudentDialog: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secStudentDialog(id=null){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 if(globalThis.SGAEPaginas?.abrir('secretaria','padron',id==null?'registrar':'editar',id==null?{}:{id:String(id)}))return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(secStudentSaving)return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const version=secVersion,token=++secStudentDialogToken;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const alumno=id==null?null:secStudents.find(s=>Number(s.idSql)===Number(id));
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(id!=null&&!alumno){secNotice('Estudiante no encontrado.',true);return;}
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let carreras,generos,opciones;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{[carreras,generos,opciones]=await Promise.all([
        secApi('/catalogos/carreras'),secApi('/catalogos/generos'),secApi('/secretaria/opciones-alumno')]);}catch(e){if(version!==secVersion||token!==secStudentDialogToken)return;throw e;}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    if(version!==secVersion||token!==secStudentDialogToken||secStudentSaving)return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const form=document.getElementById('student-form');form.reset();secEditingId=alumno?Number(id):null;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('student-dialog-title').textContent=alumno?'Modificar estudiante':'Registrar estudiante';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const      
// [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor llamado fill; se reutiliza en las instrucciones siguientes.
fill=(key,rows,defaultText,code,name)=>{const sel=document.getElementById(key);
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        sel.innerHTML=`<option value="">${secEscape(defaultText)}</option>`+rows.map(r=>`<option value="${secEscape(r[code])}">${secEscape(r[name])}</option>`).join('');};
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    fill('sec-carrera',carreras,'Seleccione una carrera','codigo','nombre');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    fill('sec-genero',generos,'Seleccione','codigo','nombre');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    fill('sec-turno',opciones.turnos,'Sin turno','id','nombre');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    fill('sec-periodo',opciones.periodos,'Sin periodo','id','nombre');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    if(alumno){const map={nc:alumno.nc,name:alumno.givenName||alumno.name,paterno:alumno.paterno,materno:alumno.materno,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        career:alumno.career,gender:alumno.gender,turnoId:alumno.turnoId,periodoId:alumno.periodoId};
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        for(const [field,value] of Object.entries(map)){const control=form.elements.namedItem(field);if(control)control.value=value??'';}}
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const dialogo=document.getElementById('student-dialog');if(!dialogo.open&&!globalThis.SGAEPaginas?.dialogo('secretaria',dialogo))dialogo.showModal();
}

// [BÁSICO] Función/método secSaveStudent: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secSaveStudent(e){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    e.preventDefault();const f=e.currentTarget;if(secStudentSaving||!f.reportValidity())return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    const version=secVersion,token=secStudentDialogToken,id=secEditingId;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const data={nc:f.elements.nc.value.trim(),name:f.elements.name.value.trim(),paterno:f.elements.paterno.value.trim(),
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        materno:f.elements.materno.value.trim(),career:f.elements.career.value,gender:f.elements.gender.value,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        turnoId:f.elements.turnoId.value?Number(f.elements.turnoId.value):null,
        // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
        periodoId:f.elements.periodoId.value?Number(f.elements.periodoId.value):null};
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!/^\d{8}$/.test(data.nc)){secNotice('El número de control debe tener ocho dígitos.',true);return;}
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const save=document.getElementById('student-save');save.disabled=true;secStudentSaving=true;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{await secApi(id==null?'/estudiantes':`/estudiantes/${id}`,
        {method:id==null?'POST':'PUT',body:JSON.stringify(data)});
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
        if(token===secStudentDialogToken&&version===secVersion){if(window.SGAEPaginas?.sub('secretaria')?.action==='estudiante'){alert('Datos guardados correctamente en SQL Server.');window.SGAEPaginas.volver('secretaria');return;}document.getElementById('student-dialog').close();secChange('padron');secNotice('Datos guardados correctamente en SQL Server.');}
    }catch(err){if(token===secStudentDialogToken&&version===secVersion){secNotice(err.message,true);alert(err.message);}}finally{save.disabled=false;secStudentSaving=false;}
}


// [BÁSICO] Función/método secRenderSinInscripcion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secRenderSinInscripcion(version){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const data=await secApi('/secretaria/sin-inscripcion');if(version!==secVersion)return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secBody(secPage('Sin inscripción',`${data.length} estudiantes sin una inscripción vigente en el periodo actual.`)+
        secTable(['Matrícula','Estudiante','Carrera','Estatus','Cuenta'],data.map(a=>`<tr><td>${secEscape(a.nc)}</td><td>${secEscape(a.nombre)}</td><td>${secEscape(a.carrera)}</td><td>${secStatus(a.estado)}</td><td>${secEscape(a.estadoCuenta)}</td></tr>`).join('')),version);
}


// [BÁSICO] Función/método secRenderActividades: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secRenderActividades(version){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const data=await secApi('/actividades');if(version!==secVersion)return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secBody(secPage('Actividades','Oferta académica disponible en SGAE.')+
        secTable(['Actividad','Grupo','Docente','Horario','Turno','Ocupación','Estatus'],data.map(a=>SGAEVistaHTML.render("vistas/secretaria/secciones/04-sec-fila-estudiante#fragmento-1", [`${secEscape(a.name)}`, `${secEscape(a.group)}`, `${secEscape(a.teacher)}`, `${secEscape(a.schedule)}`, `${secEscape(a.turno)}`, `${secEscape(a.taken??0)}`, `${secEscape(a.capacity??0)}`, `${secStatus(a.status)}`])).join('')),version);
}


// [BÁSICO] Función/método secRenderExportar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secRenderExportar(version){
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secBody(secPage('Exportar reportes','Descarga datos reales de la base SGCC_DB en CSV compatible con Excel.')+
        SGAEVistaHTML.render("vistas/secretaria/secciones/04-sec-fila-estudiante#secRenderExportar-1", []),version);
}

// [BÁSICO] Función/método secCSVCell: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor llamado secCSVCell; se reutiliza en las instrucciones siguientes.
function secCSVCell(value){let str=String(value??'').replace(/\r\n|\r/g,'\n');if(/^[\x00-\x20]*[=+@\-]/.test(str))str="'"+str;
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return '"'+str.replace(/"/g,'""')+'"';}

// [BÁSICO] Función/método secDownloadCsv: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secDownloadCsv(name,headers,rows){
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const content='\ufeff'+[headers,...rows].map(r=>r.map(secCSVCell).join(',')).join('\r\n');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const blob=new Blob([content],{type:'text/csv;charset=utf-8;'});
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
}

// [BÁSICO] Función/método secExportPaginas: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secExportPaginas(ruta,version){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let cursor=0;const filas=[];
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    for(;;){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const p=await secApi(`${ruta}?despues=${cursor}`);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(version!==secVersion)return null;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!Array.isArray(p.filas)||typeof p.hayMas!=='boolean')throw Error('Respuesta de exportación incompleta.');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        filas.push(...p.filas);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!p.hayMas)return filas;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(!Number.isSafeInteger(p.siguiente)||p.siguiente<=cursor)throw Error('Cursor de exportación inválido.');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        cursor=p.siguiente;
    }
}
// [BÁSICO] Función/método secExport: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secExport(kind){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const version=secVersion;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(kind==='list'){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            if(!secListaDisponible()) throw Error('Espera a que se cargue la lista del grupo.');
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            secDownloadCsv('lista_grupo_sgae.csv',['Matrícula','Estudiante','Carrera','Semestre','Turno','Estatus'],
                secGroupStudents.map(a=>[a.matricula,a.nombre,a.carrera,a.semestre,a.turno,a.estado]));
        }else if(kind==='history'){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const r=await secExportPaginas('/secretaria/historial-completo',version);if(r===null)return;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            secDownloadCsv('historial_sgae.csv',['Matrícula','Estudiante','Actividad','Categoría','Grupo','Periodo','Estatus','Calificación','Revisión de calificación','Validado','Folio'],
                r.map(x=>[x.matricula,x.alumno,x.actividad,x.categoria,x.grupo,x.periodo,x.estatus,x.calificacion,Number(x.revision_calificacion)===1?'Calificaciones duplicadas: conciliar':'',x.validado,x.folio]));
        }else if(kind==='certs'){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const r=await secExportPaginas('/secretaria/constancias',version);if(r===null)return;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            secDownloadCsv('constancias_sgae.csv',['Matrícula','Estudiante','Actividad','Periodo','Calificación documental','Calificación inscripción','Revisión','Folio','Fecha','Conciliada en libro (no sumar dos veces)'],
                r.filter(x=>String(x.folio??'').trim()&&x.estadoConstancia==='Generada').map(x=>[x.matricula,x.alumno,x.actividad,x.periodo,x.calificacion,x.calificacionVinculada,Number(x.requiereConciliacion)===1?'Requiere conciliación':'',x.folio,secDate(x.fechaGeneracion),Number(x.conciliadaEnLibro)===1?'Sí':'No']));
        }else if(kind==='creditos'){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const r=await secExportPaginas('/secretaria/constancias/libro-creditos',version);if(r===null)return;
            // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
            secDownloadCsv('libro_creditos_sgae.csv',['Matrícula','Estudiante','Número de crédito','Folio','ID constancia histórica conciliada','Fecha validación UTC','Evidencias','Periodo 1','Actividad 1','Nota 1','Periodo 2','Actividad 2','Nota 2','Revisión'],r.map(x=>[x.matricula,x.alumno,x.numero,x.folio,x.idHistorica,x.fecha,x.evidencias,x.periodo1,x.actividad1,x.nota1,x.periodo2,x.actividad2,x.nota2,Number(x.evidencias)!==2||x.nota1==null||x.nota2==null?'Requiere conciliación':'']));
        }else if(kind==='gender'){
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const r=await secApi('/secretaria/reportes/genero');if(version!==secVersion)return;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            secDownloadCsv('actividades_genero_sgae.csv',
                ['Actividad','Mujeres','Hombres','No binarios','Otros','Sin dato','Total'],
                r.map(x=>[x.actividad,x.mujeres,x.hombres,x.no_binarios,x.otros,x.sin_dato,x.total]));
        }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(version===secVersion)secNotice('Reporte preparado. Revisa la carpeta Descargas.');
    }catch(e){if(version===secVersion)secNotice(e.message,true);}
}