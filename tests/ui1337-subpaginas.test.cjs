/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: ui1337 subpaginas.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/ui1337-subpaginas.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: leer, motor, assign, replace.
 */
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.resolve(__dirname,'../src/main/resources/static');
const leer=p=>fs.readFileSync(path.join(base,p),'utf8');
function motor(rol,parent,sub=null,search=''){
 const llamadas=[],window={},document={body:{dataset:{sgccPortal:rol,sgccPagina:parent,sgccSubpagina:sub}}},location={hash:'',search,assign:x=>llamadas.push(['assign',x]),replace:x=>llamadas.push(['replace',x])};
 vm.runInNewContext(['paginas-rutas','subpaginas-rutas','paginas'].map(p=>leer('compartido/js/'+p+'.js')).join('\n'),{window,document,location,URLSearchParams});return {m:window.SGCCPaginas,rutas:window.SGCCSubrutas,llamadas};
}
test('UI13.37: cada subruta manifestada tiene un documento y sus recursos locales',()=>{
 const {m,rutas}=motor('jefatura','grupos');let n=0;
 for(const [rol,subs] of Object.entries(rutas))for(const [k,p] of Object.entries(subs)){
   n++;const h=leer(m.suburl(rol,p.parent,p.id).slice(1));assert.ok(h.includes(`data-sgcc-subpagina="${k}"`));assert.ok(h.includes(`data-sgcc-pagina="${p.parent}"`));assert.ok(h.includes('subpaginas-rutas.js'));assert.ok(h.includes('subpaginas.css'));
   for(const [,f] of h.matchAll(/(?:data-src|src|href)="\/([^"?]+\.(?:js|css|html))(?:\?[^" ]*)?"/g))assert.ok(fs.existsSync(path.join(base,f)),f);
   if(rol!=='acceso')assert.ok(h.includes(`href="/vistas/${rol}/${p.parent}.html"`));
 }
 assert.equal(n,145);assert.equal(Object.keys(rutas).length,6);
});
test('UI13.37: categorías, tipo y combinación cambian documento; contexto de periodo conservado',()=>{
 const {m,llamadas}=motor('jefatura','grupos');assert.equal(m.filtrar('jefatura','grupos','Cívica','Selectivo'),true);assert.deepEqual(llamadas.pop(),['assign','/vistas/jefatura/grupos/selectivos-civicas.html']);
 assert.equal(m.filtrar('jefatura','horarios-lugares','Deportiva','Extraescolar',{periodo:'5'}),true);assert.deepEqual(llamadas.pop(),['assign','/vistas/jefatura/horarios-lugares/extraescolares-deportivas.html?periodo=5']);
 assert.equal(m.filtrar('jefatura','actividades','Nueva categoría'),true);assert.deepEqual(llamadas.pop(),['assign','/vistas/jefatura/actividades/otra-categoria.html?categoria=Nueva+categor%C3%ADa']);
 assert.equal(m.filtrar('jefatura','grupos','',''),true);assert.deepEqual(llamadas.pop(),['assign','/vistas/jefatura/grupos.html']);
});
test('UI13.37: carga directa recupera categoría y tipo sin aceptar una ruta arbitraria',()=>{
 const {m}=motor('acceso','page-guest-catalog','page-guest-catalog/selectivos-culturales');assert.equal(m.filtro('acceso','page-guest-catalog').cat,'Cultural');assert.equal(m.filtro('acceso','page-guest-catalog').tipo,'Selectivo');assert.equal(m.suburl('acceso','page-guest-catalog','../../jefatura'),null);assert.equal(m.suburl('alumno','grupos','editar'),null);
 const v=motor('jefatura','actividades','actividades/otra-categoria','?categoria=Otra');assert.equal(v.m.filtro('jefatura','actividades').cat,'Otra');assert.equal(v.m.filtrar('jefatura','actividades','Otra'),false);
});
test('UI13.37: edición conserva ID y no vuelve a navegar al cargar el mismo registro',()=>{
 const {m,llamadas}=motor('jefatura','grupos','grupos/editar','?id=42');assert.equal(m.inicio('jefatura'),'grupos');assert.equal(m.id(),42);assert.equal(m.abrir('jefatura','grupos','editar',{id:'42'}),false);assert.equal(m.abrir('jefatura','grupos','editar',{id:'43'}),true);assert.deepEqual(llamadas.pop(),['assign','/vistas/jefatura/grupos/editar.html?id=43']);assert.equal(m.volver('jefatura'),true);assert.deepEqual(llamadas.pop(),['assign','/vistas/jefatura/grupos.html']);assert.equal(motor('jefatura','grupos','grupos/editar','?id=-9').m.id(),null);
});
test('UI13.37: contraseña temporal, matrícula provisional e inventario deshabilitado mantienen restricciones',()=>{
 let v=motor('administracion','usuarios','usuarios/editar-rol','?id=42');assert.equal(v.m.inicio('administracion','cuenta'),null);assert.deepEqual(v.llamadas,[['replace','/vistas/administracion/cuenta.html']]);
 v=motor('alumno','constancias','constancias/consultar','?id=1');assert.equal(v.m.inicio('alumno',null,['oferta','eventos','inscripciones','avisos']),null);assert.deepEqual(v.llamadas,[['replace','/vistas/alumno/oferta.html']]);
 v=motor('docente','inventario','inventario/solicitar');assert.equal(v.m.inicio('docente',null,['alumnos','cuenta']),null);assert.deepEqual(v.llamadas,[['replace','/vistas/docente/alumnos.html']]);
});
test('UI13.37: los puntos de acceso enlazan a subdocumentos y recuperan contexto en la carga',()=>{
 for(const [p,re] of [
  ['vistas/jefatura/js/jefe.js',/await iniciarSubpaginaJefatura\(\)/],
  ['vistas/jefatura/js/catalogos-comunes/08-open-form.js',/SGCCPaginas\?\.abrir\('jefatura',externo\?'planteles':key,ruta,params\)/],
  ['vistas/administracion/js/admin.js',/const u=S.users.find\(x=>Number\(x.id\)===nav.id\(\)\)/],
  ['vistas/secretaria/js/secciones/03-sec-generate.js',/await secStudentDialog\(p.id==='registrar'\?null:nav.id\(\)\)/],
  ['vistas/docente/js/pestanas/inventario.js',/Number\(x.dataset.devolverDocente\)===nav.id\(\)/],
  ['vistas/alumno/js/alumno.js',/mostrarConstancia\(nav.id\(\)\)/],
  ['vistas/acceso/js/secciones/13-handle-user-form-submit.js',/filtrar\('acceso','page-guest-catalog',c,t\)/]
 ])assert.match(leer(p),re);
});
