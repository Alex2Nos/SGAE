/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v2030 regresiones.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v2030-regresiones.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: leer, deferred, elemento, setAttribute, replaceChildren, remove, entorno, el, clearNotice.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const web='src/main/resources/static/', java='src/main/java/sgcc/';
const leer=p=>fs.readFileSync(p,'utf8');
function deferred(){let resolve,reject;const p=new Promise((r,j)=>{resolve=r;reject=j;});return {p,resolve,reject};}
function elemento(){return {innerHTML:'',setAttribute(){},replaceChildren(){},classList:{remove(){}}};}
function entorno(){const nodos={};const el=id=>nodos[id]??(nodos[id]=elemento());return {el,nodos};}
test('Administración: error tardío en Usuarios no borra Permisos',async()=>{
 const t=leer(web+'vistas/administracion/js/admin.js');const src=t.slice(t.indexOf('let sgccNavPendiente='));const d=deferred(),{el}=entorno();
 const contexto={$:el,S:{},clearNotice(){},history:{replaceState(){}},window:{SGCCAdminMenu:{seleccionar(){},cerrar(){}}},esc:String,renderUsers:()=>d.p,renderPermissions:async()=>{el('page-body').innerHTML='PERMISOS';},renderLog(){},renderStatus(){},renderServicios(){},renderBackups(){},renderAccount(){}};
 vm.createContext(contexto);vm.runInContext(src+'\nthis.navegar=go;',contexto);
 const a=contexto.navegar('usuarios');await Promise.resolve();const b=contexto.navegar('permisos');d.reject(Error('error antiguo'));await Promise.all([a,b]);assert.equal(el('page-body').innerHTML,'PERMISOS');
});
test('Jefatura: error tardío en Inicio no borra Actividades; se conserva la última navegación',async()=>{
 const t=leer(web+'vistas/jefatura/js/jefe.js');const src=t.slice(t.indexOf('let sgccNavPendiente='),t.indexOf('/* SGCC V20.22 | LOCALIZADOR DE FUNCIÓN renderDiagnostic()'));const d=deferred(),{el}=entorno();let intermedia=0;
 const contexto={el,state:{},clearNotice(){},document:{querySelector:()=>elemento()},FUENTES_JEFATURA:{},window:{SGCCJefaturaMenu:{seleccionar(){},etiqueta:x=>x}},renderHome:()=>d.p,renderActividades:async()=>{el('page-body').innerHTML='ACTIVIDADES';},renderGrupos:async()=>{intermedia++;},setHeading(){},notify(){}};
 vm.createContext(contexto);vm.runInContext(src+'\nthis.navegar=navigate;',contexto);
 const a=contexto.navegar('inicio');await Promise.resolve();const b=contexto.navegar('grupos');const c=contexto.navegar('actividades');d.reject(Error('error antiguo'));await Promise.all([a,b,c]);assert.equal(intermedia,0);assert.equal(el('page-body').innerHTML,'ACTIVIDADES');
});
test('Padrón: previsualización SQL y consulta de cuentas tienen rutas autorizadas; no escribe durante la prueba',()=>{
 const s=leer(java+'modulos/autenticacion/AutorregistroService.java');assert.match(s,/previsualizarPadron[\s\S]*?procesarPadron\(body,sesion,req,true\)/);assert.match(s,/if\(!previa\)jdbc.update/);assert.match(s,/consultarPadron[\s\S]*?responsable\(sesion\)/);assert.match(s,/LEFT JOIN dbo\.usuario u ON u\.id_usuario=e\.id_usuario/);assert.match(s,/Fila "\+linea/);
 const ui=leer(web+'compartido/js/altas-cuentas.js');assert.match(ui,/revision!==revisionPadron/);assert.match(ui,/SGCC_PADRON_COMPLETO\.csv/);
});
test('Protección académica: migración incremental y bloqueo de notas acreditadas; no se confunde admisión con acreditación',()=>{
 const sql=leer('database/22_INTEGRIDAD_ACADEMICA_V20_30.sql');for(const n of ['calificacion','tarea','asistencia','inscripcion','evaluacion'])assert.match(sql,new RegExp('TR_sgcc_validado_'+n+'_v30'));assert.match(sql,/motivo_baja nvarchar\(300\)/);assert.match(sql,/IF @@TRANCOUNT>0 ROLLBACK/);assert.doesNotMatch(sql,/DROP TABLE|TRUNCATE TABLE/i);
 const svc=leer(java+'modulos/maestros/MaestroService.java');assert.match(svc,/resultadoValidado\(idInscripcion\)/);assert.match(svc,/Calificaciones finales duplicadas/);assert.match(svc,/id_inscripcion=\? AND i.estado_inscripcion=N'Acreditado'/);
 const ins=leer(java+'modulos/inscripciones/InscripcionService.java');assert.match(ins,/motivo_baja=\? WHERE id_inscripcion=\?/);assert.match(ins,/motivo.length\(\)>300/);
});
test('Permisos: actualización administrativa y rutas de padrón no se clasifican como lectura genérica',()=>{const s=leer(java+'comun/seguridad/PermisosInterceptor.java');assert.match(s,/actualizaciones\/"\)\?"ACTUALIZAR":a/);assert.match(s,/autoregistro\/gestion\/"\)\)return new Acceso\("alumnos",ruta.endsWith\("\/previsualizar"\)\?"CREAR":a\)/);});
test('Inscripciones del periodo: filtro explícito sin eliminar consulta histórica; invitación solo pendiente',()=>{const s=leer(java+'modulos/jefatura/JefeDepartamentoRepository.java');assert.match(s,/soloActual && "inscripciones"/);assert.match(s,/inv\.completado=0 AND u\.usuario_activo=0/);assert.match(leer(web+'vistas/jefatura/js/catalogos-comunes/05-render-resource.js'),/inscripciones\?soloActual=true/);assert.match(leer(web+'vistas/jefatura/js/catalogos-comunes/07-cerrar-constancias.js'),/Number\(r.invitacion_pendiente\)===1/);});
