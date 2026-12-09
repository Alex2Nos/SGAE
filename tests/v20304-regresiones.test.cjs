/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20304 regresiones.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20304-regresiones.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: read, asistenciaPct, asistenciaEnRevision.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const j='src/main/java/sgcc/',w='src/main/resources/static/';const read=p=>fs.readFileSync(p,'utf8');
test('C05: la vista no utiliza una nota arbitraria cuando hay duplicados',()=>{
 const s=read(w+'vistas/docente/js/pestanas/calificaciones.js');const fn=s.slice(s.indexOf('function calcular(id)'),s.indexOf('/** Fecha límite'));
 const estado={rubrica:[{id_rubrica:1,ponderacion:100,tipo_criterio:'actividades'}],evaluables:[{id_rubrica:1,id_evaluable:3}],notas:[{id_evaluable:3,id_inscripcion:2,calificacion:90},{id_evaluable:3,id_inscripcion:2,calificacion:70}]};
 const ctx=vm.createContext({estado,asistenciaPct:()=>100,asistenciaEnRevision:()=>false});vm.runInContext(fn,ctx);assert.equal(ctx.calcular(2),null);estado.notas.pop();assert.equal(ctx.calcular(2),90);
});
test('C01-C04: validación previa, pertenencia, peso persistido y evaluables activos',()=>{const m=read(j+'modulos/maestros/MaestroService.java');assert.match(m,/RubricaEntrada\.validar\(criterios\)/);assert.match(m,/!existentes\.containsKey\(c\.id\(\)\)/);assert.match(m,/peso\.compareTo\(java\.math\.BigDecimal\.valueOf\(100\)\)/);assert.match(m,/Un criterio con evaluables o notas/);assert.match(m,/ae\.evaluable_activa=1 AND r\.rubrica_activa=1/);});
test('C06-C07: validación administrativa de estado y fecha de asistencia',()=>{const s=read(j+'modulos/jefatura/JefeDepartamentoService.java');assert.match(s,/La fecha de asistencia no pertenece al grupo o periodo/);assert.match(s,/Ya existe asistencia para esa inscripción y fecha/);assert.match(s,/estado_inscripcion IN\(N'Inscrito',N'Activo'\)/);assert.match(s,/bloquearExpedienteAcademico\(ins\)/);});
test('C08-C09: alta excepcional requiere publicación y semestre institucional',()=>{const s=read(j+'modulos/inscripciones/InscripcionService.java').split('public ResponseEntity<?> inscribirExcepcional')[1];assert.match(s,/a\.estado_publicacion=N'Publicado'/);assert.match(s,/semestre_actual,id_carrera,id_turno/);assert.match(s,/id_usuario_registro,semestre_estudiante/);assert.match(s,/uid\(session\), semestre/);});
test('C11-C12: horas declaradas y retiro de escrituras legadas de texto libre',()=>{const a=read(j+'modulos/actividades/ActividadService.java');assert.doesNotMatch(a,/INSERT INTO dbo\.lugar|INSERT INTO dbo\.grupo/);assert.match(a,/Usa Jefatura > Actividades y Grupos y cupos/);assert.match(read(j+'modulos/actividades/OfertaGestionService.java'),/HorarioSemanal\.validarHorasPorDia/);});
test('C13-C14: bloqueos de grupo y reloj institucional, contratos no prueba de concurrencia',()=>{const m=read(j+'modulos/maestros/MaestroService.java');assert.ok((m.match(/bloquearGrupoAcademico\(idGrupo\)/g)||[]).length>=4);assert.match(m,/CAST\(fecha_limite_calificaciones AS date\) < \?/);assert.match(m,/ZoneId\.of\("America\/Cancun"\)/);});
