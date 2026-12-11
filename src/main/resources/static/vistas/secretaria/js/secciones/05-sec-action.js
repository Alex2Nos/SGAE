// [BÁSICO] Código de secretaria que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/secretaria/js/secciones/05-sec-action.js.md




// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';


// [BÁSICO] Función/método secAction: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function secAction(e){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const button=e.target.closest('[data-action]');if(!button)return;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const action=button.dataset.action;const id=button.dataset.id;const version=secVersion;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    if(action==='cert-next'||action==='cert-prev'){await secCertPagina(action==='cert-next'?'next':'prev',id);return;}
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(action==='go-validation')secChange('validaciones');
    else if(action==='generate-one')await secGenerate([id]);
    else if(action==='emit-historical')await secEmitHistorical(id);
    else if(action==='generate-selected')await secGenerate(secCertSelection().filter(x=>!x.folio).map(x=>x.id));
    else if(action==='preview-one'){
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const row=secCertificates.find(x=>String(x.id)===String(id));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(row)secDialog('Constancia individual — consulta',secPrintableCerts([row]));
    }else if(action==='preview-selected'){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const sel=secCertSelection();if(!sel.length){secNotice('Selecciona al menos una fila.',true);return;}
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        secDialog('Constancias seleccionadas',secPrintableCerts(sel));
    }else if(action==='preview-all')secDialog('Vista general de constancias',secPrintableCerts(secCertificates));
    else if(action==='print-selected') {
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const emitidas=secCertSelection().filter(c=>c.folio&&c.estadoConstancia==='Generada');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(!emitidas.length){secNotice('Selecciona una o más constancias emitidas para imprimir.',true);return;}
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        secDialog('Imprimir constancias emitidas',secPrintableBatch(emitidas));
    }
    else if(action==='demo-certificate')secDemoCertificate();
    else if(action==='refresh-tab')secChange(secCurrent);
    else if(action==='print-list')secPrintList();
    else if(action==='validate')await secValidate(id);
    else if(action==='validate-data')await secValidateData(id);
    else if(action==='validation-info')secValidationInfo(id);
    else if(action==='new-student')try{await secStudentDialog();}catch(err){if(version===secVersion)secNotice(err.message,true);}
    else if(action==='edit-student')try{await secStudentDialog(id);}catch(err){if(version===secVersion)secNotice(err.message,true);}
    else if(action==='export-list')await secExport('list');
    else if(action==='export-history')await secExport('history');
    else if(action==='export-certs')await secExport('certs');
    else if(action==='export-gender')await secExport('gender');
    else if(action==='export-creditos')await secExport('creditos');
}

// [BÁSICO] Función/método secOnChange: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function secOnChange(e){
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(e.target.id==='cert-act'||e.target.id==='cert-status')void secCertPagina('filter');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(e.target.id==='sec-group-select')secLoadGroup();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    if(e.target.id==='cert-all'){
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        document.querySelectorAll('[data-cert-id]:not(:disabled)').forEach(b=>{b.checked=e.target.checked;
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            if(b.checked)secSelections.add(String(b.dataset.certId));else secSelections.delete(String(b.dataset.certId));});secFilterCerts();
    }else if(e.target.matches('[data-cert-id]')){
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(e.target.checked)secSelections.add(String(e.target.dataset.certId));else secSelections.delete(String(e.target.dataset.certId));
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        secFilterCerts();
    }
}
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
SGAEVistaHTML.alListo(()=>{
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    window.SGAESecretariaMenu.iniciar(secChange);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de un…
    document.getElementById('page-body').addEventListener('click',e=>{const version=secVersion;Promise.resolve(secAction(e)).catch(err=>{if(version===secVersion)secNotice(err.message,true);});});
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('page-body').addEventListener('change',secOnChange);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
    document.getElementById('page-body').addEventListener('input',e=>{if(e.target.id==='sec-student-search')secFilterStudents();});
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Maneja errores…
    document.getElementById('btn-exit').addEventListener('click',()=>fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'}).finally(()=>window.location.replace('/')));
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones si…
    for(const id of ['sec-dialog-close','sec-dialog-cancel'])document.getElementById(id).addEventListener('click',()=>document.getElementById('sec-dialog').close());
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sec-dialog-print').addEventListener('click',()=>window.print());
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones si…
    for(const id of ['student-dialog-close','student-dialog-cancel'])document.getElementById(id).addEventListener('click',()=>{document.getElementById('student-dialog').close();window.SGAEPaginas?.volver('secretaria');});
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('student-form').addEventListener('submit',secSaveStudent);
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    secInit();
});
