/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/validacion-campos.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: validacion campos. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L98–103 | Función esClaveNueva | Comprueba una condición que otras funciones utilizan. | Entradas: input | llamadas: /^(reg-password2?|acc-new-password2?|forgot-new-password|user-password|f-clave2?|clave|confirmar|doc-pass|edit-contrasenaNueva)$/.test | controles/rutas:
 * L156–161 | Función fechaCampus | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: new Intl.DateTimeFormat('en-US',{timeZone:'America/Cancun',hourCycle:'h23', year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts, Object.fromEntries, partes.map | controles/rutas:
 * L164 | Función hoy | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: fechaCampus().slice, fechaCampus | controles/rutas:
 * L166 | Función horaAhora | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: fechaCampus | controles/rutas:
 * L171–177 | Función editando | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: input | llamadas: input.closest, form?.querySelector, input.id.startsWith, document.getElementById('editor-title')?.textContent?.startsWith, document.getElementById | controles/rutas: #per-id, Modificar, editor-title | Buscar también: src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/03-cargar-catalogos-persona-sql.html:22 (Botón); src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/03-cargar-catalogos-persona-sql.html:26 (Botón); src/main/resources/static/vistas/acceso/pestanas/plantillas/secciones/04-render-topbar.html:83 (Botón)
 * L173 | Control #per-id | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:1057 (HTML); src/main/resources/static/vistas/acceso/index.html:1057 (Campo); src/main/resources/static/vistas/acceso/js/secciones/03-cargar-catalogos-persona-sql.js:240 (Control)
 * L174 | Control editor-title | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/administracion/activacion.html:143 (Control); src/main/resources/static/vistas/administracion/activacion.html:143 (HTML); src/main/resources/static/vistas/administracion/js/secciones/04-open-relevo-form.js:72 (Uso en JS)
 * L182–196 | Función fechaNueva | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: input | llamadas: hoy, editando, ID_FECHAS_NUEVAS.has, input.id.startsWith, NOMBRES_FECHAS_NUEVAS.has, input.id.slice, document.getElementById | controles/rutas: editor-title | Buscar también: src/main/resources/static/vistas/administracion/activacion.html:143 (Control); src/main/resources/static/vistas/administracion/activacion.html:143 (HTML); src/main/resources/static/vistas/administracion/js/secciones/04-open-relevo-form.js:72 (Uso en JS)
 * L193 | Control editor-title | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/administracion/activacion.html:143 (Control); src/main/resources/static/vistas/administracion/activacion.html:143 (HTML); src/main/resources/static/vistas/administracion/js/secciones/04-open-relevo-form.js:72 (Uso en JS)
 * L200–212 | Función regla | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: input | llamadas: MATRICULAS.has, CODIGOS.has, input.getAttribute, NOMBRES.has, ['nombres','primerApellido','segundoApellido','nombreLegalEstudiante', 'primerApellidoLegalEstudiante','segundoApellidoLegalEstudiante','name','paterno','materno'].includes, /telefono/i.test, /^(profile-telefono)$/.test, ['usuario_login','reg-username','user-username'].includes, ['reg-username','user-username'].includes | controles/rutas:
 * L216–258 | Función configurar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: input | llamadas: configurados.has, configurados.add, regla, Number.isInteger, ['text','search','email','url','password','textarea'].includes, /(correo|email)/i.test, esClaveNueva, input.setAttribute, String, Number, Number.isFinite, Math.floor | controles/rutas:
 * L262–270 | Función aplicarMinFecha | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: input | llamadas: NOMBRES_FECHAS_HISTORICAS.has, horaAhora, hoy, fechaNueva, input.removeAttribute | controles/rutas:
 * L274–277 | Función vecino | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: input | llamadas: PARES_FECHAS.find, document.getElementById | controles/rutas:
 * L281–321 | Función error | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: input | llamadas: input.value.trim, regla, /^\d{8}$/.test, /^\d{6}$/.test, /^\d+$/.test, Number, PERSONA.test, value.match, /^\d{10}$/.test, CUENTA.test, /^[A-Za-z0-9._@-]{3,80}$/.test, esClaveNueva | controles/rutas:
 * L325–331 | Función mostrar | Prepara o actualiza lo que se muestra en pantalla. | Entradas: input, mensaje | llamadas: notas.get, input.setCustomValidity, input.removeAttribute, helper.remove, notas.delete, input.setAttribute, document.createElement, helper.setAttribute, input.insertAdjacentElement, notas.set | controles/rutas:
 * L335–354 | Función validar | Comprueba condiciones; no quite una condición sin revisar los casos rechazados. | Entradas: input, visible | llamadas: configurar, input.setCustomValidity, error, mostrar, input.removeAttribute, notas.get, el.remove, notas.delete | controles/rutas:
 * L358–361 | Función decorar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: root | llamadas: root.matches, configurar, root.querySelectorAll?.('input,textarea,select').forEach, root.querySelectorAll | controles/rutas: input,textarea,select
 * L365–379 | Función limitarEdicion | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: e | llamadas: configurar, regla, ['entero','matricula','codigo','persona','telefono','usuario','usuario-admin'].includes, e.inputType?.startsWith, /^[\p{L}\p{M} .'-]+$/u.test, e.preventDefault, TELEFONO.test, (r==='usuario-admin'?/^[A-Za-z0-9._@-]+$/:/^[A-Za-z0-9._-]+$/).test, /^\d+$/.test, Number | controles/rutas:
 * L383–394 | Función limpiarNumerico | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: input | llamadas: regla, ['matricula','codigo','entero'].includes, Number, /^\d*$/.test, input.value.slice, input.value.replace(/\D/g,'').slice, input.value.replace | controles/rutas:
 * L399–407 | Función validarFormulario | Comprueba condiciones; no quite una condición sin revisar los casos rechazados. | Entradas: form | llamadas: decorar, form.querySelectorAll, validar, first.focus, first.reportValidity | controles/rutas: input,textarea,select
 * L401 | Control input,textarea,select | Localiza este elemento en el documento HTML.
 * L411–425 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: document.createElement, document.head.appendChild, decorar, document.addEventListener, configurar, limpiarNumerico, validar, i.matches, aplicarMinFecha, validarFormulario, e.preventDefault, e.stopImmediatePropagation | controles/rutas: beforeinput, input, change, focusout, focusin, submit | Buscar también: src/main/resources/static/vistas/jefatura/pestanas/grupos/listado.html:22 (HTML); src/main/resources/static/vistas/jefatura/pestanas/horarios-lugares/listado.html:24 (HTML); src/main/resources/static/vistas/jefatura/pestanas/plantillas/catalogos-comunes/05-render-resource.html:68 (HTML)
 */

/* V20.28.8: las claves nuevas respetan el límite BCrypt de 72 bytes UTF-8; no es un límite de caracteres. */



/* SGAE V20.16 | REFERENCIAS ESPECÍFICAS DE validacion-campos.js
 * Archivo: src/main/resources/static/compartido/js/validacion-campos.js
 * HTML: src/main/resources/static/vistas/acceso/index.html
 * HTML: src/main/resources/static/vistas/administracion/index.html
 * HTML: src/main/resources/static/vistas/alumno/index.html
 * HTML: src/main/resources/static/vistas/docente/index.html
 * HTML: src/main/resources/static/vistas/jefatura/index.html
 * HTML: src/main/resources/static/vistas/recuperacion/index.html
 * HTML: src/main/resources/static/vistas/secretaria/index.html
 * Controller: src/main/java/sgae/modulos/actividades/ActividadController.java
 * Controller: src/main/java/sgae/modulos/administracion/AdministracionController.java
 * Controller: src/main/java/sgae/modulos/alumnos/EstudianteController.java
 * Controller: src/main/java/sgae/modulos/alumnos/PortalAlumnoController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AltaMasivaController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AuthController.java
 * Controller: src/main/java/sgae/modulos/autenticacion/AutorregistroController.java
 * Controller: src/main/java/sgae/modulos/catalogos/CatalogoController.java
 * Controller: src/main/java/sgae/modulos/constancias/ConstanciaHistoricaController.java
 * Controller: src/main/java/sgae/modulos/eventos/EventoAsistenciaController.java
 * Controller: src/main/java/sgae/modulos/inscripciones/InscripcionController.java
 * Controller: src/main/java/sgae/modulos/inventario/InventarioPrestamosController.java
 * Controller: src/main/java/sgae/modulos/inventario/SolicitudPrestamoDocenteController.java
 * Controller: src/main/java/sgae/modulos/jefatura/JefeDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/maestros/MaestroController.java
 * Controller: src/main/java/sgae/modulos/matriculas/NoControlController.java
 * Controller: src/main/java/sgae/modulos/notificaciones/NotificacionController.java
 * Controller: src/main/java/sgae/modulos/recuperacion/RecuperacionController.java
 * Controller: src/main/java/sgae/modulos/reportes/ReporteDepartamentoController.java
 * Controller: src/main/java/sgae/modulos/secretaria/SecretariaController.java
 * Controller: src/main/java/sgae/modulos/usuarios/UsuarioController.java
 * CSS: /compartido/css/panel.css
 * CSS: /vistas/acceso/css/style.css
 * CSS: /vistas/administracion/css/estilos-locales.css
 * CSS: /vistas/alumno/css/estilos-locales.css
 * CSS: /vistas/alumno/css/portal.css
 * CSS: /vistas/docente/css/estilos-locales.css
 * CSS: /vistas/docente/css/portal.css
 * CSS: /vistas/jefatura/css/vistas.css
 * CSS: /vistas/recuperacion/css/estilos-locales.css
 * CSS: /vistas/secretaria/css/estilos-locales.css
 * CSS: /vistas/secretaria/css/secretaria.css
 * La relación controller-vista es funcional; no hay acceso SQL directamente desde JS.
 */

/* SGAE V20.3.6 — Reglas de entrada comunes. No reemplaza las comprobaciones de Java/SQL.
 * No aplica a filtros de búsqueda, IDs internos ni nombres de disciplinas.
 * Una fecha histórica legítima puede editarse; una fecha de creación futura no debe ser pasada.
 */
(()=>{'use strict';
 const configurados = new WeakSet();
 const notas = new WeakMap();
 const PERSONA = /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;
 const CUENTA = /^[A-Za-z0-9._-]{3,80}$/;
 const TELEFONO = /^[+0-9 ()-]+$/;
 const MATRICULAS = new Set(['reg-nc','user-nc','stu-nc','nc','edit-numero_control']);
 // UI13.1: los OTP de seis dígitos son texto numérico, no direcciones de correo.
 const CODIGOS = new Set(['forgot-code','sgae-correo-codigo','autore-codigo','mis-datos-codigo']);
  
// GUÍA: Comprobación de es clave nueva. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: input.
function esClaveNueva(input){
  const id=input.id||'',name=input.name||'';
  return (input.type==='password'||input.dataset?.sgaePassword==='true') && (input.autocomplete==='new-password'||
   /^(reg-password2?|acc-new-password2?|forgot-new-password|user-password|f-clave2?|clave|confirmar|doc-pass|edit-contrasenaNueva)$/.test(id)||
   name==='nueva'||name==='contrasenaNueva');
 }
 const NOMBRES = new Set(['reg-name','reg-paterno','reg-materno','stu-name','stu-paterno','stu-materno',
   'user-name','acc-name','name','paterno','materno','profile-nombres','profile-paterno',
   'profile-materno','edit-nombreLegalEstudiante','edit-primerApellidoLegalEstudiante',
   'edit-segundoApellidoLegalEstudiante','edit-nombres','edit-primerApellido','edit-segundoApellido']);
 const LONGITUDES = {
  'reg-name':100,'reg-paterno':80,'reg-materno':80,'reg-email':180,'reg-username':80,
  'reg-password':128,'reg-password2':128,'login-user':80,'login-password':128,
  'user-name':160,'user-email':180,'user-username':80,'user-password':128,
  'acc-name':160,'acc-email':180,'acc-new-password':128,'acc-new-password2':128,
  'forgot-user':80,'forgot-new-password':128,'cal-enroll-start':null,
  'task-name':150,'inv-name':150,'evt-title':150,'evt-location':100,
  'evt-time':50,'evt-description':500,'media-album':500,'act-teacher':150,
  'act-group':80,'act-location':100,'act-schedule':150,
  'stu-name':100,'stu-paterno':80,'stu-materno':80,
  'name':100,'paterno':80,'materno':80,'drop-note':200,'movement-note':120,
  'profile-nombres':100,'profile-paterno':80,'profile-materno':80,
  'profile-correo':180,'profile-telefono':30,'sec-student-search':120,
  'buscar-oferta':120,'users-search':150,'catalog-search':150,'student-search':150,
  'log-search':150,'search-rows':150,'ctrl-search':120,
  'evt-time':50,'f-usuario':80
 };
 const LONGITUDES_NOMBRE = {
  numero_empleado:30,titulo:30,nombres:100,primerApellido:80,segundoApellido:80,
  nombreLegalEstudiante:100,primerApellidoLegalEstudiante:80,segundoApellidoLegalEstudiante:80,
  usuario_login:80,numero_control:8,nombre_actividad:120,nombre_grupo:80,
  nombre_periodo:80,nombre_turno:40,nombre_categoria:100,nombre_lugar:100,
  nombre_criterio:150,nombre_evaluable:150,nombre_evento:150,nombre_articulo:150,
  correoEstudiante:180,correoInstitucionalEmpleado:180,telefonoEstudiante:30,
  telefonoEmpleado:30,telefono:30,folio:60,horario_texto:150,
  descripcion:500,descripcion_actividad:500,observaciones:500,motivo:500
 };
 const RANGOS_NOMBRE = {
  semestre_estudiante:[1,12],semestre_actual:[1,12],calificacion:[0,100],
  calificacion_final:[0,100],ponderacion:[0,100],creditos:[0,100],
  creditos_otorgados:[0,100],cupo_maximo:[1,5000],cupo_liberado:[0,5000],capacidad:[0,5000],
  cantidad:[1,1000000],existencia_inicial:[0,1000000],punto_reorden:[0,1000000],
  horas_por_dia:[1,8],faltas_manual:[0,1000]
 };
 const ID_FECHAS_NUEVAS = new Set(['per-start','per-end','act-close-date','evt-start','evt-end']);
 const NOMBRES_FECHAS_NUEVAS = new Set(['fecha_inicio','fecha_fin','fecha_cierre_inscripcion',
    'fecha_limite_cambios','fecha_limite_calificaciones','fecha_entrega']);
 // Estos campos describen hechos ya sucedidos. Admiten historial, pero no futuro.
 const NOMBRES_FECHAS_HISTORICAS = new Set(['fecha_clase','fecha_terminacion']);
 const RANGOS = {'inv-qty':[1,1000000],'movement-qty':[1,1000000],'act-capacity':[1,5000],
   'loan-qty':[1,1000000],'edit-semestre_estudiante':[1,12]};
 const PARES_FECHAS = [['per-start','per-end'],['evt-start','evt-end'],
   ['cal-enroll-start','cal-enroll-end'],['cal-grades-start','cal-grades-end'],
   ['tur-start','tur-end'],['l-desde','l-hasta'],['edit-hora_inicio','edit-hora_fin'],
   ['edit-fecha_inicio','edit-fecha_fin']];
 // La fecha institucional no depende de que el equipo del usuario esté en otra zona horaria.
  
// GUÍA: Auxiliar de fecha campus: revisar la transformación de entradas y el resultado utilizado por el módulo.
function fechaCampus(){
  const partes=new Intl.DateTimeFormat('en-US',{timeZone:'America/Cancun',hourCycle:'h23',
   year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date());
  const x=Object.fromEntries(partes.map(p=>[p.type,p.value]));
  return `${x.year}-${x.month}-${x.day}T${x.hour}:${x.minute}`;
 }
  
// GUÍA: Auxiliar de hoy: revisar la transformación de entradas y el resultado utilizado por el módulo.
function hoy(){return fechaCampus().slice(0,10);}
  
function horaAhora(){return fechaCampus();}
  
// GUÍA: Auxiliar de editando: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: form, #per-id, editor-title.
// Entradas: input.
function editando(input){
  const form=input.closest('form');
  if(form?.querySelector('#per-id')?.value)return true;
  if(input.id.startsWith('edit-')&&document.getElementById('editor-title')?.textContent?.startsWith('Modificar'))return true;
  // Formularios expresamente destinados a rectificación y consulta de expedientes históricos.
  return input.dataset.sgaeHistorico==='true';
 }
  
// GUÍA: Auxiliar de fecha nueva: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Busca elementos: editor-title.
// Entradas: input.
function fechaNueva(input){
  // UI13.3: plazos de Periodos escolares. Un valor pasado ya guardado puede
  // conservarse, pero cualquier nueva asignación debe ser de hoy en adelante.
  if(input.dataset.sgaePeriodoPlazo==='true'){
   const original=input.dataset.sgaeFechaOriginal;
   return !(original && original<hoy() && input.value===original);
  }
  if(input.dataset.futureDate==='true')return !editando(input);
  if(ID_FECHAS_NUEVAS.has(input.id))return !editando(input);
  if(input.id.startsWith('edit-')&&NOMBRES_FECHAS_NUEVAS.has(input.name||input.id.slice(5))){
   // Los IDs edit- se generan desde el catálogo de Jefatura; no depende de la URL.
   return !!document.getElementById('editor-title')&&!editando(input);
  }
  return false;
 }
  
// GUÍA: Auxiliar de regla: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: input.
function regla(input){
  const id=input.id||'', name=input.name||'';
  if(MATRICULAS.has(id)||name==='numero_control'||name==='nc')return 'matricula';
  if(CODIGOS.has(id)||(input.getAttribute('pattern')==='[0-9]{6}'&&input.maxLength===6))return 'codigo';
  if(input.type==='number' && (input.step==='1'||input.step===''||input.step==='any'))return 'entero';
  if(input.dataset.sgaeEntero==='true')return 'entero';
  if(NOMBRES.has(id) || ['nombres','primerApellido','segundoApellido','nombreLegalEstudiante',
      'primerApellidoLegalEstudiante','segundoApellidoLegalEstudiante','name','paterno','materno'].includes(name))return 'persona';
  if(/telefono/i.test(name)||/^(profile-telefono)$/.test(id))return 'telefono';
  if(['usuario_login','reg-username','user-username'].includes(name)||['reg-username','user-username'].includes(id))return 'usuario';
  if(id==='f-usuario')return 'usuario-admin';
  return '';
 }
  
// GUÍA: Auxiliar de configurar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: input.
function configurar(input){
  if(configurados.has(input)||input.disabled||input.type==='hidden')return;
  configurados.add(input);
  const id=input.id||'',name=input.name||'',r=regla(input);
  const limit=LONGITUDES[id]??LONGITUDES_NOMBRE[name];
  if(Number.isInteger(limit)&&['text','search','email','url','password','textarea'].includes(input.type)){
   if(!input.maxLength||input.maxLength<0||input.maxLength>limit)input.maxLength=limit;
  }
  // El tipo explícito de un código tiene prioridad sobre la inferencia por nombre.
  if(!r&&input.type==='text'&&/(correo|email)/i.test(id+' '+name))input.type='email';
  if(input.type==='password'&&(input.maxLength<0||input.maxLength>128))input.maxLength=128;
  if(esClaveNueva(input)&&input.minLength<10)input.minLength=10;
  if(id==='evt-time')input.title='Horario de 24 horas, por ejemplo 10:00-14:00h';
  if(input.type==='email'){if(input.maxLength<0)input.maxLength=180;input.autocomplete=input.autocomplete||'email';}
  if(r==='matricula'||r==='codigo'){
   input.type='text';input.inputMode='numeric';
   input.maxLength=r==='matricula'?8:6;
   input.setAttribute('pattern',r==='matricula'?'[0-9]{8}':'[0-9]{6}');
   input.title=r==='matricula'?'La matrícula debe tener exactamente 8 dígitos':'El código debe tener exactamente 6 dígitos';
   input.dataset.sgaeSoloDigitos='true';
  } else if(r==='entero'){
   input.inputMode='numeric';input.step='1';
   const range=RANGOS[id]??RANGOS_NOMBRE[name];if(range){input.min=String(range[0]);input.max=String(range[1]);}
   const max=Number(input.max);
   input.dataset.sgaeMaxDigitos=Number.isFinite(max)&&max>0?String(Math.floor(max)).length:'10';
   input.dataset.sgaeEntero='true';
  } else if(r==='persona'){
   input.autocomplete=input.autocomplete||'name';
  } else if(r==='telefono'){
   input.type='tel';input.inputMode='numeric';if(input.maxLength<0||input.maxLength>10)input.maxLength=10;
   input.title='Exactamente 10 dígitos, solo números.';
  } else if(r==='usuario'||r==='usuario-admin'){
   input.maxLength=80;input.minLength=3;input.setAttribute('pattern',r==='usuario-admin'?'[A-Za-z0-9._@\\-]{3,80}':'[A-Za-z0-9._\\-]{3,80}');
   input.title='De 3 a 80 caracteres; solo letras, números, punto, guion y guion bajo.';
  }
  if(input.type==='date'||input.type==='datetime-local'){
   aplicarMinFecha(input);
   if(NOMBRES_FECHAS_HISTORICAS.has(name)){
    input.max=input.type==='datetime-local'?horaAhora():hoy();
    input.dataset.sgaeMaxHistorico='true';
   }
  }
 }
  
// GUÍA: Auxiliar de aplicar min fecha: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: input.
function aplicarMinFecha(input){
  if(NOMBRES_FECHAS_HISTORICAS.has(input.name)){
   input.max=input.type==='datetime-local'?horaAhora():hoy();
  }
  if(!fechaNueva(input)){if(input.dataset.sgaeMinAuto){input.removeAttribute('min');delete input.dataset.sgaeMinAuto;}return;}
  const m=input.type==='datetime-local'?horaAhora():hoy();
  // Una fecha mínima establecida por el formulario se respeta si es posterior.
  if(!input.min||input.dataset.sgaeMinAuto||input.min<m){input.min=m;input.dataset.sgaeMinAuto='true';}
 }
  
// GUÍA: Auxiliar de vecino: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: input.
function vecino(input){
  const par=PARES_FECHAS.find(p=>p[1]===input.id);
  return par?document.getElementById(par[0]):null;
 }
  
// GUÍA: Auxiliar de error: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: input.
function error(input){
  const value=input.value.trim();if(!value)return '';
  const r=regla(input);
  if(r==='matricula'&&!/^\d{8}$/.test(value))return 'La matrícula debe contener exactamente 8 dígitos, sin letras ni espacios.';
  if(r==='codigo'&&!/^\d{6}$/.test(value))return 'El código debe tener exactamente 6 dígitos.';
  if(r==='entero'){
   if(!/^\d+$/.test(value))return 'Este campo solo admite números enteros, sin letras, signos ni decimales.';
   if(value.length>Number(input.dataset.sgaeMaxDigitos||10))return 'Se superó la longitud máxima de este número.';
   if(input.min!==''&&Number(value)<Number(input.min))return 'El valor mínimo permitido es '+input.min+'.';
   if(input.max!==''&&Number(value)>Number(input.max))return 'El valor máximo permitido es '+input.max+'.';
  }
  if(r==='persona'&&!PERSONA.test(value))return 'Escribe solo letras, espacios, acentos, puntos, apóstrofos o guiones.';
  if(r==='telefono'){
   const digs=(value.match(/\d/g)||[]).length;
   if(!/^\d{10}$/.test(value))return 'Introduce exactamente 10 dígitos, sin letras ni separadores.';
  }
  if(r==='usuario'&&!CUENTA.test(value))return 'Usuario: de 3 a 80 caracteres, solo letras, números, puntos, guiones o guiones bajos.';
  if(r==='usuario-admin'&&!/^[A-Za-z0-9._@-]{3,80}$/.test(value))return 'Usuario administrador: de 3 a 80 caracteres, se admite también @.';
  if(esClaveNueva(input) && (value.length<10 || new TextEncoder().encode(value).length>72 || !/[A-Za-z]/.test(value) || !/[0-9]/.test(value)))
   return 'La contraseña nueva requiere de 10 caracteres como mínimo y máximo 72 bytes UTF-8, al menos una letra y un número.';
  if(input.id==='evt-time'){
   const m=value.match(/^(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})h?$/i);
   if(!m || +m[1]>23 || +m[2]>59 || +m[3]>23 || +m[4]>59 || (+m[3]*60 + +m[4])<=(+m[1]*60 + +m[2]))
     return 'Horario inválido. Usa 10:00-14:00h y termina después del inicio.';
  }
  if(input.type==='date'||input.type==='datetime-local'){
   aplicarMinFecha(input);
   if(fechaNueva(input)&&input.min&&value<input.min)return 'Para un registro nuevo, la fecha no puede ser anterior a la actual.';
   if(NOMBRES_FECHAS_HISTORICAS.has(input.name) && value>(input.type==='datetime-local'?horaAhora():hoy()))
    return 'Esta fecha registra un hecho realizado y no puede ser futura.';
   const inicio=vecino(input);
   if(inicio?.value && value<inicio.value)return 'La fecha de término no puede ser anterior al inicio.';
   if(inicio?.value&&input.id==='edit-fecha_fin'&&input.type==='datetime-local'&&value<=inicio.value)return 'La finalización del evento debe ser posterior al inicio.';
  }
  if(input.type==='time'){
   const inicio=vecino(input);if(inicio?.value&&value<=inicio.value)return 'La hora de fin debe ser posterior a la de inicio.';
  }
  if(input.type==='email'&&!input.validity.typeMismatch && input.maxLength>0&&value.length>input.maxLength)
    return 'El correo supera la longitud permitida.';
  return '';
 }
  
// GUÍA: Prepara la presentación de mostrar. Los cambios visuales deben respetar identificadores y datos recibidos.
// Entradas: input, mensaje.
function mostrar(input,mensaje){
  let helper=notas.get(input);
  if(!mensaje){input.setCustomValidity('');input.removeAttribute('aria-invalid');if(helper)helper.remove();notas.delete(input);return;}
  input.setCustomValidity(mensaje);input.setAttribute('aria-invalid','true');
  if(!helper){helper=document.createElement('small');helper.className='sgae-error-campo';helper.setAttribute('role','alert');input.insertAdjacentElement('afterend',helper);notas.set(input,helper);}
  helper.textContent=mensaje;
 }
  
// GUÍA: Comprobación de validar. Revisar qué condición permite o impide continuar antes de modificarla.
// Entradas: input, visible=false.
function validar(input,visible=false){
  configurar(input);
  // Eliminar la validez personalizada anterior ANTES de leer validity; de
  // lo contrario un error corregido puede seguir invalidando el control.
  input.setCustomValidity('');
  let msg=error(input);
  if(!msg&&visible){
   if(input.validity.valueMissing)msg='Este campo es obligatorio.';
   else if(input.validity.typeMismatch)msg='Introduce un valor con el formato correcto.';
   else if(input.validity.patternMismatch)msg='El formato no coincide con el solicitado.';
   else if(input.validity.tooShort)msg='El valor es demasiado corto.';
   else if(input.validity.tooLong)msg='Superaste la longitud máxima.';
   else if(input.validity.rangeUnderflow||input.validity.rangeOverflow)msg='El número está fuera del rango permitido.';
   // UI13.14: mensaje específico para el crédito decimal del catálogo.
   else if(input.validity.stepMismatch)msg=input.name==='creditos'&&input.step==='0.01'?'Escribe un número con hasta dos decimales.':'Escribe un número entero válido.';
  }
  if(visible)mostrar(input,msg);
  else {input.setCustomValidity(msg);if(!msg){input.removeAttribute('aria-invalid');const el=notas.get(input);if(el){el.remove();notas.delete(input);}}}
  return !msg;
 }
  
// GUÍA: Auxiliar de decorar: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: root=document.
function decorar(root=document){
  if(root.matches?.('input,textarea,select'))configurar(root);
  root.querySelectorAll?.('input,textarea,select').forEach(configurar);
 }
  
// GUÍA: Auxiliar de limitar edicion: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: e.
function limitarEdicion(e){
  const input=e.target;if(!(input instanceof HTMLInputElement)||e.isComposing)return;
  configurar(input);
  const r=regla(input);if(!['entero','matricula','codigo','persona','telefono','usuario','usuario-admin'].includes(r))return;
  if(!e.data||e.inputType?.startsWith('delete'))return;
  if(r==='persona'){if(!/^[\p{L}\p{M} .'-]+$/u.test(e.data))e.preventDefault();return;}
  if(r==='telefono'){if(!TELEFONO.test(e.data))e.preventDefault();return;}
  if(r==='usuario'||r==='usuario-admin'){if(!(r==='usuario-admin'?/^[A-Za-z0-9._@-]+$/:/^[A-Za-z0-9._-]+$/).test(e.data))e.preventDefault();return;}
  if(!/^\d+$/.test(e.data)){e.preventDefault();return;}
  const max=r==='entero'?Number(input.dataset.sgaeMaxDigitos||10):r==='codigo'?6:8;
  // selectionStart no existe para input number: la longitud real se valida después de introducir.
  if(input.type==='number')return; // Los number no exponen la selección; se limita en input.
  const selected=input.selectionEnd-input.selectionStart;
  if(input.value.length-selected+e.data.length>max)e.preventDefault();
 }
  
// GUÍA: Auxiliar de limpiar numerico: revisar la transformación de entradas y el resultado utilizado por el módulo.
// Entradas: input.
function limpiarNumerico(input){
  const r=regla(input);
  if(!['matricula','codigo','entero'].includes(r))return;
  const max=r==='entero'?Number(input.dataset.sgaeMaxDigitos||10):r==='codigo'?6:8;
  if(input.type==='number'){
   if(!/^\d*$/.test(input.value))input.value='';
   else if(input.value.length>max)input.value=input.value.slice(0,max);
  }else{
   const limpio=input.value.replace(/\D/g,'').slice(0,max);
   if(limpio!==input.value)input.value=limpio;
  }
 }
  
// GUÍA: Comprobación de validar formulario. Revisar qué condición permite o impide continuar antes de modificarla.
// Busca elementos: input,textarea,select.
// Entradas: form.
function validarFormulario(form){
  decorar(form);let first=null;
  for(const input of form.querySelectorAll('input,textarea,select')){
   if(input.disabled||input.type==='hidden'||input.type==='button'||input.type==='submit'||(input.type==='checkbox'&&!input.required))continue;
   if(!validar(input,true)||!input.validity.valid){first??=input;}
  }
  if(first){first.focus();first.reportValidity();return false;}
  return true;
 }
  
// GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
// Conecta eventos del navegador con acciones.
function iniciar(){
  const style=document.createElement('style');style.textContent=`
  .sgae-error-campo{display:block;color:#a91e2b;font-size:.78rem;line-height:1.35;margin-top:4px}
  input[aria-invalid="true"],textarea[aria-invalid="true"],select[aria-invalid="true"]{border-color:#b91c1c!important;box-shadow:0 0 0 2px rgba(185,28,28,.1)}
  input:focus-visible,textarea:focus-visible,select:focus-visible{outline-offset:2px}`;
  document.head.appendChild(style);decorar();
  document.addEventListener('beforeinput',limitarEdicion,true);
  document.addEventListener('input',e=>{const i=e.target;if(!(i instanceof HTMLInputElement||i instanceof HTMLTextAreaElement))return;configurar(i);limpiarNumerico(i);validar(i,false);},true);
  document.addEventListener('change',e=>{const i=e.target;if(i.matches?.('input,textarea,select'))validar(i,true);},true);
  document.addEventListener('focusout',e=>{const i=e.target;if(i.matches?.('input,textarea,select'))validar(i,true);},true);
  document.addEventListener('focusin',e=>{const i=e.target;if(i.matches?.('input,textarea,select')){configurar(i);if(i.type==='date'||i.type==='datetime-local')aplicarMinFecha(i);}},true);
  document.addEventListener('submit',e=>{if(!validarFormulario(e.target)){e.preventDefault();e.stopImmediatePropagation();}},true);
  const observer=new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)decorar(n);});
  observer.observe(document.body,{childList:true,subtree:true});
 }
 window.SGAEValidacionCampos={iniciar,validarFormulario,validar,decorar,hoy,regla};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar,{once:true});else iniciar();
})();
