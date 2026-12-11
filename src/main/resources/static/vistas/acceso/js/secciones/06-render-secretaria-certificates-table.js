// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/secciones/06-render-secretaria-certificates-table.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';



// [BÁSICO] Función/método getMissingData: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function getMissingData(enr) {
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const missing = [];
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (!findStudent(enr.nc)) missing.push('alumno en padrón');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (enr.finalGrade === null) missing.push('calificación final');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if (getAttendancePct(enr) === null) missing.push('asistencia');
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return missing;
}





// [BÁSICO] Función/método renderSecretariaCertificatesTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderSecretariaCertificatesTable() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('sec-certificates-tbody');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!tbody) return;

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaCertificatesTable-1", []);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const kpi=document.getElementById('sec-kpi-certificates');if(kpi)kpi.innerText='—';

}

// [BÁSICO] Función/método renderSecretariaValidationTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderSecretariaValidationTable() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody=document.getElementById('sec-validation-tbody');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(tbody)tbody.innerHTML=SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaValidationTable-1", []);
}


// [BÁSICO] Función/método renderSecretariaStudentsTable: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderSecretariaStudentsTable() {
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const tbody = document.getElementById('sec-students-tbody');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!tbody) return;

    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-1", []);

    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const alumnos = await peticionSQL('/api/estudiantes');

        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        studentsState = alumnos;

        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        tbody.innerHTML = alumnos.length ? alumnos.map(st => {
                // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const count = enrollmentsState.filter(e => e.nc === st.nc).length;

                // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
                return SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-1", [`${st.nc}`, `${escapeHTML(st.name)}`, `${escapeHTML(st.career || '—')}`, `${GENDERS[st.gender] || st.gender || '—'}`, `${escapeHTML(st.turno || 'Sin turno')}`, `${escapeHTML(st.periodo || 'Sin periodo')}`, `${st.estado === 'Baja' ? '(Baja)' : ''}`, `${count}`, `${(currentRole === 'departamento' || currentRole === 'secretaria') && st.idSql ?
                    SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#fragmento-2", [`${st.idSql}`, `${st.idSql}`])
                    : ''}`]);
            }).join('')
            : SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-2", []);

    } catch (error) {
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        tbody.innerHTML = SGAEVistaHTML.render("vistas/acceso/secciones/06-render-secretaria-certificates-table#renderSecretariaStudentsTable-3", [`${escapeHTML(error.message)}`]);
    }
}






// [BÁSICO] Función/método viewCertificate: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function viewCertificate(enrollmentId) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.location.assign('/vistas/secretaria/index.html');
}


// [BÁSICO] Función/método handleCreateStudent: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function handleCreateStudent(event) {
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    event.preventDefault();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(!event.currentTarget.reportValidity()) return;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('datos.cargar')) return;

    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const alumno = {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        nc: document.getElementById('stu-nc').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        name: document.getElementById('stu-name').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        paterno: document.getElementById('stu-paterno').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        materno: document.getElementById('stu-materno').value.trim(),
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        career: document.getElementById('stu-career').value,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        gender: document.getElementById('stu-gender').value,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        turnoId: Number(document.getElementById('stu-turno').value) || null,
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        periodoId: Number(document.getElementById('stu-periodo').value) || null
    };

    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try {
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const id = editingStudentId;  
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const url = id ? `/api/estudiantes/${id}` : '/api/estudiantes';
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const method = id ? 'PUT' : 'POST';

        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await peticionSQL(url, {
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            method: method,
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            headers: {'Content-Type':'application/json'},
            // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
            body: JSON.stringify(alumno)
        });

        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        editingStudentId = null;  
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        closeModal('modal-student');  
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        event.target.reset();  

        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await renderSecretariaStudentsTable();

        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify(`✅ Estudiante ${method === 'PUT' ? 'actualizado' : 'registrado'} correctamente.`);
    } catch(e) {
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notify('❌ Error al guardar: ' + e.message);
    }
}


// [BÁSICO] Función/método exportHistoryExcel: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function exportHistoryExcel() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('historial.exportar')) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.location.assign('/vistas/secretaria/index.html');
}


// [BÁSICO] Función/método exportCertificatesExcel: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function exportCertificatesExcel() {
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if (!requirePermission('historial.exportar')) return;
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.location.assign('/vistas/secretaria/index.html');
}


// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let selectedStudentCertificateId = null;