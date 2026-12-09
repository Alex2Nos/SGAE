/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui3 regresiones.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui3-regresiones.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: r.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const r=p=>fs.readFileSync(p,'utf8'),j='src/main/java/sgcc/',s='src/main/resources/static/';
const contexto=vm.createContext({window:{}});vm.runInContext(r(s+'vistas/jefatura/js/grupos/grupos-horarios.js'),contexto);const horario=contexto.window.HorarioGrupo;
test('UI3: horario ambiguo Lun-Mie exige confirmación y ofrece ambas opciones sin elegir',()=>{
 const original='Lun-Mie 13:00- 16:00';assert.equal(horario.interpretar(original),null);
 const opciones=horario.opcionesLegadas(original);assert.equal(opciones.length,2);assert.equal(opciones[0].horario,'Lun 13:00-16:00; Mié 13:00-16:00');assert.equal(opciones[1].horario,'Lun 13:00-16:00; Mar 13:00-16:00; Mié 13:00-16:00');
 assert.equal(horario.interpretar(opciones[0].horario).size,2);assert.equal(horario.interpretar(opciones[1].horario).size,3);
});
test('UI3: horarios completos, listas explícitas y horas inválidas',()=>{assert.equal(horario.interpretar('Lunes y Miércoles 7:00–9:00').size,2);assert.equal(horario.interpretar('Lun 16:00-13:00'),null);assert.equal(horario.interpretar('Lun 13:00-16:00; Lun 17:00-18:00'),null);});
test('UI3: admisión por padrón limitada al acceso ordinario, selectivo pendiente, auditoría sin actor ficticio',()=>{let c=r(j+'modulos/inscripciones/InscripcionService.java');assert.match(c,/provisional && "Extraescolar"\.equals\(dg\.get\("tipo_grupo"\)\)/);assert.match(c,/admisionAutomatica \? "Validada" : "Pendiente"/);assert.match(c,/ADMISION_PADRON_AUTOMATICA/);assert.match(c,/"Selectivo"\.equals\(String\.valueOf\(dg\.get\("tipo_grupo"\)\)\)\s*\? "Pendiente" : "Inscrito"/);});
test('UI3: dictamen selectivo con transición y dictamen pendiente único resoluble',()=>{let c=r(j+'modulos/jefatura/JefeDepartamentoService.java');assert.match(c,/WHEN \?=N'Validada' AND estado_inscripcion=N'Pendiente'.*THEN N'Inscrito'/);assert.match(c,/RESOLVER_DICTAMEN_PENDIENTE/);assert.match(c,/g\.tipo_grupo=N'Selectivo'/);});
test('UI3: listado recibe cupos liberados y tipo de grupo reales',()=>{assert.match(r(j+'modulos/reportes/ReporteDepartamentoService.java'),/g\.cupo_maximo, g\.cupo_liberado/);assert.match(r(s+'vistas/jefatura/js/grupos/grupos-lista.js'),/g\.tipo_grupo\|\|'Tipo por revisar'/);});
test('UI3: etiquetas distintas para estado de inscripción, admisión y revisión de nota',()=>{let c=r(s+'vistas/jefatura/js/catalogos-comunes/05-render-resource.js');assert.match(c,/return 'Inscripción'/);assert.match(c,/return 'Admisión'/);assert.match(c,/return 'Revisión de calificación'/);});
test('UI3: regularización limitada a nuevo ingreso, sin borrado ni acreditación',()=>{let c=r('database/37_SGCC_DB_V20_30_13_UI3_REGULARIZAR_ADMISION.sql');assert.match(c,/i\.via_inscripcion=N'Nuevo ingreso presencial'/);assert.match(c,/g\.tipo_grupo=N'Extraescolar'/);assert.match(c,/a\.habilitado=1/);assert.match(c,/i\.estado_admision=N'Pendiente'/);assert.match(c,/NOT EXISTS\(SELECT 1 FROM dbo\.validacion_departamento/);assert.doesNotMatch(c,/\bDELETE\s+FROM|\bDROP\s+TABLE|SET\s+estado_inscripcion/i);});
test('UI3: la ruta excepcional antigua no crea cuentas de primer semestre ni invitaciones anticipadas',()=>{const c=r(j+'modulos/inscripciones/InscripcionService.java').split('public ResponseEntity<?> inscribirExcepcional')[1];assert.match(c,/id_usuario"\)==null && semestre==1/);assert.match(c,/credenciales\.emitir\(idEst,uid\(session\)\)/);assert.doesNotMatch(c,/invitaciones\.preparar/);});
