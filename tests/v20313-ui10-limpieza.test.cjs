/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui10 limpieza.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui10-limpieza.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const j='src/main/java/sgcc/modulos/jefatura/';const s=fs.readFileSync(j+'JefeDepartamentoService.java','utf8');const c=fs.readFileSync(j+'JefeDepartamentoController.java','utf8');
const baja=s.slice(s.indexOf('// UI11: la baja pertenece'),s.indexOf('public ResponseEntity<?> vista('));
test('UI11 sustituye UI10: baja lógica, no borrado, autorización y ámbito',()=>{assert.match(baja,/filasEstudiantesGrupo\(id,false,true\)/);assert.match(baja,/permitidas.keySet\(\).containsAll\(body.ids\(\)\)/);assert.match(baja,/UPDATE dbo.inscripcion SET estado_inscripcion=N'Cancelada',motivo_baja=\? WHERE id_inscripcion=\? AND id_grupo=\?/);assert.match(baja,/recontarGrupo\(id\)/);assert.match(baja,/audit\(s,"BAJA_INSCRIPCION"/);assert.doesNotMatch(baja,/DELETE FROM/);assert.match(c,/status\(410\)/);assert.match(c,/@PutMapping\("\/grupos\/\{id\}\/bajas"\)/);assert.match(baja,/if\(!jefe\(s\)\)return forbidden\(\)/);});
test('UI11 protege evidencia, periodo vigente, estados y motivo',()=>{for(const t of ['asistencia','calificacion','calificacion_tarea','evaluacion_departamento','validacion_departamento','sgcc_credito_evidencia','constancia','solicitud_cambio','registro_abandono','sgcc_revision_constancia_historica'])assert.ok(baja.includes('dbo.'+t));assert.match(baja,/p.periodo_actual<>1 OR p.periodo_activo<>1/);assert.match(baja,/"DAR DE BAJA".equals/);assert.match(baja,/body.motivo\(\).trim\(\).length\(\)>300/);assert.match(baja,/invalidoConRollback/);});
