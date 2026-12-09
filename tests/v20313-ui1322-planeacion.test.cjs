/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui1322 planeacion.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui1322-planeacion.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: r.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const r=p=>fs.readFileSync(p,'utf8');
const root='src/main/java/sgcc/modulos/';
const j=r(root+'jefatura/JefeDepartamentoService.java');
const f=j.slice(j.indexOf('private String validarHorarioGrupo('),j.indexOf('public ResponseEntity<?> listar('));
const o=r(root+'actividades/OfertaGestionService.java');
test('UI13.22: ambos editores admiten Planeacion sin abrir periodos historicos',()=>{for(const x of [f,o]){assert.match(x,/g\.estado_grupo IN\(N'Activo',N'Planeacion'\) AND p\.periodo_actual=1 AND p\.periodo_activo=1/);assert.match(x,/CAST\(COALESCE\(g\.fecha_fin,p\.fecha_fin\) AS date\)>=\?/);}});
test('UI13.22: comparación numérica y avisos de borrador',()=>{assert.match(f,/!HorarioSemanal\.mismoValor\(vals\.get\(k\),actual\.get\(k\)\)/);assert.match(f,/if\(!"Planeacion"\.equals\(estado\)\|\|"Activo"\.equals\(actual\.get\("estado_grupo"\)\)\)throw conflicto/);assert.match(f,/Guardado en Planeación, sin publicar/);assert.match(j,/respuesta\.put\("advertencia",avisoGrupo\)/);assert.match(j,/"advertencia",avisoGrupo/);assert.match(r('src/main/resources/static/vistas/jefatura/js/formularios-comunes/10-render-inscripcion-form.js'),/notify\(respuesta\?\.advertencia/);});
test('UI13.22: activación comprueba periodo, docente, lugar y horario antes de guardar',()=>{assert.match(f,/boolean activar="Activo"\.equals\(estadoEfectivo\)/);assert.match(f,/if\(activar\)/);assert.match(f,/Solo se puede activar un grupo del periodo vigente/);assert.match(f,/docente==null\|\|lugar==null\|\|horas==null\|\|horario==null\|\|horario\.isBlank\(\)/);assert.match(f,/motivoDocenteNoAsignable\(docente\)/);assert.match(f,/HorarioSemanal\.validarChoques/);assert.match(o,/LEFT JOIN dbo\.grupo g ON g\.id_actividad=a\.id_actividad AND g\.estado_grupo=N'Activo'/);});
