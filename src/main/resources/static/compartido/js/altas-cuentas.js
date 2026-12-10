/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: altas cuentas. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/compartido/pestanas/plantillas/altas-cuentas.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   E, key, csv, campo, registro, download
 *   q, plantilla, peticion, ventana, padron, vigente
 *   consultaPadron, celda, importar, noControl, el, estado
 * Algunos identificadores que vinculan las acciones con el HTML:
 *   sgae-credenciales-cierre, sgae-credenciales-salida, sgae-ventana-form, sgae-ven-fin
 *   sgae-ven-inicio, sgae-ven-habilitado, #sgae-padron-archivo, #sgae-padron-cuentas
 *   sgae-padron-consultar, sgae-padron-exportar, sgae-padron-plantilla, sgae-padron-archivo
 *   sgae-padron-confirmar, sgae-padron-resultado, sgae-padron-previa-btn, #sgae-padron-confirmar
 *   #sgae-padron-resultado, #sgae-padron-previa-btn, sgae-csv, sgae-plantilla
 *   sgae-aplicar, sgae-previa, sgae-previsualizar, sgae-nc-csv
 *   sgae-nc-cargar, sgae-nc-validar
 */


/* SGAE V20.24 | GUÍA DE EDICIÓN DE COMPONENTE COMPARTIDO
 * Archivo: /compartido/js/altas-cuentas.js
 * IMPORTACIÓN MASIVA Y PERIODO DE INSCRIPCIONES: lo usan Jefatura/Administración. Los formularios y sus textos se generan aquí con SGAEAltas.importar() / SGAEAltas.ventana(). Backend: AltaMasivaController/Service.
 * No renombres funciones, IDs de DOM ni rutas /api/ si sólo quieres cambiar un texto.
 */


/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE altas-cuentas.js
 * Archivo: src/main/resources/static/compartido/js/altas-cuentas.js
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * Controller: src/main/java/sgae/modulos/administracion/AdministracionController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/usuarios/UsuarioController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/administracion/css/estilos-locales.css
 * CSS: /vistas/jefatura/css/vistas.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/**
 * SGAE V20.12 | Gestión de altas masivas y ventana de activación.
 * Interfaces: jefe.html y admin.html; contrato: /api/altas/gestion/*.
 * CSV de Excel (UTF-8; delimitador coma o punto y coma; campos entre comillas).
 * Nunca almacena contraseñas ni códigos en localStorage.
 */
'use strict';
window.SGAEAltas=(()=>{
  // GUÍA: Auxiliar de e: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Entradas: s.
  const    
E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cabeceras=['NoControl','MatriculaAnterior','Nombres','ApellidoPaterno','ApellidoMaterno','Carrera','Genero','Turno','PeriodoIngreso','Semestre','Correo','Telefono','Situacion'];
  const campos=['noControl','matriculaAnterior','nombres','apellidoPaterno','apellidoMaterno','carrera','genero','turno','periodoIngreso','semestre','correo','telefono','situacion'];
  // GUÍA: Auxiliar de key: revisar la transformación de entradas y el resultado utilizado por el módulo.
  // Entradas: s.
  const    
key=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/gi,'').toLowerCase();
  const canon=new Map(cabeceras.map((x,i)=>[key(x),campos[i]]));
  const alias={correoautorizado:'correo',clavecarrera:'carrera',codigogenero:'genero',idturno:'turno',idperiodoingreso:'periodoIngreso',matricula:'matriculaAnterior',matriculaanterior:'matriculaAnterior',numerocontrol:'noControl',nc:'noControl',nombre:'nombres',paterno:'apellidoPaterno',materno:'apellidoMaterno',email:'correo',correoelectronico:'correo',genero:'genero',semestreactual:'semestre',periododeingreso:'periodoIngreso',periodoescolar:'periodoIngreso',telefonoestudiante:'telefono',situacionregistro:'situacion'};
    
// GUÍA: Auxiliar de csv: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: text, requeridos=['noControl','nombres'], limite=200.
function csv(text,requeridos=['noControl','nombres'],limite=200){
    // V20.30.2: detectar el separador de la primera línea no vacía, fuera de comillas.
    const encabezado=String(text).replace(/^\uFEFF/,'').split(/\r\n|\r|\n/).find(x=>x.trim())||'';
    let comillas=false, puntos=0, comas=0;
    for(const c of encabezado){if(c==='"')comillas=!comillas;else if(!comillas&&c===';')puntos++;else if(!comillas&&c===',')comas++;}
    const delimitador=puntos>comas?';':',';
    // V20.30.1: reject malformed quotes instead of silently changing names.
    const filas=[];let celda='',fila=[],quoted=false,cerrada=false;
    text=String(text).replace(/^\uFEFF/,'');
    // GUÍA: Auxiliar de campo: revisar la transformación de entradas y el resultado utilizado por el módulo.
    const campo=()=>{fila.push(celda);celda='';cerrada=false;};
    // GUÍA: Auxiliar de registro: revisar la transformación de entradas y el resultado utilizado por el módulo.
    const registro=()=>{campo();if(fila.some(x=>x.trim()))filas.push(fila);fila=[];};
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(quoted){if(c==='"'){if(text[i+1]==='"'){celda+='"';i++;}else{quoted=false;cerrada=true;}}else celda+=c;continue;}
      if(c===delimitador){campo();continue;}
      if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;registro();continue;}
      if(cerrada)throw new Error('CSV inválido: texto después de cerrar comillas.');
      if(c==='"'){if(celda.length)throw new Error('CSV inválido: comillas dentro de campo sin delimitar.');quoted=true;continue;}
      celda+=c;
    }
    if(quoted)throw new Error('CSV con comillas sin cerrar.');
    registro();
    if(filas.length<2)throw new Error('El CSV debe contener encabezados y al menos un estudiante.');
    if(filas.length>limite+1)throw new Error('Máximo '+limite+' estudiantes por lote.');
    const keys=filas[0].map(h=>canon.get(key(h))||alias[key(h)]||null);
    for(const nombre of requeridos)if(!keys.includes(nombre))throw new Error('Falta encabezado '+nombre);
    if(new Set(keys.filter(Boolean)).size!==keys.filter(Boolean).length)throw new Error('Encabezados duplicados.');
    return filas.slice(1).map((f,i)=>{
      if(f.length!==keys.length)throw new Error('La fila '+(i+2)+' tiene otra cantidad de columnas.');
      const o={};keys.forEach((k,n)=>{if(k)o[k]=f[n].trim();});return o;
    });
  }
    
// GUÍA: Auxiliar de descargar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: content, name.
function download(content,name){
    const blob=new Blob(['\ufeff'+content],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  const    
q=s=>{let v=String(s??'');if(/^[\s]*[=+@\-]/.test(v))v="'"+v;return /["\r\n,;]/.test(v)?'"'+v.replaceAll('"','""')+'"':v;};
    
// GUÍA: Auxiliar de plantilla: revisar la transformación de entradas y el resultado utilizado por el módulo.
function plantilla(){download(cabeceras.join(';')+'\r\n','SGAE_PLANTILLA_IMPORTACION.csv');}
  // GUÍA: Auxiliar de comunicación con el servidor; consultar el cuerpo para conocer la ruta, formato y tratamiento de errores.
  // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
  // Entradas: url, method, body.
  const    
peticion=async(url,method,body)=>{
    const r=await fetch(url,{method,credentials:'same-origin',headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
    const j=await r.json().catch(()=>({}));if(!r.ok){const error=new Error(j.mensaje||'Error HTTP '+r.status);error.errores=Array.isArray(j.errores)?j.errores:[];throw error;}return j;
  };
    
// GUÍA: Auxiliar de ventana: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id, notificar, encabezado.
async function ventana(id,notificar,encabezado){
    encabezado('Apertura controlada','Inscripciones y activación de cuentas','Solo Jefatura o Administrador pueden habilitar el periodo. Fuera de fechas se bloquean activaciones y autoinscripciones ordinarias.');
    const host=document.getElementById(id);host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#ventana-1", []);
    const v=await peticion('/api/altas/gestion/estado','GET');
    host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#ventana-2", [`${v.abierta?'Abierto para estudiantes':'Cerrado para estudiantes'}`, `${E(v.fecha_inicio||'')}`, `${E(v.fecha_fin||'')}`, `${v.habilitado?'checked':''}`, `${v.abierta?'disabled':''}`]);
    document.getElementById('sgae-credenciales-cierre').onclick=async ev=>{
      const b=ev.currentTarget;if(!confirm('¿Generar y mostrar las contraseñas temporales en este equipo autorizado?'))return;b.disabled=true;
      try{const r=await peticion('/api/altas/gestion/credenciales-cierre','POST',{});const salida=document.getElementById('sgae-credenciales-salida');salida.replaceChildren();
       const p=document.createElement('p');p.textContent=r.generadas+' credenciales generadas. Guarda y entrega individualmente; no se vuelven a mostrar.';salida.append(p);
       const pre=document.createElement('pre');pre.textContent=(r.filas||[]).map(x=>x.usuario+' : '+(x.contrasenaTemporal||x.estado)).join('\n');salida.append(pre);
       const limpiar=document.createElement('button');limpiar.className='btn btn-line';limpiar.textContent='Ocultar credenciales';limpiar.onclick=()=>salida.replaceChildren();salida.append(limpiar);
      }catch(e){notificar(e.message,true);}finally{b.disabled=false;}
    };
    document.getElementById('sgae-ventana-form').onsubmit=async ev=>{
      ev.preventDefault();const ini=document.getElementById('sgae-ven-inicio').value,fin=document.getElementById('sgae-ven-fin').value;
      if(!ini||!fin||fin<ini){notificar('Revisa las fechas de apertura y cierre.',true);return;}
      if(!confirm('¿Guardar el estado de activación institucional?'))return;
      try{const o=await peticion('/api/altas/gestion/ventana','PUT',{inicio:ini,fin:fin,habilitado:document.getElementById('sgae-ven-habilitado').checked});
          notificar(o.mensaje);await ventana(id,notificar,encabezado);}
      catch(e){notificar(e.message,true);}
    };
  }
  /** Padrón previo: autoriza matrícula+correo. La identidad proviene de fuente institucional, no de la página pública. */
    
// GUÍA: Auxiliar de padron: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id, notificar.
async function padron(id,notificar){
    const host=document.getElementById(id);if(!host)return;
    host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#padron-1", []);
    let filas=null, revisionPadron=0;
    const inputPadron=host.querySelector('#sgae-padron-archivo');
    // GUÍA: Auxiliar de vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: #sgae-padron-archivo.
    const vigente=()=>host.isConnected&&host.querySelector('#sgae-padron-archivo')===inputPadron;
    // GUÍA: Auxiliar de consulta padron: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Segmentos o rutas API: /api/autoregistro/gestion/padron.
    const consultaPadron=()=>peticion('/api/autoregistro/gestion/padron','GET');
    document.getElementById('sgae-padron-consultar').onclick=async()=>{try{const lista=await consultaPadron();if(!vigente())return;host.querySelector('#sgae-padron-cuentas').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-1", [`${lista.length}`, `${lista.filter(x=>x.estado_cuenta==='Activa').length}`, `${lista.map(x=>SGAEVistaHTML.render("compartido/altas-cuentas#html-local-1", [`${E(x.matricula)}`, `${E([x.nombres,x.apellido_paterno,x.apellido_materno].filter(Boolean).join(' '))}`, `${E(x.estado_cuenta)}`, `${E(x.situacion_registro||'Sin expediente activado')}`])).join('')}`]);}catch(e){notificar(e.message,true);}};
    document.getElementById('sgae-padron-exportar').onclick=async()=>{try{const lista=await consultaPadron();const campos=['matricula','nombres','apellido_paterno','apellido_materno','correo_autorizado','clave_carrera','codigo_genero','semestre_actual','id_turno','id_periodo_ingreso','estado_cuenta','situacion_registro'];const celda=v=>{let t=String(v??'');if(/^[\s]*[=+@-]/.test(t)||/^[\t\r\n]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"';};download([campos.join(';'),...lista.map(x=>campos.map(k=>celda(x[k])).join(';'))].join('\r\n'),'SGAE_PADRON_COMPLETO.csv');}catch(e){notificar(e.message,true);}};
    document.getElementById('sgae-padron-plantilla').onclick=()=>download('Matricula;Nombres;ApellidoPaterno;ApellidoMaterno;Correo;Carrera;Genero;Turno;Semestre;PeriodoIngreso;Situacion\r\n','SGAE_PADRON_INSTITUCIONAL.csv');
    document.getElementById('sgae-padron-archivo').onchange=()=>{revisionPadron++;filas=null;document.getElementById('sgae-padron-confirmar').disabled=true;document.getElementById('sgae-padron-resultado').textContent='Pendiente de previsualizar.';};
    document.getElementById('sgae-padron-previa-btn').onclick=async()=>{
      const revision=++revisionPadron;filas=null;host.querySelector('#sgae-padron-confirmar').disabled=true;
      const archivo=host.querySelector('#sgae-padron-archivo').files?.[0];
      if(!archivo){notificar('Selecciona un CSV institucional.',true);return;}
      if(archivo.size>800000){notificar('CSV demasiado grande. Máximo 800 KB.',true);return;}
      try{
        const leidas=csv(await archivo.text(),['nombres','correo'],1500);if(revision!==revisionPadron||!vigente())return;
        // V20.29: acepta la exportación con NoControl o la plantilla Matricula.
        const lote=leidas.map(f=>{if(f.noControl&&f.matriculaAnterior&&f.noControl!==f.matriculaAnterior)throw new Error('Matrícula y NoControl diferentes: revisión manual.');const matricula=f.noControl||f.matriculaAnterior;if(!/^[0-9]{8}$/.test(matricula||''))throw new Error('Se requiere matrícula de aspirante o NoControl de ocho dígitos en cada fila.');return {...f,matricula};});
        await peticion('/api/autoregistro/gestion/padron/previsualizar','POST',{filas:lote});
        if(revision!==revisionPadron||!vigente())return;
        filas=lote;
        document.getElementById('sgae-padron-resultado').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-2", [`${filas.length}`, `${filas.map(f=>SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-3", [`${E(f.matricula)}`, `${E([f.nombres,f.apellidoPaterno,f.apellidoMaterno].filter(Boolean).join(' '))}`, `${E(f.correo)}`, `${E(f.carrera)}`, `${E(f.turno)}`, `${E(f.semestre)}`])).join('')}`]);
        document.getElementById('sgae-padron-confirmar').disabled=false;
      }catch(err){if(revision===revisionPadron&&vigente()){filas=null;host.querySelector('#sgae-padron-resultado').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#html-local-2", [`${E(err.message)}`, `${(err.errores||[]).map(x=>SGAEVistaHTML.render("compartido/altas-cuentas#html-local-3", [`${E(x)}`])).join('')}`]);notificar(err.message,true);}}
    };
    document.getElementById('sgae-padron-confirmar').onclick=async()=>{
      if(!filas?.length)return;
      if(!confirm('¿Confirmas que estas '+filas.length+' identidades y sus correos provienen del padrón institucional autorizado?'))return;
      const b=host.querySelector('#sgae-padron-confirmar'),archivo=host.querySelector('#sgae-padron-archivo'),previa=host.querySelector('#sgae-padron-previa-btn');b.disabled=true;archivo.disabled=true;previa.disabled=true;
      try{const r=await peticion('/api/autoregistro/gestion/padron','POST',{filas});filas=null;
        if(vigente()){host.querySelector('#sgae-padron-resultado').textContent=r.mensaje+' Registros: '+r.cantidad;notificar('Padrón institucional procesado.');}
      }catch(err){if(vigente()){notificar(err.message,true);b.disabled=false;}}finally{archivo.disabled=false;previa.disabled=false;}
    };
  }

    
// GUÍA: Auxiliar de importar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id, notificar, encabezado.
async function importar(id,notificar,encabezado){
    encabezado('Padrón institucional','Importación masiva y cuentas','Carga un CSV del padrón. Verifica antes de aplicar. Las contraseñas anteriores no se modifican.');
    const host=document.getElementById(id);
    host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#importar-1", []);
    host.insertAdjacentHTML('afterbegin',SGAEVistaHTML.render("compartido/altas-cuentas#importar-2", []));
    await padron('sgae-padron-importador',notificar);
    host.insertAdjacentHTML('beforeend',SGAEVistaHTML.render("compartido/altas-cuentas#importar-3", []));
    await noControl('sgae-oficial-importador',notificar);
    let filas=null,revision=0,guardando=false;
    const archivoActual=document.getElementById('sgae-csv');
    // GUÍA: Auxiliar de vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: sgae-csv.
    const vigente=()=>host.isConnected&&document.getElementById('sgae-csv')===archivoActual;
    document.getElementById('sgae-plantilla').onclick=plantilla;
    document.getElementById('sgae-csv').onchange=()=>{revision++;filas=null;document.getElementById('sgae-aplicar').disabled=true;document.getElementById('sgae-previa').textContent='Archivo seleccionado: falta validar.';};
    document.getElementById('sgae-previsualizar').onclick=async()=>{
      if(guardando)return;const turno=++revision;filas=null;document.getElementById('sgae-aplicar').disabled=true;
      const input=document.getElementById('sgae-csv'),file=input.files?.[0];
      if(!file){notificar('Selecciona un CSV.',true);return;}
      if(file.size>800000){notificar('Archivo muy grande; máximo 800 KB.',true);return;}
      try{
        const lote=csv(await file.text());
        if(turno!==revision||!vigente())return;
        const r=await peticion('/api/altas/gestion/previsualizar','POST',{filas:lote});
        if(turno!==revision||!vigente())return;filas=lote;
        document.getElementById('sgae-previa').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-4", [`${r.cantidad}`, `${r.filas.map(f=>SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-5", [`${f.fila}`, `${E(f.noControl)}`, `${E(filas[f.fila-1]?.matriculaAnterior||'—')}`, `${E([filas[f.fila-1]?.nombres,filas[f.fila-1]?.apellidoPaterno,filas[f.fila-1]?.apellidoMaterno].filter(Boolean).join(' '))}`, `${E(filas[f.fila-1]?.carrera||'—')}`, `${E(filas[f.fila-1]?.genero||'—')}`, `${E(filas[f.fila-1]?.turno||'—')}`, `${E(filas[f.fila-1]?.periodoIngreso||'actual')}`, `${E(filas[f.fila-1]?.semestre||'—')}`, `${E(filas[f.fila-1]?.situacion||'Activo')}`, `${E(f.accion.replaceAll('_',' '))}`])).join('')}`]);
        document.getElementById('sgae-aplicar').disabled=false;notificar('Previsualización aprobada. Todavía no se ha guardado nada.');
      }catch(e){if(turno!==revision||!vigente())return;filas=null;document.getElementById('sgae-aplicar').disabled=true;notificar(e.message,true);}
    };
    document.getElementById('sgae-aplicar').onclick=async()=>{
      if(guardando||!vigente())return;
      if(!filas||!filas.length)return;
      if(!confirm(`¿Importar ${filas.length} estudiantes y crear/vincular sus cuentas? La operación será transaccional.`))return;
      guardando=true;const lote=filas;const boton=document.getElementById('sgae-aplicar'),validar=document.getElementById('sgae-previsualizar');boton.disabled=true;archivoActual.disabled=true;validar.disabled=true;
      try{
        const r=await peticion('/api/altas/gestion/importar','POST',{filas:lote});
        filas=null;
        const cols=['NoControl','Accion','EstadoCuenta','CodigoActivacion'];
        download(cols.join(';')+'\r\n'+r.filas.map(x=>[x.noControl,x.accion,x.estadoCuenta,x.codigoActivacion||''].map(q).join(';')).join('\r\n'),`SGAE_CODIGOS_UNA_SOLA_VEZ_${new Date().toISOString().slice(0,10)}.csv`);
        if(!vigente())return;const result=document.getElementById('sgae-previa');
        result.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-6", [`${r.nuevos}`, `${r.renombrados}`, `${r.existentes}`]);
        notificar(r.mensaje);
      }catch(e){if(vigente()){filas=null;notificar(e.message+' Verifica el estado antes de reintentar; vuelve a validar el archivo.',true);}}finally{guardando=false;archivoActual.disabled=false;validar.disabled=false;}
    };
  }

  /** Relación oficial expedida por Servicios Escolares. Se aplica automáticamente al cierre. */
    
// GUÍA: Busca un elemento por su id HTML; si no existe, el resultado puede ser nulo.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: id, notificar.
async function noControl(id,notificar){
    const host=document.getElementById(id);if(!host)return;
    host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#noControl-1", []);
    const el=x=>document.getElementById(x);let filas=null,revision=0,guardando=false;
    const archivoActual=document.getElementById('sgae-nc-csv');
    // GUÍA: Auxiliar de vigente: revisar la transformación de entradas y el resultado utilizado por el módulo.
    // Busca elementos: sgae-nc-csv.
    const vigente=()=>host.isConnected&&document.getElementById('sgae-nc-csv')===archivoActual;
    el('sgae-nc-plantilla').onclick=()=>download('Matricula;NoControl\r\n','SGAE_EQUIVALENCIAS_NOCONTROL.csv');
    el('sgae-nc-csv').onchange=()=>{revision++;filas=null;el('sgae-nc-cargar').disabled=true;el('sgae-nc-resultados').textContent='Archivo cambiado. Valida antes de guardar.';};
        
// GUÍA: Comprobación de estado. Revisar qué condición permite o impide continuar antes de modificarla.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
async function estado(){
      try{const d=await peticion('/api/numcontrol/gestion/estado','GET');
        if(!vigente())return;const resumen=d.resumen||{};
        el('sgae-nc-estado').textContent=`Equivalencias cargadas: ${d.cantidad}. Aplicadas: ${resumen.Aplicado||0}. Pendientes: ${resumen.Pendiente||0}. Revisión: ${resumen.Revision||0}.`;
        // SGAE V20.28.4 | Las solicitudes REG- no confirmadas NO son bajas automáticas.
        try{
          const r=await peticion('/api/numcontrol/gestion/resumen-provisionales','GET');
          if(!vigente())return;const c=r.conteos||{};
          el('sgae-nc-estado').appendChild(document.createElement('hr'));
          const detalle=document.createElement('p');
          detalle.textContent=`Nuevos ingresos provisionales: ${c.totalProvisionales||0}. Con NoControl aplicado: ${c.confirmados||0}. En espera: ${c.enEspera||0}. Revisión: ${c.revision||0}. Sin relación oficial: ${c.sinRelacionOficial||0}. Primera fecha de aplicación: ${r.aplicarDesde}. Los no encontrados NO se eliminan automáticamente.`;
          el('sgae-nc-estado').appendChild(detalle);
        }catch(_){ /* El resumen es auxiliar; no bloquear la gestión histórica. */ }
        if((resumen.Revision||0)>0){
          const problematicas=(d.filas||[]).filter(x=>x.estado==='Revision');
          el('sgae-nc-estado').insertAdjacentHTML('beforeend',SGAEVistaHTML.render("compartido/altas-cuentas#estado-1", [`${problematicas.map(x=>SGAEVistaHTML.render("compartido/altas-cuentas#html-local-4", [`${E(x.matricula)}`, `${E(x.noControl)}`])).join('')}`]));
        }
      }catch(err){if(!vigente())return;el('sgae-nc-estado').textContent='Estado NoControl: '+err.message;}
    }
    el('sgae-nc-validar').onclick=async()=>{
      if(guardando)return;const turno=++revision;filas=null;document.getElementById('sgae-nc-cargar').disabled=true;
      const f=el('sgae-nc-csv').files?.[0];if(!f){notificar('Selecciona el CSV oficial de Servicios Escolares.',true);return;}
      if(f.size>300000){notificar('Archivo demasiado grande. Máximo 300 KB.',true);return;}
      try{
        const raw=csv(await f.text(),['matriculaAnterior','noControl']);
        const lote=raw.map(x=>({matricula:x.matriculaAnterior,noControl:x.noControl}));
        if(turno!==revision||!vigente())return;
        const r=await peticion('/api/numcontrol/gestion/previsualizar','POST',{filas:lote});
        if(turno!==revision||!vigente())return;filas=lote;
        el('sgae-nc-resultados').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-7", [`${r.cantidad}`, `${r.filas.map(x=>SGAEVistaHTML.render("compartido/altas-cuentas#html-local-5", [`${E(x.matricula)}`, `${E(x.noControl)}`, `${E(x.estado)}`])).join('')}`]);
        el('sgae-nc-cargar').disabled=false;notificar('Equivalencias válidas. Revisa cuidadosamente la relación antes de guardar.');
      }catch(err){if(turno!==revision||!vigente())return;filas=null;el('sgae-nc-cargar').disabled=true;notificar(err.message,true);}
    };
    el('sgae-nc-cargar').onclick=async()=>{
      if(guardando||!vigente())return;
      if(!filas)return;
      if(!confirm('¿Confirmas que los NoControl vienen de Servicios Escolares y corresponden exactamente a esos expedientes provisionales? No se modificarán cuentas mientras el periodo esté abierto.'))return;
      guardando=true;const lote=filas;const boton=document.getElementById('sgae-nc-cargar'),validar=document.getElementById('sgae-nc-validar');boton.disabled=true;archivoActual.disabled=true;validar.disabled=true;
      try{const d=await peticion('/api/numcontrol/gestion/cargar','POST',{filas:lote});filas=null;if(!vigente())return;el('sgae-nc-resultados').textContent=d.mensaje;notificar(d.mensaje);await estado();}
      catch(err){if(vigente()){filas=null;notificar(err.message+' Verifica el estado y vuelve a validar.',true);}}finally{guardando=false;archivoActual.disabled=false;validar.disabled=false;}
    };
    el('sgae-nc-aplicar').onclick=async()=>{
      if(!confirm('¿Procesar los NoControl oficiales? Solo se aplicarán siete días después del cierre del periodo y con equivalencias aprobadas. Los expedientes sin relación oficial quedarán pendientes.'))return;
      try{const d=await peticion('/api/numcontrol/gestion/aplicar','POST',{});notificar(`Aplicadas: ${d.aplicados||0}; en espera: ${d.enEspera||0}; requieren revisión: ${d.revision||0}.`);await estado();}
      catch(err){notificar(err.message,true);}
    };
    await estado();
  }

  return {ventana,importar,padron,noControl,csv};
})();
