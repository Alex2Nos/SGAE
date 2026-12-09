/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20303 regresiones.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20303-regresiones.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: leer, oferta, getElementById, esDelPeriodoActual, tieneInscripcionActiva, yaInscritoEnGrupo, escHtml.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const base='src/main/resources/static/',java='src/main/java/sgcc/';
const leer=p=>fs.readFileSync(p,'utf8');
function oferta(estado,avance){
 const js=leer(base+'vistas/alumno/js/secciones/02-render-oferta.js');
 const src=js.slice(js.indexOf('function renderOferta()'),js.indexOf('let inscripcionEnCurso'));
 const nodes={'page-body':{innerHTML:''},'buscar-oferta':{},'categoria-oferta':{}};
 const inscripciones=estado?[{idGrupo:9,periodoId:1,estado}]:[];
 const c={document:{getElementById:id=>nodes[id]},actividades:[{idSql:9,periodoId:1,name:'Fútbol',type:'Selectivo',status:'Activo',capacity:10,taken:1}],inscripciones,periodo:{id:1},esDelPeriodoActual:i=>i.periodoId===1,tieneInscripcionActiva:()=>!!estado,yaInscritoEnGrupo:()=>!!estado,filtroCategoria:'Todas',filtroBusqueda:'',datosInscripcionListos:!!avance&&!avance.revisionRequerida,ventanaInscripcion:{abierta:true},expediente:avance===undefined?null:{avanceCreditos:avance},me:{},escHtml:x=>String(x??''),jsArg:JSON.stringify};
 vm.createContext(c);vm.runInContext(src,c);c.renderOferta();return nodes['page-body'].innerHTML;
}
test('B01: pendiente reserva cupo y no se muestra como inscrito; aceptado sí',()=>{
 const p=oferta('Pendiente',{creditosValidados:0});assert.match(p,/Pendiente de aceptación/);assert.doesNotMatch(p,/status-chip activa">Inscrito/);assert.doesNotMatch(p,/onclick="inscribirse/);
 assert.match(oferta('Inscrito',{creditosValidados:0}),/status-chip activa">Inscrito/);
});
test('B02: revisión y dato ausente no se confunden con cero créditos',()=>{
 const r=oferta(null,{revisionRequerida:true,creditosValidados:0});assert.match(r,/En revisión/);assert.doesNotMatch(r,/0 registrados/);assert.doesNotMatch(r,/onclick="inscribirse/);
 assert.match(oferta(null,undefined),/No disponible/);assert.match(oferta(null,{creditosValidados:0}),/0 registrados/);
});
// Pruebas de contrato: verifican presencia de las protecciones, no sustituyen una conexión SQL real.
test('B03/B04/B05: vencimiento comprobado en oferta, alta y baja',()=>{
 assert.match(leer(java+'modulos/actividades/OfertaGestionService.java'),/CAST\(g.fecha_fin AS date\)<\?/);
 const j=leer(java+'modulos/jefatura/JefeDepartamentoService.java');assert.match(j,/El grupo ya terminó/);assert.match(j,/La baja histórica requiere rectificación/);
 assert.match(leer(java+'modulos/inscripciones/InscripcionService.java'),/La baja histórica requiere rectificación/);
});
test('B06/B07: vinculación exacta de expedientes y datos académicos autorizados',()=>{
 const s=leer(java+'modulos/autenticacion/AutorregistroService.java');assert.match(s,/Vínculo institucional inconsistente/);assert.match(s,/SET id_estudiante=\?,utilizado_en=CASE/);assert.match(s,/id_carrera=\?,id_turno=\?,semestre_actual=\? WHERE id_estudiante=\?/);
});
test('B08/B09/B10: duplicados visibles sin nota arbitraria, aceptación y fechas',()=>{
 const s=leer(java+'modulos/secretaria/SecretariaService.java');assert.match(s,/revision_calificacion/);assert.match(s,/CASE WHEN COUNT\(\*\)=1 THEN MAX\(calificacion\) ELSE NULL END calificacion/);
 const m=leer(java+'modulos/maestros/MaestroService.java');assert.match(m,/estado_inscripcion IN\(N'Inscrito',N'Activo',N'Acreditado'\)/);assert.match(m,/La fecha de entrega debe estar dentro de las fechas del grupo/);
});
test('B11/B14/B15: mismo bloqueo y validaciones en rutas principales y antiguas',()=>{
 const j=leer(java+'modulos/jefatura/JefeDepartamentoService.java');assert.match(j,/fecha_cierre_inscripcion>COALESCE\(fecha_fin,\?\)/);assert.match(j,/acreditaciones históricas/);assert.match(j,/validarHorarioGrupo\(Map.of\("id_empleado",id\),gid\)/);
 for(const p of ['modulos/jefatura/JefeDepartamentoService.java','modulos/actividades/ActividadService.java','modulos/actividades/OfertaGestionService.java'])assert.match(leer(java+p),/BloqueoHorario.bloquearCambios/);
 assert.match(leer(java+'modulos/jefatura/BloqueoHorario.java'),/@LockOwner=N'Transaction'/);
 assert.match(leer(java+'modulos/catalogos/CatalogoService.java'),/jefatura.modificar\("periodos"/);
});
test('B12/B13: permiso de grupos y dependencias de recuperación',()=>{
 const p=leer(java+'comun/seguridad/PermisosInterceptor.java');assert.match(p,/return new Acceso\("grupos",a\);/);assert.match(p,/ruta.matches\("\/api\/jefe\/actividades\/\[0-9\]\+\/grupos\/\[0-9\]\+\/horario"\)&&permisos.denegado/);
 const s=leer(java+'modulos/sistema/HealthService.java');for(const t of ['sgcc_token_recuperacion','sgcc_invitacion_excepcional','sgcc_telefono_verificado'])assert.match(s,new RegExp(t));
});
