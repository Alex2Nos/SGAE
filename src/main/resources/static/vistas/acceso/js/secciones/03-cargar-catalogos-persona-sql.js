// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método fillCatalogoSelects: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function fillCatalogoSelects() {
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const id of ['stu-periodo','act-periodo']) {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const select=document.getElementById(id);if(!select)continue;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const old=select.value;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        select.innerHTML='<option value="">Seleccionar periodo</option>'+
            periodosSQL.map(x=>`<option value="${x.id}">${escapeHTML(x.nombre)}</option>`).join('');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        select.value=old;
    }
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for (const id of ['stu-turno','act-turno']) {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const select=document.getElementById(id);if(!select)continue;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const old=select.value;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        select.innerHTML='<option value="">Sin turno asignado</option>'+
            turnosSQL.map(x=>`<option value="${x.id}">${escapeHTML(x.nombre)}</option>`).join('');
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        select.value=old;
    }
}

// [BÁSICO] Función/método cargarCatalogosPersonaSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function cargarCatalogosPersonaSQL() {
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const [carreras,generos] = await Promise.all([
            peticionSQL('/api/jefe/carreras'), peticionSQL('/api/jefe/generos')
        ]);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const selectCarrera=document.getElementById('stu-career');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const selectGenero=document.getElementById('stu-gender');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!selectCarrera || !selectGenero) return false;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const c=carreras.filter(x=>x.activo===true||x.activo===1);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const g=generos.filter(x=>x.activo===true||x.activo===1);
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        selectCarrera.innerHTML='<option value="">— Seleccionar carrera —</option>'+
          c.map(x=>`<option value="${escapeHTML(x.codigo)}">${escapeHTML(x.nombre)}</option>`).join('');
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        selectGenero.innerHTML='<option value="">— Prefiero no responder —</option>'+
          g.map(x=>`<option value="${escapeHTML(x.codigo)}">${escapeHTML(x.nombre)}</option>`).join('');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(!c.length || !g.length) {
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            notify('Faltan carreras o géneros activos en SGCC_DB. Solicita cargar los catálogos.');
            // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            return false;
        }
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return true;
    }catch(e){notify('No se pudieron leer los catálogos oficiales: '+e.message);return false;}
}


// [BÁSICO] Función/método openRegistroAlumno: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function openRegistroAlumno() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!await cargarCatalogosPersonaSQL()) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    editingStudentId=null;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('form-student').reset();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('modal-student-title').textContent='Registrar estudiante en el padrón';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-student');
}

// [BÁSICO] Función/método editarAlumnoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function editarAlumnoSQL(id) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('datos.cargar')) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!await cargarCatalogosPersonaSQL()) return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const alumno = studentsState.find(a=>a.idSql===id);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!alumno) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    editingStudentId=id;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('stu-nc').value=alumno.nc;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('stu-name').value=alumno.givenName || alumno.name;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('stu-paterno').value=alumno.paterno || '';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('stu-materno').value=alumno.materno || '';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('stu-career').value=alumno.career || '';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('stu-gender').value=alumno.gender || '';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('stu-turno').value=alumno.turnoId || '';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('stu-periodo').value=alumno.periodoId || '';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('modal-student-title').textContent='Modificar estudiante';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    openModal('modal-student');
}

// [BÁSICO] Función/método bajaAlumnoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function bajaAlumnoSQL(id) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('datos.cargar') || !confirm('¿Dar de baja a este estudiante? Su historial permanecerá en SQL Server.')) return;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await peticionSQL('/api/estudiantes/'+id,{method:'DELETE'});
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        await cargarAlumnosSQL(); renderAll(); notify('✅ Baja registrada en SQL Server.');
    } catch(e) {notify('❌ '+e.message);}
}

// [BÁSICO] Función/método datosActividadForm: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function datosActividadForm() {
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        name:document.getElementById('act-name').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        category:document.getElementById('act-category').value,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        discipline:document.getElementById('act-discipline').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        teacher:document.getElementById('act-teacher').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        group:document.getElementById('act-group').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        schedule:document.getElementById('act-schedule').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        location:composeLocation(document.getElementById('act-location').value,document.getElementById('act-map-point')?.value||''),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        capacity:Number(document.getElementById('act-capacity').value),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        closeDate:document.getElementById('act-close-date').value,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        type:document.getElementById('act-type').value,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        periodoId:Number(document.getElementById('act-periodo').value)||null,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        turnoId:Number(document.getElementById('act-turno').value)||null
    };
}




// [BÁSICO] Función/método openRegistroActividad: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function openRegistroActividad() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!requirePermission('actividades.gestionar'))return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.location.assign('/jefe.html');
}


// [BÁSICO] Función/método editarActividadSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function editarActividadSQL(id) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!requirePermission('actividades.gestionar'))return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.location.assign('/jefe.html');
}


// [BÁSICO] Función/método renderCatalogosSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function renderCatalogosSQL() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const pt=document.getElementById('dept-periodos-tbody');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tt=document.getElementById('dept-turnos-tbody');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.…
    if(pt)pt.innerHTML=periodosSQL.map(p=>SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#fragmento-1", [`${escapeHTML(p.nombre)}`, `${String(p.inicio).slice(0,10)}`, `${String(p.fin).slice(0,10)}`, `${p.actual?'Sí':'No'}`, `${p.id}`, `${p.id}`])).join('') || SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#renderCatalogosSQL-1", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
    if(tt)tt.innerHTML=turnosSQL.map(t=>SGAEVistaHTML.render("vistas/acceso/secciones/03-cargar-catalogos-persona-sql#fragmento-2", [`${escapeHTML(t.nombre)}`, `${escapeHTML(t.inicio||'—')}`, `${escapeHTML(t.fin||'—')}`, `${t.id}`, `${t.id}`])).join('');
}

// [BÁSICO] Función/método guardarPeriodoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function guardarPeriodoSQL(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const id=document.getElementById('per-id').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const item={nombre:document.getElementById('per-name').value.trim(),
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
      inicio:document.getElementById('per-start').value,fin:document.getElementById('per-end').value,
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
      actual:document.getElementById('per-current').checked};
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (item.fin < item.inicio) {notify('La fecha de fin no puede ser anterior al inicio.');return;}
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await peticionSQL('/api/catalogos/periodos'+(id?'/'+id:''),{method:id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)});
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        event.target.reset();document.getElementById('per-id').value='';
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        await cargarCatalogosSQL();notify('✅ Periodo guardado en SQL Server.');
    }catch(e){notify('❌ '+e.message);}
}

// [BÁSICO] Función/método editarPeriodoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function editarPeriodoSQL(id) {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const p=periodosSQL.find(x=>x.id===id);if(!p)return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('per-id').value=id;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('per-name').value=p.nombre;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    document.getElementById('per-start').value=String(p.inicio).slice(0,10);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    document.getElementById('per-end').value=String(p.fin).slice(0,10);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('per-current').checked=Boolean(p.actual);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    navigate('page-dept-catalogos');
}

// [BÁSICO] Función/método eliminarPeriodoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function eliminarPeriodoSQL(id){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!confirm('¿Eliminar este periodo? Solo será posible si no está en uso.'))return;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{await peticionSQL('/api/catalogos/periodos/'+id,{method:'DELETE'});await cargarCatalogosSQL();notify('✅ Periodo eliminado.');}catch(e){notify('❌ '+e.message);}
}

// [BÁSICO] Función/método guardarTurnoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function guardarTurnoSQL(event){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    event.preventDefault();const id=document.getElementById('tur-id').value;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const item={nombre:document.getElementById('tur-name').value.trim(),inicio:document.getElementById('tur-start').value||null,fin:document.getElementById('tur-end').value||null};
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{await peticionSQL('/api/catalogos/turnos'+(id?'/'+id:''),{method:id?'PUT':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)});
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        event.target.reset();document.getElementById('tur-id').value='';await cargarCatalogosSQL();notify('✅ Turno guardado.');
    }catch(e){notify('❌ '+e.message);}
}

// [BÁSICO] Función/método editarTurnoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function editarTurnoSQL(id){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const t=turnosSQL.find(x=>x.id===id);if(!t)return;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('tur-id').value=id;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('tur-name').value=t.nombre;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('tur-start').value=t.inicio||'';
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
    document.getElementById('tur-end').value=t.fin||'';
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    navigate('page-dept-catalogos');
}

// [BÁSICO] Función/método eliminarTurnoSQL: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function eliminarTurnoSQL(id){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!confirm('¿Desactivar este turno? Los registros anteriores se conservarán.'))return;
    // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{await peticionSQL('/api/catalogos/turnos/'+id,{method:'DELETE'});await cargarCatalogosSQL();notify('✅ Turno desactivado.');}catch(e){notify('❌ '+e.message);}
}


// [BÁSICO] Función/método loginAsGuest: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function loginAsGuest() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(window.SGAEPaginas&&!window.SGAEPaginas.actual('acceso')){window.SGAEPaginas.ir('acceso','page-guest-events');return;}
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    activitiesState=[];
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    eventsState=[];
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    startSession(null);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const [oferta,eventos]=await Promise.allSettled([
        peticionSQL('/api/oferta-publica'),
        peticionSQL('/api/eventos-publicos')
    ]);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(oferta.status==='fulfilled')activitiesState=Array.isArray(oferta.value)?oferta.value:[];
    else notify('No se pudo cargar el catálogo: '+oferta.reason.message);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(eventos.status==='fulfilled'){
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        eventsState=(Array.isArray(eventos.value)?eventos.value:[]).map(e=>({
            ...e,id:'EVT-DB-'+e.id,photos:[],albumUrl:''
        }));
    }else notify('No se pudieron cargar los eventos: '+eventos.reason.message);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    delete eventsBoardSelection['public-events-board'];
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    renderAll();
}

// Actualiza el catálogo público de eventos mientras la vista Invitado esté abierta.
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
setInterval(async()=>{
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(currentRole!=='invitado'||document.hidden)return;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const nuevos=await peticionSQL('/api/eventos-publicos');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!Array.isArray(nuevos))return;
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        eventsState=nuevos.map(e=>({...e,id:'EVT-DB-'+e.id,photos:[],albumUrl:''}));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        renderEventsBoard('public-events-board','invitado');
    }catch(_err){ }
},60000);