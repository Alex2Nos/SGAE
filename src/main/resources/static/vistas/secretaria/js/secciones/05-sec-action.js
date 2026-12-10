/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/secretaria/js/secciones/05-sec-action.js
 * PARA QUÉ SIRVE: Acciones de secretaria: 05 sec action. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L33–66 | Función secAction | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: e | llamadas: e.target.closest, secCertPagina, secChange, secGenerate, secEmitHistorical, secCertSelection().filter(x=>!x.folio).map, secCertSelection().filter, secCertSelection, secCertificates.find, String, secDialog, secPrintableCerts | controles/rutas:
 * L71–81 | Función secOnChange | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: e | llamadas: secCertPagina, secLoadGroup, document.querySelectorAll('[data-cert-id]:not(:disabled)').forEach, document.querySelectorAll, secSelections.add, String, secSelections.delete, secFilterCerts, e.target.matches | controles/rutas: [data-cert-id]:not(:disabled)
 * L75 | Control [data-cert-id]:not(:disabled) | Localiza este elemento en el documento HTML.
 * L84 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/secretaria/js/secretaria.js:180 (Uso en JS); src/main/resources/static/vistas/secretaria/js/secretaria.js:180 (Control); src/main/resources/static/vistas/secretaria/js/secretaria.js:184 (Control)
 * L85 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/secretaria/js/secretaria.js:180 (Uso en JS); src/main/resources/static/vistas/secretaria/js/secretaria.js:180 (Control); src/main/resources/static/vistas/secretaria/js/secretaria.js:184 (Control)
 * L86 | Control page-body | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/secretaria/js/secretaria.js:180 (Uso en JS); src/main/resources/static/vistas/secretaria/js/secretaria.js:180 (Control); src/main/resources/static/vistas/secretaria/js/secretaria.js:184 (Control)
 * L87 | Control btn-exit | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/secretaria/actividades.html:151 (HTML); src/main/resources/static/vistas/secretaria/actividades.html:151 (Botón); src/main/resources/static/vistas/secretaria/constancias.html:151 (Botón)
 * L87 | Ruta /api/auth/logout | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AuthController.java:45 (Ruta Java Post)
 * L88 | Control sec-dialog | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/secretaria/actividades.html:172 (HTML); src/main/resources/static/vistas/secretaria/actividades.html:172 (Control); src/main/resources/static/vistas/secretaria/constancias.html:172 (Control)
 * L89 | Control sec-dialog-print | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/secretaria/actividades.html:179 (HTML); src/main/resources/static/vistas/secretaria/actividades.html:179 (Botón); src/main/resources/static/vistas/secretaria/constancias.html:179 (Botón)
 * L90 | Control student-dialog | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/secretaria/actividades.html:182 (Control); src/main/resources/static/vistas/secretaria/actividades.html:182 (HTML); src/main/resources/static/vistas/secretaria/constancias.html:182 (HTML)
 * L91 | Control student-form | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/secretaria/actividades.html:186 (Control); src/main/resources/static/vistas/secretaria/actividades.html:186 (HTML); src/main/resources/static/vistas/secretaria/constancias.html:186 (Control)
 */




'use strict';


// GUÍA: Auxiliar de Secretaría action: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Busca elementos: [data-action].
// Entradas: e.
async function secAction(e){
    const button=e.target.closest('[data-action]');if(!button)return;
    const action=button.dataset.action;const id=button.dataset.id;const version=secVersion;
    if(action==='cert-next'||action==='cert-prev'){await secCertPagina(action==='cert-next'?'next':'prev',id);return;}
    if(action==='go-validation')secChange('validaciones');
    else if(action==='generate-one')await secGenerate([id]);
    else if(action==='emit-historical')await secEmitHistorical(id);
    else if(action==='generate-selected')await secGenerate(secCertSelection().filter(x=>!x.folio).map(x=>x.id));
    else if(action==='preview-one'){
        const row=secCertificates.find(x=>String(x.id)===String(id));
        if(row)secDialog('Constancia individual — consulta',secPrintableCerts([row]));
    }else if(action==='preview-selected'){
        const sel=secCertSelection();if(!sel.length){secNotice('Selecciona al menos una fila.',true);return;}
        secDialog('Constancias seleccionadas',secPrintableCerts(sel));
    }else if(action==='preview-all')secDialog('Vista general de constancias',secPrintableCerts(secCertificates));
    else if(action==='print-selected') {
        const emitidas=secCertSelection().filter(c=>c.folio&&c.estadoConstancia==='Generada');
        if(!emitidas.length){secNotice('Selecciona una o más constancias emitidas para imprimir.',true);return;}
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

// GUÍA: Auxiliar de Secretaría on change: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: [data-cert-id]:not(:disabled), [data-cert-id].
// Entradas: e.
function secOnChange(e){
    if(e.target.id==='cert-act'||e.target.id==='cert-status')void secCertPagina('filter');
    if(e.target.id==='sec-group-select')secLoadGroup();
    if(e.target.id==='cert-all'){
        document.querySelectorAll('[data-cert-id]:not(:disabled)').forEach(b=>{b.checked=e.target.checked;
            if(b.checked)secSelections.add(String(b.dataset.certId));else secSelections.delete(String(b.dataset.certId));});secFilterCerts();
    }else if(e.target.matches('[data-cert-id]')){
        if(e.target.checked)secSelections.add(String(e.target.dataset.certId));else secSelections.delete(String(e.target.dataset.certId));
        secFilterCerts();
    }
}
SGAEVistaHTML.alListo(()=>{
    window.SGAESecretariaMenu.iniciar(secChange);
    document.getElementById('page-body').addEventListener('click',e=>{const version=secVersion;Promise.resolve(secAction(e)).catch(err=>{if(version===secVersion)secNotice(err.message,true);});});
    document.getElementById('page-body').addEventListener('change',secOnChange);
    document.getElementById('page-body').addEventListener('input',e=>{if(e.target.id==='sec-student-search')secFilterStudents();});
    document.getElementById('btn-exit').addEventListener('click',()=>fetch('/api/auth/logout',{method:'POST',credentials:'same-origin'}).finally(()=>window.location.replace('/')));
    for(const id of ['sec-dialog-close','sec-dialog-cancel'])document.getElementById(id).addEventListener('click',()=>document.getElementById('sec-dialog').close());
    document.getElementById('sec-dialog-print').addEventListener('click',()=>window.print());
    for(const id of ['student-dialog-close','student-dialog-cancel'])document.getElementById(id).addEventListener('click',()=>{document.getElementById('student-dialog').close();window.SGAEPaginas?.volver('secretaria');});
    document.getElementById('student-form').addEventListener('submit',secSaveStudent);
    secInit();
});
