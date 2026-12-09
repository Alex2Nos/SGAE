/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui4 periodos.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui4-periodos.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: r.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const r=p=>fs.readFileSync(p,'utf8'),j='src/main/java/sgcc/modulos/jefatura/',s='src/main/resources/static/vistas/jefatura/js/';
test('UI4: plazos de grupo solo lectura y periodo editable',()=>{const c=r(j+'JefeDepartamentoCatalogo.java');const g=c.split('spec("grupos",')[1].split('agregar(m,spec("periodos",')[0];assert.match(g,/ro\("fecha_cierre_inscripcion"/);assert.match(g,/ro\("fecha_limite_calificaciones"/);assert.doesNotMatch(c.split('agregar(m,spec("periodos",')[1],/f\("cupo_liberado_inicial"/);});
test('UI4: alta hereda plazos; UI6 cupo por grupo',()=>{const c=r(j+'JefeDepartamentoService.java');assert.match(c,/cierre=p.get\("fecha_cierre_inscripcion"\);calif=p.get\("fecha_limite_calificaciones"\)/);assert.match(c,/vals.put\("cupo_liberado",max.intValue\(\)\)/);assert.match(c,/if\(creating && !vals.containsKey\("cupo_liberado"\)/);});
test('UI4: fechas sincronizadas solo al modificar plazos en periodo vigente',()=>{const c=r(j+'JefeDepartamentoService.java');assert.match(c,/UPDATE g SET fecha_cierre_inscripcion=.*p.periodo_actual=1 AND p.periodo_activo=1/);assert.match(c,/UPDATE g SET fecha_limite_calificaciones=.*g.estado_grupo IN\(N'Activo',N'Planeacion'\)/);assert.match(c,/plazosPrevios/);});
test('UI4: formulario separado de cupos y lugares internos',()=>{const c=r(s+'catalogos-comunes/08-open-form.js');assert.match(c,/preset.soloCupos===true/);assert.match(c,/key==='grupos' && f.name==='cupo_liberado'/);assert.match(c,/por-ambito\?ambito=Interno/);assert.match(r(s+'grupos/grupos-lista.js'),/case 'cupos':await openForm\('grupos',id,\{soloCupos:true\}\)/);assert.match(r(s+'formularios-comunes/10-render-inscripcion-form.js'),/key==='grupos'&&el\('edit-horario_texto'\)/);});
test('UI4: SQL aditivo y health verifica nuevas columnas',()=>{const c=r('database/38_SGCC_DB_V20_30_13_UI4_PERIODOS.sql');assert.match(c,/BEGIN TRANSACTION/);assert.match(c,/CHECK \(\(fecha_cierre_inscripcion/);assert.doesNotMatch(c,/\bDELETE\s+FROM|\bDROP\s+TABLE|\bUPDATE\s+dbo\./i);assert.match(r('src/main/java/sgcc/modulos/sistema/HealthService.java'),/COL_LENGTH\(N'dbo.periodo',N'cupo_liberado_inicial'\)/);});
