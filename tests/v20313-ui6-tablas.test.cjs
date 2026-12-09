/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui6 tablas.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui6-tablas.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: r.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const j='src/main/java/sgcc/modulos/jefatura/',s='src/main/resources/static/vistas/jefatura/',r=f=>fs.readFileSync(f,'utf8');
test('UI6: horario compacto y mapa existente',()=>{const x=r(s+'js/horarios-lugares/09-render-horarios-ylugares.js');assert.match(r(s+'pestanas/grupos/categoria.html'),/<th>Grupo<\/th><th>Actividad<\/th><th>Periodo<\/th><th>Docente \/ horario<\/th><th>\{\{columna_detalle\}\}<\/th><th>Estatus<\/th><th>Acciones<\/th>/);assert.match(x,/columna_detalle:'Lugar'/);assert.match(x,/SGCCMapa\.abrir\(lugarDe\(g\)\)/);assert.match(x,/downloadXLSX\(visibles\.map/);assert.match(x,/abrirProgramacion\(grupos\.find/);});
test('UI6: tabla periodo agrupada y responsive local',()=>{const x=r(s+'js/catalogos-comunes/07-cerrar-constancias.js');assert.match(x,/if\(key==='periodos'&&rows.length\)return tablaPeriodosCompacta/);assert.match(r(s+'pestanas/plantillas/catalogos-comunes/07-cerrar-constancias.html'),/<th>Vigencia<\/th><th>Plazos administrativos<\/th>/);const css=r(s+'css/horarios-lugares.css');assert.match(css,/\.ui6-tabla\.data-table\{table-layout:fixed/);assert.match(css,/@container \(max-width:620px\)/);});
test('UI6: periodo no controla cupo de grupos nuevos',()=>{const cat=r(j+'JefeDepartamentoCatalogo.java');assert.doesNotMatch(cat,/f\("cupo_liberado_inicial"/);const serv=r(j+'JefeDepartamentoService.java');assert.doesNotMatch(serv,/cupo_liberado_inicial/);assert.match(serv,/vals.put\("cupo_liberado",max.intValue\(\)\)/);});
