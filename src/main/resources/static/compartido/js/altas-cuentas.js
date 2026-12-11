// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/altas-cuentas.js.md





// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
window.SGAEAltas=(()=>{
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Prepara un valor llamado E; se reutiliza en las instrucciones siguientes.
E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const cabeceras=['NoControl','MatriculaAnterior','Nombres','ApellidoPaterno','ApellidoMaterno','Carrera','Genero','Turno','PeriodoIngreso','Semestre','Correo','Telefono','Situacion'];
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const campos=['noControl','matriculaAnterior','nombres','apellidoPaterno','apellidoMaterno','carrera','genero','turno','periodoIngreso','semestre','correo','telefono','situacion'];
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
key=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/gi,'').toLowerCase();
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const canon=new Map(cabeceras.map((x,i)=>[key(x),campos[i]]));
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const alias={correoautorizado:'correo',clavecarrera:'carrera',codigogenero:'genero',idturno:'turno',idperiodoingreso:'periodoIngreso',matricula:'matriculaAnterior',matriculaanterior:'matriculaAnterior',numerocontrol:'noControl',nc:'noControl',nombre:'nombres',paterno:'apellidoPaterno',materno:'apellidoMaterno',email:'correo',correoelectronico:'correo',genero:'genero',semestreactual:'semestre',periododeingreso:'periodoIngreso',periodoescolar:'periodoIngreso',telefonoestudiante:'telefono',situacionregistro:'situacion'};
    
// [BÁSICO] Función/método csv: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function csv(text,requeridos=['noControl','nombres'],limite=200){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const encabezado=String(text).replace(/^\uFEFF/,'').split(/\r\n|\r|\n/).find(x=>x.trim())||'';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let comillas=false, puntos=0, comas=0;
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for(const c of encabezado){if(c==='"')comillas=!comillas;else if(!comillas&&c===';')puntos++;else if(!comillas&&c===',')comas++;}
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const delimitador=puntos>comas?';':',';
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const filas=[];let celda='',fila=[],quoted=false,cerrada=false;
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    text=String(text).replace(/^\uFEFF/,'');
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const campo=()=>{fila.push(celda);celda='';cerrada=false;};
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const registro=()=>{campo();if(fila.some(x=>x.trim()))filas.push(fila);fila=[];};
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for(let i=0;i<text.length;i++){
      // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const c=text[i];
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(quoted){if(c==='"'){if(text[i+1]==='"'){celda+='"';i++;}else{quoted=false;cerrada=true;}}else celda+=c;continue;}
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(c===delimitador){campo();continue;}
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
      if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;registro();continue;}
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      if(cerrada)throw new Error('CSV inválido: texto después de cerrar comillas.');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      if(c==='"'){if(celda.length)throw new Error('CSV inválido: comillas dentro de campo sin delimitar.');quoted=true;continue;}
      // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
      celda+=c;
    }
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(quoted)throw new Error('CSV con comillas sin cerrar.');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    registro();
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(filas.length<2)throw new Error('El CSV debe contener encabezados y al menos un estudiante.');
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(filas.length>limite+1)throw new Error('Máximo '+limite+' estudiantes por lote.');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const keys=filas[0].map(h=>canon.get(key(h))||alias[key(h)]||null);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    for(const nombre of requeridos)if(!keys.includes(nombre))throw new Error('Falta encabezado '+nombre);
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    if(new Set(keys.filter(Boolean)).size!==keys.filter(Boolean).length)throw new Error('Encabezados duplicados.');
    // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return filas.slice(1).map((f,i)=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      if(f.length!==keys.length)throw new Error('La fila '+(i+2)+' tiene otra cantidad de columnas.');
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const o={};keys.forEach((k,n)=>{if(k)o[k]=f[n].trim();});return o;
    });
  }
    
// [BÁSICO] Función/método download: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function download(content,name){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const blob=new Blob(['\ufeff'+content],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor llamado q; se reutiliza en las instrucciones siguientes.
q=s=>{let v=String(s??'');if(/^[\s]*[=+@\-]/.test(v))v="'"+v;return /["\r\n,;]/.test(v)?'"'+v.replaceAll('"','""')+'"':v;};
    
// [BÁSICO] Función/método plantilla: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function plantilla(){download(cabeceras.join(';')+'\r\n','SGAE_PLANTILLA_IMPORTACION.csv');}
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const    
// [BÁSICO] Instrucción variabledeclaration: realiza el paso que aparece en esta línea dentro del bloque.
peticion=async(url,method,body)=>{
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const r=await fetch(url,{method,credentials:'same-origin',headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
    // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const j=await r.json().catch(()=>({}));if(!r.ok){const error=new Error(j.mensaje||'Error HTTP '+r.status);error.errores=Array.isArray(j.errores)?j.errores:[];throw error;}return j;
  };
    
// [BÁSICO] Función/método ventana: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function ventana(id,notificar,encabezado){
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    encabezado('Apertura controlada','Inscripciones y activación de cuentas','Solo Jefatura o Administrador pueden habilitar el periodo. Fuera de fechas se bloquean activaciones y autoinscripciones ordinarias.');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const host=document.getElementById(id);host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#ventana-1", []);
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const v=await peticion('/api/altas/gestion/estado','GET');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#ventana-2", [`${v.abierta?'Abierto para estudiantes':'Cerrado para estudiantes'}`, `${E(v.fecha_inicio||'')}`, `${E(v.fecha_fin||'')}`, `${v.habilitado?'checked':''}`, `${v.abierta?'disabled':''}`]);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sgae-credenciales-cierre').onclick=async ev=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const b=ev.currentTarget;if(!confirm('¿Generar y mostrar las contraseñas temporales en este equipo autorizado?'))return;b.disabled=true;
      // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en la…
      try{const r=await peticion('/api/altas/gestion/credenciales-cierre','POST',{});const salida=document.getElementById('sgae-credenciales-salida');salida.replaceChildren();
       // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
       const p=document.createElement('p');p.textContent=r.generadas+' credenciales generadas. Guarda y entrega individualmente; no se vuelven a mostrar.';salida.append(p);
       // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
       const pre=document.createElement('pre');pre.textContent=(r.filas||[]).map(x=>x.usuario+' : '+(x.contrasenaTemporal||x.estado)).join('\n');salida.append(pre);
       // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible,…
       const limpiar=document.createElement('button');limpiar.className='btn btn-line';limpiar.textContent='Ocultar credenciales';limpiar.onclick=()=>salida.replaceChildren();salida.append(limpiar);
      }catch(e){notificar(e.message,true);}finally{b.disabled=false;}
    };
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sgae-ventana-form').onsubmit=async ev=>{
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      ev.preventDefault();const ini=document.getElementById('sgae-ven-inicio').value,fin=document.getElementById('sgae-ven-fin').value;
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!ini||!fin||fin<ini){notificar('Revisa las fechas de apertura y cierre.',true);return;}
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!confirm('¿Guardar el estado de activación institucional?'))return;
      // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en la…
      try{const o=await peticion('/api/altas/gestion/ventana','PUT',{inicio:ini,fin:fin,habilitado:document.getElementById('sgae-ven-habilitado').checked});
          // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
          notificar(o.mensaje);await ventana(id,notificar,encabezado);}
      catch(e){notificar(e.message,true);}
    };
  }
    
// [BÁSICO] Función/método padron: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function padron(id,notificar){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
    const host=document.getElementById(id);if(!host)return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#padron-1", []);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let filas=null, revisionPadron=0;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const inputPadron=host.querySelector('#sgae-padron-archivo');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const vigente=()=>host.isConnected&&host.querySelector('#sgae-padron-archivo')===inputPadron;
    // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const consultaPadron=()=>peticion('/api/autoregistro/gestion/padron','GET');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los…
    document.getElementById('sgae-padron-consultar').onclick=async()=>{try{const lista=await consultaPadron();if(!vigente())return;host.querySelector('#sgae-padron-cuentas').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-1", [`${lista.length}`, `${lista.filter(x=>x.estado_cuenta==='Activa').length}`, `${lista.map(x=>`<tr><td>${E(x.matricula)}</td><td>${E([x.nombres,x.apellido_paterno,x.apellido_materno].filter(Boolean).join(' '))}</td><td>${E(x.estado_cuenta)}</td><td>${E(x.situacion_registro||'Sin expediente activado')}</td></tr>`).join('')}`]);}catch(e){notificar(e.message,true);}};
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino …
    document.getElementById('sgae-padron-exportar').onclick=async()=>{try{const lista=await consultaPadron();const campos=['matricula','nombres','apellido_paterno','apellido_materno','correo_autorizado','clave_carrera','codigo_genero','semestre_actual','id_turno','id_periodo_ingreso','estado_cuenta','situacion_registro'];const celda=v=>{let t=String(v??'');if(/^[\s]*[=+@-]/.test(t)||/^[\t\r\n]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"';};download([campos.join(';'),...lista.map(x=>campos.map(k=>celda(x[k])).join(';'))].join('\r\n'),'SGAE_PADRON_COMPLETO.csv');}catch(e){notificar(e.message,true);}};
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sgae-padron-plantilla').onclick=()=>download('Matricula;Nombres;ApellidoPaterno;ApellidoMaterno;Correo;Carrera;Genero;Turno;Semestre;PeriodoIngreso;Situacion\r\n','SGAE_PADRON_INSTITUCIONAL.csv');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    document.getElementById('sgae-padron-archivo').onchange=()=>{revisionPadron++;filas=null;document.getElementById('sgae-padron-confirmar').disabled=true;document.getElementById('sgae-padron-resultado').textContent='Pendiente de previsualizar.';};
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sgae-padron-previa-btn').onclick=async()=>{
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const revision=++revisionPadron;filas=null;host.querySelector('#sgae-padron-confirmar').disabled=true;
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const archivo=host.querySelector('#sgae-padron-archivo').files?.[0];
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!archivo){notificar('Selecciona un CSV institucional.',true);return;}
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(archivo.size>800000){notificar('CSV demasiado grande. Máximo 800 KB.',true);return;}
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      try{
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const leidas=csv(await archivo.text(),['nombres','correo'],1500);if(revision!==revisionPadron||!vigente())return;
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita …
        const lote=leidas.map(f=>{if(f.noControl&&f.matriculaAnterior&&f.noControl!==f.matriculaAnterior)throw new Error('Matrícula y NoControl diferentes: revisión manual.');const matricula=f.noControl||f.matriculaAnterior;if(!/^[0-9]{8}$/.test(matricula||''))throw new Error('Se requiere matrícula de aspirante o NoControl de ocho dígitos en cada fila.');return {...f,matricula};});
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador.
        await peticion('/api/autoregistro/gestion/padron/previsualizar','POST',{filas:lote});
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(revision!==revisionPadron||!vigente())return;
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        filas=lote;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
        document.getElementById('sgae-padron-resultado').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-2", [`${filas.length}`, `${filas.map(f=>SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-3", [`${E(f.matricula)}`, `${E([f.nombres,f.apellidoPaterno,f.apellidoMaterno].filter(Boolean).join(' '))}`, `${E(f.correo)}`, `${E(f.carrera)}`, `${E(f.turno)}`, `${E(f.semestre)}`])).join('')}`]);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML.
        document.getElementById('sgae-padron-confirmar').disabled=false;
      }catch(err){if(revision===revisionPadron&&vigente()){filas=null;host.querySelector('#sgae-padron-resultado').innerHTML=`<p>${E(err.message)}</p><ul>${(err.errores||[]).map(x=>`<li>${E(x)}</li>`).join('')}</ul>`;notificar(err.message,true);}}
    };
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sgae-padron-confirmar').onclick=async()=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!filas?.length)return;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!confirm('¿Confirmas que estas '+filas.length+' identidades y sus correos provienen del padrón institucional autorizado?'))return;
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const b=host.querySelector('#sgae-padron-confirmar'),archivo=host.querySelector('#sgae-padron-archivo'),previa=host.querySelector('#sgae-padron-previa-btn');b.disabled=true;archivo.disabled=true;previa.disabled=true;
      // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      try{const r=await peticion('/api/autoregistro/gestion/padron','POST',{filas});filas=null;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if(vigente()){host.querySelector('#sgae-padron-resultado').textContent=r.mensaje+' Registros: '+r.cantidad;notificar('Padrón institucional procesado.');}
      }catch(err){if(vigente()){notificar(err.message,true);b.disabled=false;}}finally{archivo.disabled=false;previa.disabled=false;}
    };
  }

    
// [BÁSICO] Función/método importar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function importar(id,notificar,encabezado){
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    encabezado('Padrón institucional','Importación masiva y cuentas','Carga un CSV del padrón. Verifica antes de aplicar. Las contraseñas anteriores no se modifican.');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const host=document.getElementById(id);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#importar-1", []);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    host.insertAdjacentHTML('afterbegin',SGAEVistaHTML.render("compartido/altas-cuentas#importar-2", []));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    await padron('sgae-padron-importador',notificar);
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    host.insertAdjacentHTML('beforeend',SGAEVistaHTML.render("compartido/altas-cuentas#importar-3", []));
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    await noControl('sgae-oficial-importador',notificar);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    let filas=null,revision=0,guardando=false;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const archivoActual=document.getElementById('sgae-csv');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const vigente=()=>host.isConnected&&document.getElementById('sgae-csv')===archivoActual;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sgae-plantilla').onclick=plantilla;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [PELIGRO - NO TOCAR] Puede intervenir …
    document.getElementById('sgae-csv').onchange=()=>{revision++;filas=null;document.getElementById('sgae-aplicar').disabled=true;document.getElementById('sgae-previa').textContent='Archivo seleccionado: falta validar.';};
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sgae-previsualizar').onclick=async()=>{
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
      if(guardando)return;const turno=++revision;filas=null;document.getElementById('sgae-aplicar').disabled=true;
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      const input=document.getElementById('sgae-csv'),file=input.files?.[0];
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!file){notificar('Selecciona un CSV.',true);return;}
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(file.size>800000){notificar('Archivo muy grande; máximo 800 KB.',true);return;}
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      try{
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const lote=csv(await file.text());
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(turno!==revision||!vigente())return;
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r=await peticion('/api/altas/gestion/previsualizar','POST',{filas:lote});
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(turno!==revision||!vigente())return;filas=lote;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
        document.getElementById('sgae-previa').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-4", [`${r.cantidad}`, `${r.filas.map(f=>SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-5", [`${f.fila}`, `${E(f.noControl)}`, `${E(filas[f.fila-1]?.matriculaAnterior||'—')}`, `${E([filas[f.fila-1]?.nombres,filas[f.fila-1]?.apellidoPaterno,filas[f.fila-1]?.apellidoMaterno].filter(Boolean).join(' '))}`, `${E(filas[f.fila-1]?.carrera||'—')}`, `${E(filas[f.fila-1]?.genero||'—')}`, `${E(filas[f.fila-1]?.turno||'—')}`, `${E(filas[f.fila-1]?.periodoIngreso||'actual')}`, `${E(filas[f.fila-1]?.semestre||'—')}`, `${E(filas[f.fila-1]?.situacion||'Activo')}`, `${E(f.accion.replaceAll('_',' '))}`])).join('')}`]);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        document.getElementById('sgae-aplicar').disabled=false;notificar('Previsualización aprobada. Todavía no se ha guardado nada.');
      }catch(e){if(turno!==revision||!vigente())return;filas=null;document.getElementById('sgae-aplicar').disabled=true;notificar(e.message,true);}
    };
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    document.getElementById('sgae-aplicar').onclick=async()=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(guardando||!vigente())return;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!filas||!filas.length)return;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!confirm(`¿Importar ${filas.length} estudiantes y crear/vincular sus cuentas? La operación será transaccional.`))return;
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
      guardando=true;const lote=filas;const boton=document.getElementById('sgae-aplicar'),validar=document.getElementById('sgae-previsualizar');boton.disabled=true;archivoActual.disabled=true;validar.disabled=true;
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      try{
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r=await peticion('/api/altas/gestion/importar','POST',{filas:lote});
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        filas=null;
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const cols=['NoControl','Accion','EstadoCuenta','CodigoActivacion'];
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
        download(cols.join(';')+'\r\n'+r.filas.map(x=>[x.noControl,x.accion,x.estadoCuenta,x.codigoActivacion||''].map(q).join(';')).join('\r\n'),`SGAE_CODIGOS_UNA_SOLA_VEZ_${new Date().toISOString().slice(0,10)}.csv`);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
        if(!vigente())return;const result=document.getElementById('sgae-previa');
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        result.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-6", [`${r.nuevos}`, `${r.renombrados}`, `${r.existentes}`]);
        // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        notificar(r.mensaje);
      }catch(e){if(vigente()){filas=null;notificar(e.message+' Verifica el estado antes de reintentar; vuelve a validar el archivo.',true);}}finally{guardando=false;archivoActual.disabled=false;validar.disabled=false;}
    };
  }

    
// [BÁSICO] Función/método noControl: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function noControl(id,notificar){
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
    const host=document.getElementById(id);if(!host)return;
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    host.innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#noControl-1", []);
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const el=x=>document.getElementById(x);let filas=null,revision=0,guardando=false;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const archivoActual=document.getElementById('sgae-nc-csv');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const vigente=()=>host.isConnected&&document.getElementById('sgae-nc-csv')===archivoActual;
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    el('sgae-nc-plantilla').onclick=()=>download('Matricula;NoControl\r\n','SGAE_EQUIVALENCIAS_NOCONTROL.csv');
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
    el('sgae-nc-csv').onchange=()=>{revision++;filas=null;el('sgae-nc-cargar').disabled=true;el('sgae-nc-resultados').textContent='Archivo cambiado. Valida antes de guardar.';};
        
// [BÁSICO] Función/método estado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function estado(){
      // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
      try{const d=await peticion('/api/numcontrol/gestion/estado','GET');
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        if(!vigente())return;const resumen=d.resumen||{};
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        el('sgae-nc-estado').textContent=`Equivalencias cargadas: ${d.cantidad}. Aplicadas: ${resumen.Aplicado||0}. Pendientes: ${resumen.Pendiente||0}. Revisión: ${resumen.Revision||0}.`;
        // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        try{
          // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          const r=await peticion('/api/numcontrol/gestion/resumen-provisionales','GET');
          // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          if(!vigente())return;const c=r.conteos||{};
          // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
          el('sgae-nc-estado').appendChild(document.createElement('hr'));
          // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          const detalle=document.createElement('p');
          // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
          detalle.textContent=`Nuevos ingresos provisionales: ${c.totalProvisionales||0}. Con NoControl aplicado: ${c.confirmados||0}. En espera: ${c.enEspera||0}. Revisión: ${c.revision||0}. Sin relación oficial: ${c.sinRelacionOficial||0}. Primera fecha de aplicación: ${r.aplicarDesde}. Los no encontrados NO se eliminan automáticamente.`;
          // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
          el('sgae-nc-estado').appendChild(detalle);
        }catch(_){   }
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        if((resumen.Revision||0)>0){
          // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
          const problematicas=(d.filas||[]).filter(x=>x.estado==='Revision');
          // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
          el('sgae-nc-estado').insertAdjacentHTML('beforeend',SGAEVistaHTML.render("compartido/altas-cuentas#estado-1", [`${problematicas.map(x=>`<tr><td>${E(x.matricula)}</td><td>${E(x.noControl)}</td><td>Revisión manual</td></tr>`).join('')}`]));
        }
      }catch(err){if(!vigente())return;el('sgae-nc-estado').textContent='Estado NoControl: '+err.message;}
    }
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
    el('sgae-nc-validar').onclick=async()=>{
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones sigu…
      if(guardando)return;const turno=++revision;filas=null;document.getElementById('sgae-nc-cargar').disabled=true;
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
      const f=el('sgae-nc-csv').files?.[0];if(!f){notificar('Selecciona el CSV oficial de Servicios Escolares.',true);return;}
      // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(f.size>300000){notificar('Archivo demasiado grande. Máximo 300 KB.',true);return;}
      // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
      try{
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const raw=csv(await f.text(),['matriculaAnterior','noControl']);
        // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const lote=raw.map(x=>({matricula:x.matriculaAnterior,noControl:x.noControl}));
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(turno!==revision||!vigente())return;
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const r=await peticion('/api/numcontrol/gestion/previsualizar','POST',{filas:lote});
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(turno!==revision||!vigente())return;filas=lote;
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un eleme…
        el('sgae-nc-resultados').innerHTML=SGAEVistaHTML.render("compartido/altas-cuentas#fragmento-7", [`${r.cantidad}`, `${r.filas.map(x=>`<tr><td>${E(x.matricula)}</td><td>${E(x.noControl)}</td><td>${E(x.estado)}</td></tr>`).join('')}`]);
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
        el('sgae-nc-cargar').disabled=false;notificar('Equivalencias válidas. Revisa cuidadosamente la relación antes de guardar.');
      }catch(err){if(turno!==revision||!vigente())return;filas=null;el('sgae-nc-cargar').disabled=true;notificar(err.message,true);}
    };
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    el('sgae-nc-cargar').onclick=async()=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(guardando||!vigente())return;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!filas)return;
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!confirm('¿Confirmas que los NoControl vienen de Servicios Escolares y corresponden exactamente a esos expedientes provisionales? No se modificarán cuentas mientras el periodo esté abierto.'))return;
      // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
      guardando=true;const lote=filas;const boton=document.getElementById('sgae-nc-cargar'),validar=document.getElementById('sgae-nc-validar');boton.disabled=true;archivoActual.disabled=true;validar.disabled=true;
      // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condició…
      try{const d=await peticion('/api/numcontrol/gestion/cargar','POST',{filas:lote});filas=null;if(!vigente())return;el('sgae-nc-resultados').textContent=d.mensaje;notificar(d.mensaje);await estado();}
      catch(err){if(vigente()){filas=null;notificar(err.message+' Verifica el estado y vuelve a validar.',true);}}finally{guardando=false;archivoActual.disabled=false;validar.disabled=false;}
    };
    // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    el('sgae-nc-aplicar').onclick=async()=>{
      // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
      if(!confirm('¿Procesar los NoControl oficiales? Solo se aplicarán siete días después del cierre del periodo y con equivalencias aprobadas. Los expedientes sin relación oficial quedarán pendientes.'))return;
      // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se r…
      try{const d=await peticion('/api/numcontrol/gestion/aplicar','POST',{});notificar(`Aplicadas: ${d.aplicados||0}; en espera: ${d.enEspera||0}; requieren revisión: ${d.revision||0}.`);await estado();}
      catch(err){notificar(err.message,true);}
    };
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    await estado();
  }

  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return {ventana,importar,padron,noControl,csv};
})();
