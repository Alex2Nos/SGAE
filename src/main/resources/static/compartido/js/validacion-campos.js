// [BÁSICO] Código de compartido que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/compartido/js/validacion-campos.js.md





// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(()=>{'use strict';
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const configurados = new WeakSet();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const notas = new WeakMap();
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const PERSONA = /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const CUENTA = /^[A-Za-z0-9._-]{3,80}$/;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const TELEFONO = /^[+0-9 ()-]+$/;
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const MATRICULAS = new Set(['reg-nc','user-nc','stu-nc','nc','edit-numero_control']);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const CODIGOS = new Set(['forgot-code','sgae-correo-codigo','autore-codigo','mis-datos-codigo']);
  
// [BÁSICO] Función/método esClaveNueva: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function esClaveNueva(input){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const id=input.id||'',name=input.name||'';
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  return (input.type==='password'||input.dataset?.sgaePassword==='true') && (input.autocomplete==='new-password'||
   /^(reg-password2?|acc-new-password2?|forgot-new-password|user-password|f-clave2?|clave|confirmar|doc-pass|edit-contrasenaNueva)$/.test(id)||
   name==='nueva'||name==='contrasenaNueva');
 }
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const NOMBRES = new Set(['reg-name','reg-paterno','reg-materno','stu-name','stu-paterno','stu-materno',
   'user-name','acc-name','name','paterno','materno','profile-nombres','profile-paterno',
   'profile-materno','edit-nombreLegalEstudiante','edit-primerApellidoLegalEstudiante',
   'edit-segundoApellidoLegalEstudiante','edit-nombres','edit-primerApellido','edit-segundoApellido']);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const LONGITUDES = {
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'reg-name':100,'reg-paterno':80,'reg-materno':80,'reg-email':180,'reg-username':80,
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  'reg-password':128,'reg-password2':128,'login-user':80,'login-password':128,
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  'user-name':160,'user-email':180,'user-username':80,'user-password':128,
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  'acc-name':160,'acc-email':180,'acc-new-password':128,'acc-new-password2':128,
  // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  'forgot-user':80,'forgot-new-password':128,'cal-enroll-start':null,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'task-name':150,'inv-name':150,'evt-title':150,'evt-location':100,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'evt-time':50,'evt-description':500,'media-album':500,'act-teacher':150,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'act-group':80,'act-location':100,'act-schedule':150,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'stu-name':100,'stu-paterno':80,'stu-materno':80,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'name':100,'paterno':80,'materno':80,'drop-note':200,'movement-note':120,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'profile-nombres':100,'profile-paterno':80,'profile-materno':80,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'profile-correo':180,'profile-telefono':30,'sec-student-search':120,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'buscar-oferta':120,'users-search':150,'catalog-search':150,'student-search':150,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'log-search':150,'search-rows':150,'ctrl-search':120,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  'evt-time':50,'f-usuario':80
 };
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const LONGITUDES_NOMBRE = {
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  numero_empleado:30,titulo:30,nombres:100,primerApellido:80,segundoApellido:80,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  nombreLegalEstudiante:100,primerApellidoLegalEstudiante:80,segundoApellidoLegalEstudiante:80,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  usuario_login:80,numero_control:8,nombre_actividad:120,nombre_grupo:80,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  nombre_periodo:80,nombre_turno:40,nombre_categoria:100,nombre_lugar:100,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  nombre_criterio:150,nombre_evaluable:150,nombre_evento:150,nombre_articulo:150,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  correoEstudiante:180,correoInstitucionalEmpleado:180,telefonoEstudiante:30,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  telefonoEmpleado:30,telefono:30,folio:60,horario_texto:150,
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  descripcion:500,descripcion_actividad:500,observaciones:500,motivo:500
 };
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const RANGOS_NOMBRE = {
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  semestre_estudiante:[1,12],semestre_actual:[1,12],calificacion:[0,100],
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  calificacion_final:[0,100],ponderacion:[0,100],creditos:[0,100],
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  creditos_otorgados:[0,100],cupo_maximo:[1,5000],cupo_liberado:[0,5000],capacidad:[0,5000],
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  cantidad:[1,1000000],existencia_inicial:[0,1000000],punto_reorden:[0,1000000],
  // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
  horas_por_dia:[1,8],faltas_manual:[0,1000]
 };
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const ID_FECHAS_NUEVAS = new Set(['per-start','per-end','act-close-date','evt-start','evt-end']);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const NOMBRES_FECHAS_NUEVAS = new Set(['fecha_inicio','fecha_fin','fecha_cierre_inscripcion',
    'fecha_limite_cambios','fecha_limite_calificaciones','fecha_entrega']);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const NOMBRES_FECHAS_HISTORICAS = new Set(['fecha_clase','fecha_terminacion']);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const RANGOS = {'inv-qty':[1,1000000],'movement-qty':[1,1000000],'act-capacity':[1,5000],
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   'loan-qty':[1,1000000],'edit-semestre_estudiante':[1,12]};
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const PARES_FECHAS = [['per-start','per-end'],['evt-start','evt-end'],
   ['cal-enroll-start','cal-enroll-end'],['cal-grades-start','cal-grades-end'],
   ['tur-start','tur-end'],['l-desde','l-hasta'],['edit-hora_inicio','edit-hora_fin'],
   ['edit-fecha_inicio','edit-fecha_fin']];
  
// [BÁSICO] Función/método fechaCampus: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function fechaCampus(){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const partes=new Intl.DateTimeFormat('en-US',{timeZone:'America/Cancun',hourCycle:'h23',
   // [BÁSICO] Instrucción propertyassignment: realiza el paso que aparece en esta línea dentro del bloque.
   year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date());
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const x=Object.fromEntries(partes.map(p=>[p.type,p.value]));
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return `${x.year}-${x.month}-${x.day}T${x.hour}:${x.minute}`;
 }
  
// [BÁSICO] Función/método hoy: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function hoy(){return fechaCampus().slice(0,10);}
  
// [BÁSICO] Función/método horaAhora: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
function horaAhora(){return fechaCampus();}
  
// [BÁSICO] Función/método editando: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function editando(input){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const form=input.closest('form');
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(form?.querySelector('#per-id')?.value)return true;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(input.id.startsWith('edit-')&&document.getElementById('editor-title')?.textContent?.startsWith('Modificar'))return true;
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return input.dataset.sgaeHistorico==='true';
 }
  
// [BÁSICO] Función/método fechaNueva: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function fechaNueva(input){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.dataset.sgaePeriodoPlazo==='true'){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const original=input.dataset.sgaeFechaOriginal;
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return !(original && original<hoy() && input.value===original);
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(input.dataset.futureDate==='true')return !editando(input);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(ID_FECHAS_NUEVAS.has(input.id))return !editando(input);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.id.startsWith('edit-')&&NOMBRES_FECHAS_NUEVAS.has(input.name||input.id.slice(5))){
   // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return !!document.getElementById('editor-title')&&!editando(input);
  }
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return false;
 }
  
// [BÁSICO] Función/método regla: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function regla(input){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const id=input.id||'', name=input.name||'';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(MATRICULAS.has(id)||name==='numero_control'||name==='nc')return 'matricula';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  if(CODIGOS.has(id)||(input.getAttribute('pattern')==='[0-9]{6}'&&input.maxLength===6))return 'codigo';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(input.type==='number' && (input.step==='1'||input.step===''||input.step==='any'))return 'entero';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(input.dataset.sgaeEntero==='true')return 'entero';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(NOMBRES.has(id) || ['nombres','primerApellido','segundoApellido','nombreLegalEstudiante',
      'primerApellidoLegalEstudiante','segundoApellidoLegalEstudiante','name','paterno','materno'].includes(name))return 'persona';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(/telefono/i.test(name)||/^(profile-telefono)$/.test(id))return 'telefono';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(['usuario_login','reg-username','user-username'].includes(name)||['reg-username','user-username'].includes(id))return 'usuario';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(id==='f-usuario')return 'usuario-admin';
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return '';
 }
  
// [BÁSICO] Función/método configurar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function configurar(input){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(configurados.has(input)||input.disabled||input.type==='hidden')return;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  configurados.add(input);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const id=input.id||'',name=input.name||'',r=regla(input);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const limit=LONGITUDES[id]??LONGITUDES_NOMBRE[name];
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  if(Number.isInteger(limit)&&['text','search','email','url','password','textarea'].includes(input.type)){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(!input.maxLength||input.maxLength<0||input.maxLength>limit)input.maxLength=limit;
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!r&&input.type==='text'&&/(correo|email)/i.test(id+' '+name))input.type='email';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
  if(input.type==='password'&&(input.maxLength<0||input.maxLength>128))input.maxLength=128;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(esClaveNueva(input)&&input.minLength<10)input.minLength=10;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(id==='evt-time')input.title='Horario de 24 horas, por ejemplo 10:00-14:00h';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.type==='email'){if(input.maxLength<0)input.maxLength=180;input.autocomplete=input.autocomplete||'email';}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(r==='matricula'||r==='codigo'){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.type='text';input.inputMode='numeric';
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.maxLength=r==='matricula'?8:6;
   // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
   input.setAttribute('pattern',r==='matricula'?'[0-9]{8}':'[0-9]{6}');
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.title=r==='matricula'?'La matrícula debe tener exactamente 8 dígitos':'El código debe tener exactamente 6 dígitos';
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.dataset.sgaeSoloDigitos='true';
  } else if(r==='entero'){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.inputMode='numeric';input.step='1';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const range=RANGOS[id]??RANGOS_NOMBRE[name];if(range){input.min=String(range[0]);input.max=String(range[1]);}
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const max=Number(input.max);
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   input.dataset.sgaeMaxDigitos=Number.isFinite(max)&&max>0?String(Math.floor(max)).length:'10';
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.dataset.sgaeEntero='true';
  } else if(r==='persona'){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.autocomplete=input.autocomplete||'name';
  } else if(r==='telefono'){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   input.type='tel';input.inputMode='numeric';if(input.maxLength<0||input.maxLength>10)input.maxLength=10;
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.title='Exactamente 10 dígitos, solo números.';
  } else if(r==='usuario'||r==='usuario-admin'){
   // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
   input.maxLength=80;input.minLength=3;input.setAttribute('pattern',r==='usuario-admin'?'[A-Za-z0-9._@\\-]{3,80}':'[A-Za-z0-9._\\-]{3,80}');
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.title='De 3 a 80 caracteres; solo letras, números, punto, guion y guion bajo.';
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.type==='date'||input.type==='datetime-local'){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   aplicarMinFecha(input);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(NOMBRES_FECHAS_HISTORICAS.has(name)){
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    input.max=input.type==='datetime-local'?horaAhora():hoy();
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    input.dataset.sgaeMaxHistorico='true';
   }
  }
 }
  
// [BÁSICO] Función/método aplicarMinFecha: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function aplicarMinFecha(input){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(NOMBRES_FECHAS_HISTORICAS.has(input.name)){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   input.max=input.type==='datetime-local'?horaAhora():hoy();
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!fechaNueva(input)){if(input.dataset.sgaeMinAuto){input.removeAttribute('min');delete input.dataset.sgaeMinAuto;}return;}
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const m=input.type==='datetime-local'?horaAhora():hoy();
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!input.min||input.dataset.sgaeMinAuto||input.min<m){input.min=m;input.dataset.sgaeMinAuto='true';}
 }
  
// [BÁSICO] Función/método vecino: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function vecino(input){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const par=PARES_FECHAS.find(p=>p[1]===input.id);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return par?document.getElementById(par[0]):null;
 }
  
// [BÁSICO] Función/método error: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function error(input){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const value=input.value.trim();if(!value)return '';
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const r=regla(input);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(r==='matricula'&&!/^\d{8}$/.test(value))return 'La matrícula debe contener exactamente 8 dígitos, sin letras ni espacios.';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(r==='codigo'&&!/^\d{6}$/.test(value))return 'El código debe tener exactamente 6 dígitos.';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(r==='entero'){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!/^\d+$/.test(value))return 'Este campo solo admite números enteros, sin letras, signos ni decimales.';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(value.length>Number(input.dataset.sgaeMaxDigitos||10))return 'Se superó la longitud máxima de este número.';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(input.min!==''&&Number(value)<Number(input.min))return 'El valor mínimo permitido es '+input.min+'.';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(input.max!==''&&Number(value)>Number(input.max))return 'El valor máximo permitido es '+input.max+'.';
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(r==='persona'&&!PERSONA.test(value))return 'Escribe solo letras, espacios, acentos, puntos, apóstrofos o guiones.';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(r==='telefono'){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const digs=(value.match(/\d/g)||[]).length;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(!/^\d{10}$/.test(value))return 'Introduce exactamente 10 dígitos, sin letras ni separadores.';
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(r==='usuario'&&!CUENTA.test(value))return 'Usuario: de 3 a 80 caracteres, solo letras, números, puntos, guiones o guiones bajos.';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(r==='usuario-admin'&&!/^[A-Za-z0-9._@-]{3,80}$/.test(value))return 'Usuario administrador: de 3 a 80 caracteres, se admite también @.';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(esClaveNueva(input) && (value.length<10 || new TextEncoder().encode(value).length>72 || !/[A-Za-z]/.test(value) || !/[0-9]/.test(value)))
   // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   return 'La contraseña nueva requiere de 10 caracteres como mínimo y máximo 72 bytes UTF-8, al menos una letra y un número.';
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.id==='evt-time'){
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const m=value.match(/^(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})h?$/i);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(!m || +m[1]>23 || +m[2]>59 || +m[3]>23 || +m[4]>59 || (+m[3]*60 + +m[4])<=(+m[1]*60 + +m[2]))
     // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
     return 'Horario inválido. Usa 10:00-14:00h y termina después del inicio.';
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.type==='date'||input.type==='datetime-local'){
   // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
   aplicarMinFecha(input);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(fechaNueva(input)&&input.min&&value<input.min)return 'Para un registro nuevo, la fecha no puede ser anterior a la actual.';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(NOMBRES_FECHAS_HISTORICAS.has(input.name) && value>(input.type==='datetime-local'?horaAhora():hoy()))
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return 'Esta fecha registra un hecho realizado y no puede ser futura.';
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const inicio=vecino(input);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(inicio?.value && value<inicio.value)return 'La fecha de término no puede ser anterior al inicio.';
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
   if(inicio?.value&&input.id==='edit-fecha_fin'&&input.type==='datetime-local'&&value<=inicio.value)return 'La finalización del evento debe ser posterior al inicio.';
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.type==='time'){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const inicio=vecino(input);if(inicio?.value&&value<=inicio.value)return 'La hora de fin debe ser posterior a la de inicio.';
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.type==='email'&&!input.validity.typeMismatch && input.maxLength>0&&value.length>input.maxLength)
    // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    return 'El correo supera la longitud permitida.';
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return '';
 }
  
// [BÁSICO] Función/método mostrar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function mostrar(input,mensaje){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let helper=notas.get(input);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!mensaje){input.setCustomValidity('');input.removeAttribute('aria-invalid');if(helper)helper.remove();notas.delete(input);return;}
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  input.setCustomValidity(mensaje);input.setAttribute('aria-invalid','true');
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!helper){helper=document.createElement('small');helper.className='sgae-error-campo';helper.setAttribute('role','alert');input.insertAdjacentElement('afterend',helper);notas.set(input,helper);}
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  helper.textContent=mensaje;
 }
  
// [BÁSICO] Función/método validar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
function validar(input,visible=false){
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  configurar(input);
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  input.setCustomValidity('');
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  let msg=error(input);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(!msg&&visible){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(input.validity.valueMissing)msg='Este campo es obligatorio.';
   else if(input.validity.typeMismatch)msg='Introduce un valor con el formato correcto.';
   else if(input.validity.patternMismatch)msg='El formato no coincide con el solicitado.';
   else if(input.validity.tooShort)msg='El valor es demasiado corto.';
   else if(input.validity.tooLong)msg='Superaste la longitud máxima.';
   else if(input.validity.rangeUnderflow||input.validity.rangeOverflow)msg='El número está fuera del rango permitido.';
   else if(input.validity.stepMismatch)msg=input.name==='creditos'&&input.step==='0.01'?'Escribe un número con hasta dos decimales.':'Escribe un número entero válido.';
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(visible)mostrar(input,msg);
  else {input.setCustomValidity(msg);if(!msg){input.removeAttribute('aria-invalid');const el=notas.get(input);if(el){el.remove();notas.delete(input);}}}
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return !msg;
 }
  
// [BÁSICO] Función/método decorar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function decorar(root=document){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(root.matches?.('input,textarea,select'))configurar(root);
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
  root.querySelectorAll?.('input,textarea,select').forEach(configurar);
 }
  
// [BÁSICO] Función/método limitarEdicion: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function limitarEdicion(e){
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const input=e.target;if(!(input instanceof HTMLInputElement)||e.isComposing)return;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  configurar(input);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const r=regla(input);if(!['entero','matricula','codigo','persona','telefono','usuario','usuario-admin'].includes(r))return;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!e.data||e.inputType?.startsWith('delete'))return;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(r==='persona'){if(!/^[\p{L}\p{M} .'-]+$/u.test(e.data))e.preventDefault();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(r==='telefono'){if(!TELEFONO.test(e.data))e.preventDefault();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(r==='usuario'||r==='usuario-admin'){if(!(r==='usuario-admin'?/^[A-Za-z0-9._@-]+$/:/^[A-Za-z0-9._-]+$/).test(e.data))e.preventDefault();return;}
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!/^\d+$/.test(e.data)){e.preventDefault();return;}
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const max=r==='entero'?Number(input.dataset.sgaeMaxDigitos||10):r==='codigo'?6:8;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(input.type==='number')return;  
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const selected=input.selectionEnd-input.selectionStart;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.value.length-selected+e.data.length>max)e.preventDefault();
 }
  
// [BÁSICO] Función/método limpiarNumerico: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function limpiarNumerico(input){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const r=regla(input);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(!['matricula','codigo','entero'].includes(r))return;
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const max=r==='entero'?Number(input.dataset.sgaeMaxDigitos||10):r==='codigo'?6:8;
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  if(input.type==='number'){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(!/^\d*$/.test(input.value))input.value='';
   else if(input.value.length>max)input.value=input.value.slice(0,max);
  }else{
   // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
   const limpio=input.value.replace(/\D/g,'').slice(0,max);
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
   if(limpio!==input.value)input.value=limpio;
  }
 }
  
// [BÁSICO] Función/método validarFormulario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function validarFormulario(form){
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  decorar(form);let first=null;
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  for(const input of form.querySelectorAll('input,textarea,select')){
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
   if(input.disabled||input.type==='hidden'||input.type==='button'||input.type==='submit'||(input.type==='checkbox'&&!input.required))continue;
   // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
   if(!validar(input,true)||!input.validity.valid){first??=input;}
  }
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  if(first){first.focus();first.reportValidity();return false;}
  // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
  return true;
 }
  
// [BÁSICO] Función/método iniciar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function iniciar(){
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const style=document.createElement('style');style.textContent=`
  .sgae-error-campo{display:block;color:#a91e2b;font-size:.78rem;line-height:1.35;margin-top:4px}
  input[aria-invalid="true"],textarea[aria-invalid="true"],select[aria-invalid="true"]{border-color:#b91c1c!important;box-shadow:0 0 0 2px rgba(185,28,28,.1)}
  input:focus-visible,textarea:focus-visible,select:focus-visible{outline-offset:2px}`;
  // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
  document.head.appendChild(style);decorar();
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
  document.addEventListener('beforeinput',limitarEdicion,true);
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue. [BÁSICO] Prepara un valor; se reutiliza en las instruccio…
  document.addEventListener('input',e=>{const i=e.target;if(!(i instanceof HTMLInputElement||i instanceof HTMLTextAreaElement))return;configurar(i);limpiarNumerico(i);validar(i,false);},true);
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines e…
  document.addEventListener('change',e=>{const i=e.target;if(i.matches?.('input,textarea,select'))validar(i,true);},true);
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines e…
  document.addEventListener('focusout',e=>{const i=e.target;if(i.matches?.('input,textarea,select'))validar(i,true);},true);
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  document.addEventListener('focusin',e=>{const i=e.target;if(i.matches?.('input,textarea,select')){configurar(i);if(i.type==='date'||i.type==='datetime-local')aplicarMinFecha(i);}},true);
  // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
  document.addEventListener('submit',e=>{if(!validarFormulario(e.target)){e.preventDefault();e.stopImmediatePropagation();}},true);
  // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const observer=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)decorar(n);});
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  observer.observe(document.body,{childList:true,subtree:true});
 }
 // [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
 window.SGAEValidacionCampos={iniciar,validarFormulario,validar,decorar,hoy,regla};
 // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar,{once:true});else iniciar();
})();
