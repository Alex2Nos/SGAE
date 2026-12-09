/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui8 grupos.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui8-grupos.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: entorno, findMeta, prompt, confirm, api, navigate, notify, ejecutar.
 * Segmentos API: /api/jefe/datos/grupos/42, /api/jefe/datos/grupos/42/definitivo.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const js=fs.readFileSync('src/main/resources/static/vistas/jefatura/js/grupos/grupos-lista.js','utf8');
const java=fs.readFileSync('src/main/java/sgcc/modulos/jefatura/JefeDepartamentoService.java','utf8');
function entorno({respuesta='ELIMINAR',confirmar=true,error=null,meta={deletable:true,hardDeletable:true},estado='Activo'}={}){
 const llamadas=[],avisos=[],navegaciones=[];
 const ctx=vm.createContext({state:{busy:false},findMeta:()=>meta,prompt:()=>respuesta,confirm:()=>confirmar,
 api:async(u,o)=>{llamadas.push([u,o]);if(error)throw error;return {mensaje:'OK'};},navigate:async k=>navegaciones.push(k),notify:(...args)=>avisos.push(args)});
 vm.runInContext(js,ctx);
 const grupo={id:42,actividad:'Prueba',nombre_grupo:'A1',periodo:'2026-2',estado_grupo:estado};
 return {llamadas,avisos,navegaciones,ctx,ejecutar:def=>ctx.cambiarEstadoOBorrarGrupo(grupo,def)};
}
test('UI8: desactivar usa únicamente ruta de baja lógica',async()=>{const e=entorno();await e.ejecutar(false);assert.equal(e.llamadas.length,1);assert.equal(e.llamadas[0][0],'/api/jefe/datos/grupos/42');assert.equal(e.llamadas[0][1].method,'DELETE');assert.equal(e.llamadas[0][1].body,undefined);assert.equal(e.navegaciones.length,1);});
test('UI8: borrado usa solo ruta definitiva y confirma ID',async()=>{const e=entorno();await e.ejecutar(true);assert.equal(e.llamadas.length,1);assert.equal(e.llamadas[0][0],'/api/jefe/datos/grupos/42/definitivo');assert.deepEqual(JSON.parse(e.llamadas[0][1].body),{confirmacion:'ELIMINAR',id:'42'});assert.equal(e.navegaciones.length,1);});
test('UI8: conflicto 409 nunca se convierte en baja',async()=>{const e=entorno({error:Object.assign(new Error('Tiene historial'),{status:409,codigoSQL:547})});await e.ejecutar(true);assert.equal(e.llamadas.length,1);assert.equal(e.navegaciones.length,0);assert.match(e.avisos[0][0],/No se solicitó la desactivación/);assert.equal(e.ctx.state.busy,false);});
test('UI8: confirmación incorrecta o cancelada no envía solicitud',async()=>{for(const respuesta of [null,'','eliminar']){const e=entorno({respuesta});await e.ejecutar(true);assert.equal(e.llamadas.length,0);}const e=entorno({confirmar:false});await e.ejecutar(false);assert.equal(e.llamadas.length,0);});
test('UI8: grupo inactivo permite borrar pero no repetir baja',async()=>{const e=entorno({estado:'Inactivo'});await e.ejecutar(false);assert.equal(e.llamadas.length,0);await e.ejecutar(true);assert.equal(e.llamadas.length,1);});
test('UI8: respeta autorización de metadatos',async()=>{const e=entorno({meta:{deletable:false,hardDeletable:false}});await e.ejecutar(false);await e.ejecutar(true);assert.equal(e.llamadas.length,0);});
test('UI8: servidor permite borrado de grupos y protege historial y relaciones',()=>{assert.match(java,/BORRADO_FISICO_PERMITIDO\s*=\s*Set\.of\([^;]*"grupos"/);const metodo=java.slice(java.indexOf('public ResponseEntity<?> eliminarDefinitivo('),java.indexOf('private void recontarGrupo('));assert.match(metodo,/if\(!jefe\(s\)\)return forbidden/);assert.match(metodo,/WITH\(XLOCK,HOLDLOCK\)/);assert.match(metodo,/SELECT COUNT\(\*\) FROM dbo\.inscripcion WHERE id_grupo=\?/);assert.match(metodo,/is_disabled=1/);assert.match(metodo,/delete_referential_action<>0/);assert.match(metodo,/repo\.eliminar\(r,id\)/);assert.doesNotMatch(metodo,/repo\.desactivar/);assert.match(metodo,/audit\(s,"ELIMINAR_DEFINITIVO"/);});
