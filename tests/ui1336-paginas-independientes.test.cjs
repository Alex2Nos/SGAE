/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: ui1336 paginas independientes.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/ui1336-paginas-independientes.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: leer, motor, assign, replace.
 */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.resolve(__dirname,'../src/main/resources/static');
const leer=p=>fs.readFileSync(path.join(base,p),'utf8');
function motor(rol,pagina,hash=''){
 const llamadas=[],window={},document={body:{dataset:{sgccPortal:rol,sgccPagina:pagina}}},location={hash,assign:x=>llamadas.push(['assign',x]),replace:x=>llamadas.push(['replace',x])};
 vm.runInNewContext(leer('compartido/js/paginas-rutas.js')+'\n'+leer('compartido/js/paginas.js'),{window,document,location,URLSearchParams});return {m:window.SGCCPaginas,rutas:window.SGCCRutasPaginas,llamadas};
}
test('UI13.36: todos los destinos tienen un documento propio y scripts locales existentes',()=>{
 const {rutas,m}=motor('jefatura','inicio');let n=0;
 for(const [rol,v] of Object.entries(rutas))for(const id of v.ids){n++;const h=leer(m.url(rol,id).slice(1));assert.match(h,new RegExp(`data-sgcc-portal="${rol}" data-sgcc-pagina="${id}"`));assert.match(h,/<title>SGCC · /);for(const [,f] of h.matchAll(/(?:data-src|src)="\/([^"?]+\.js)(?:\?[^" ]*)?"/g))assert.ok(fs.existsSync(path.join(base,f)),f);if(rol==='acceso'){const secciones=[...h.matchAll(/<section class="page hidden" id="([^"]+)"/g)].map(x=>x[1]);assert.deepEqual(secciones,[id]);}else assert.match(h,/id="page-body"/);}
 assert.equal(n,64);
});
test('UI13.36: entrar desde URL histórica abre documento real y misma sección no navega',()=>{
 let {m,llamadas}=motor(undefined,undefined);assert.equal(m.inicio('jefatura'),null);assert.deepEqual(llamadas,[['replace','/vistas/jefatura/inicio.html']]);
 ({m,llamadas}=motor('jefatura','grupos'));assert.equal(m.inicio('jefatura'),'grupos');assert.equal(m.cambio('jefatura','grupos'),false);assert.equal(m.cambio('jefatura','horarios-lugares'),true);assert.deepEqual(llamadas,[['assign','/vistas/jefatura/horarios-lugares.html']]);
});
test('UI13.36: cambio obligatorio de contraseña y matrícula local respetan apartados permitidos',()=>{
 let {m,llamadas}=motor('alumno','historial');assert.equal(m.inicio('alumno','cuenta'),null);assert.deepEqual(llamadas,[['replace','/vistas/alumno/cuenta.html']]);
 ({m,llamadas}=motor('alumno','historial'));assert.equal(m.inicio('alumno',null,['oferta','eventos','inscripciones','avisos']),null);assert.deepEqual(llamadas,[['replace','/vistas/alumno/oferta.html']]);
 ({m,llamadas}=motor('docente','inventario'));assert.equal(m.inicio('docente',null,['alumnos','cuenta']),null);assert.deepEqual(llamadas,[['replace','/vistas/docente/alumnos.html']]);
});
test('UI13.36: los destinos son lista cerrada y el contexto se codifica',()=>{
 const {m,llamadas}=motor('administracion','usuarios');assert.equal(m.ir('administracion','https://ejemplo.com'),false);assert.equal(m.ir('administracion','../alumno'),false);assert.equal(m.cambio('administracion','permisos',{usuario:'42'}),true);assert.deepEqual(llamadas,[['assign','/vistas/administracion/permisos.html?usuario=42']]);
});
test('UI13.36: menús contienen enlaces y las acciones de contexto conservan el destino',()=>{
 assert.match(leer('compartido/js/navegacion.js'),/createElement\(destino\?'a':'button'\)/);assert.match(leer('compartido/js/navegacion.js'),/if\(b.tagName==='A'\)return/);
 assert.match(leer('vistas/acceso/js/secciones/04-render-topbar.js'),/a\.href=window\.SGCCPaginas\.url\('acceso',item\.page\)/);
 assert.match(leer('vistas/jefatura/js/horarios-lugares/09-render-horarios-ylugares.js'),/cambio\('jefatura','lugares',\{nuevo:'1'\}\)/);assert.match(leer('vistas/jefatura/js/catalogos-comunes/08-open-form.js'),/cambio\('jefatura','periodos',\{nuevo:'1'\}\)/);assert.match(leer('vistas/administracion/js/secciones/02-render-users.js'),/cambio\('administracion','permisos',\{usuario:String\(u.id\)\}\)/);
});
