/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: entrega contratos.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/entrega-contratos.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: leer, archivos, getElementById.
 */
// V20.29.2: contratos de regresión sobre fuentes y vista de revisión, NO integración SQL/Spring.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('./soporte/vm-vistas.cjs');
const java='src/main/java/sgcc/',web='src/main/resources/static/';
const leer=p=>fs.readFileSync(p,'utf8');
function archivos(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(d=>d.isDirectory()?archivos(path.join(p,d.name)):[path.join(p,d.name)]);}
test('OUTPUT estático utiliza INTO y conserva NOCOUNT ante errores',()=>{
 let n=0;for(const p of archivos(java).filter(x=>x.endsWith('.java'))){const s=leer(p);for(const m of s.matchAll(/OUTPUT\s+INSERTED\.[a-z_0-9]+\b(?!\s*\")/gi)){n++;assert.match(s.slice(m.index+m[0].length),/^\s+INTO\s+@/i,p);}for(const m of s.matchAll(/SET NOCOUNT ON; BEGIN TRY DECLARE @nuevos/g)){assert.match(s.slice(m.index),/SET NOCOUNT OFF; END TRY BEGIN CATCH SET NOCOUNT OFF; THROW; END CATCH;/,p);}}
 // V20.30.4: tres INSERT legados retirados; todas las escrituras restantes se verifican.
 assert.ok(n>=21,'Se revisaron las escrituras conocidas restantes');
});
test('La matrícula ordinaria no depende de SMS y el estado prueba el correo',()=>{const s=leer(java+'modulos/autenticacion/EstadoVerificacionService.java');assert.match(s,/"configuracionLista",bd&&correo&&secreto&&ventana/);assert.match(s,/!probar\|\|"Conexión correcta"\.equals\(correoEstado\)/);});
test('La ventana comparte bloqueo de lectura; alumno y grupo conservan bloqueos de actualización',()=>{const s=leer(java+'modulos/inscripciones/InscripcionService.java');assert.match(s,/sgcc_ventana_activacion WITH\(HOLDLOCK\)/);assert.match(s,/estudiante WITH\(UPDLOCK,HOLDLOCK\)/);assert.match(s,/grupo g WITH \(UPDLOCK,HOLDLOCK\)/);});
test('La vista de créditos de un expediente inconsistente no muestra NaN ni acciones de acreditación',()=>{const host={innerHTML:''};vm.runInNewContext(leer(web+'vistas/alumno/js/creditos.js')+'\nrenderCreditos();',{expediente:{avanceCreditos:{revisionRequerida:true}},document:{getElementById:()=>host}});assert.match(host.innerHTML,/revisión por Secretaría/);assert.doesNotMatch(host.innerHTML,/NaN|data-credito=/);});
test('El chequeo de salud usa DB_NAME y una respuesta 503 cuando falta migración',()=>{assert.match(leer(java+'modulos/sistema/HealthService.java'),/SELECT DB_NAME\(\)/);assert.match(leer(java+'modulos/sistema/HealthController.java'),/\?200:503/);});
