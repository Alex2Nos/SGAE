/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: ui1321 inventario.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/ui1321-inventario.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: montar, ids, grupoId, api, aviso, dibujar, renderAsistencia, renderRubrica, renderEvaluables.
 */
// UI13.21 | Pruebas de ambos estados del interruptor sin SQL ni navegador.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'); const vm=require('./soporte/vm-vistas.cjs');
const base='src/main/resources/static/vistas/';
for(const [rol,obj] of [['jefatura','SGCCJefaturaMenu'],['docente','SGCCDocenteMenu']]){
 test(`${rol}: menú oculta Inventario por defecto y lo recupera al habilitar`,()=>{
  let actual;const window={SGCCNavegacion:{montar:opts=>{actual=opts;return {};}}};
  vm.runInNewContext(fs.readFileSync(base+rol+'/js/navegacion/menu.js','utf8'),{window});
  const menu=window[obj];const ids=()=>actual.grupos.flatMap(g=>g.items.map(i=>i.id));
  menu.iniciar(()=>{});assert(!ids().includes('inventario'));assert(actual.grupos.every(g=>g.items.length));
  const sin=ids();menu.iniciar(()=>{},true);assert(ids().includes('inventario'));
  assert.deepEqual(Array.from(ids().filter(x=>x!=='inventario')),Array.from(sin));
 });
}
for(const habilitado of [false,true])test(`Docente: consultas de grupo con inventario ${habilitado?'habilitado':'suspendido'}`,async()=>{
 const rutas=[]; const estado={usuario:{inventarioHabilitado:habilitado},grupo:{id_grupo:1},seccion:'alumnos'};
 const js=fs.readFileSync(base+'docente/js/maestro.js','utf8').replace(/^import .*;\s*$/gm,'').replace(/\bexport (?=async function|function|const )/g,'');
 const c=vm.createContext({estado,grupoId:()=>1,api:async p=>{rutas.push(p);return [];},aviso(){},esc:String,dibujar(){},renderAsistencia(){},renderRubrica(){},renderEvaluables(){},renderCalificaciones(){},renderInventario(){},renderEventos(){},document:{addEventListener(){},getElementById:()=>null},window:{}});
 c.document.getElementById=id=>id==='grupo-resumen'?{}:null;
 vm.runInContext(js,c);await vm.runInContext('cargarGrupo()',c);
 assert.equal(rutas.some(p=>p.endsWith('/inventario')),habilitado);assert.equal(rutas.length,habilitado?7:6);
});
