/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui1314 creditos.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui1314-creditos.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: read.
 */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=p=>fs.readFileSync(p,'utf8');
const js='src/main/resources/static/vistas/jefatura/js/';
test('UI13.14 formulario de actividad decimal y valores de alta sin cambiar edición',()=>{
 const f=read(js+'catalogos-comunes/08-open-form.js');
 assert.match(f,/key==='actividades'&&id===null&&val===''/);
 assert.match(f,/f.name==='creditos'\)val='0.50'/);
 assert.match(f,/f.name==='estado_publicacion'\)val='Borrador'/);
 assert.match(f,/key==='actividades'&&f.name==='creditos'\?'0.01':'1'/);
 assert.match(read(js+'../pestanas/plantillas/catalogos-comunes/08-open-form.html'),/dos actividades aprobadas equivalen a un crédito complementario/);
 const cat=read('src/main/java/sgcc/modulos/jefatura/JefeDepartamentoCatalogo.java');
 assert.match(cat,/spec\("actividades","Actividades"/);
 assert.match(cat,/req\("creditos","Créditos","decimal"\)/);
 assert.match(read(js+'actividades/actividades-lista.js'),/setHeading\('Actividades','Catálogo de actividades'/);
});
test('UI13.14 actualización SQL limitada a registros existentes con guardas',()=>{
 const s=read('database/41_SGCC_BD_UI13_14_CREDITOS_CATALOGO.sql');
 assert.match(s,/USE \[SGCC_BD\]/);assert.match(s,/COUNT\(c.id_actividad\)<>1/);
 assert.match(s,/WHERE a.creditos=0;/);assert.match(s,/ROLLBACK/);
 assert.doesNotMatch(s,/\b(?:DELETE|DROP|TRUNCATE|ALTER)\s/i);
});
