/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20312 matricula.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20312-matricula.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: r, acceso, focus, contains, addEventListener, getElementById, assign, setInterval, fetch.
 */
// Pruebas de comportamiento JS con DOM/API simulados y contratos del servidor.
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('./soporte/vm-vistas.cjs'),fs=require('node:fs');
const r=p=>fs.readFileSync(p,'utf8'),s='src/main/resources/static/vistas/',j='src/main/java/sgcc/';
async function acceso(habilitado,identificador,status,accion='enviar'){
 const ids=['acceso-matricula-local','acceso-con-cuenta','abrir-matricula-local','volver-acceso-cuenta','acceso-matricula-estado-aviso','form-matricula-local','matricula-local-aviso','matricula-local-entrar','matricula-local','login-user','login-password','screen-login'];
 const elems=Object.fromEntries(ids.map(x=>[x,{hidden:['acceso-matricula-local','abrir-matricula-local','acceso-matricula-estado-aviso'].includes(x),disabled:false,value:x==='matricula-local'?'':x==='login-password'?'clave-prueba':'',textContent:'',focus(){this.focused=true},classList:{contains(){return false}},addEventListener(k,fn){this[k]=fn}}]));
 const calls=[],nav=[];let inicio,refrescar;let estado=habilitado;
 const ctx={document:{getElementById:x=>elems[x],addEventListener(k,fn){inicio=fn}},window:{location:{assign:p=>nav.push(p)},addEventListener(){},setInterval(fn){refrescar=fn}},fetch:async(p,o)=>{calls.push([p,o]);return p.endsWith('/estado')?{ok:true,json:async()=>({habilitado:estado})}:{ok:status===200,json:async()=>({mensaje:'No hay expediente',vista:'/alumno.html'})}}};
 vm.runInNewContext(r(s+'acceso/js/acceso-matricula-local.js'),ctx);await inicio();
 const inicial={cuenta:elems['acceso-con-cuenta'].hidden,panel:elems['acceso-matricula-local'].hidden,esquina:elems['abrir-matricula-local'].hidden};
 if(habilitado&&accion!=='inicio'){await elems['abrir-matricula-local'].click();elems['matricula-local'].value=identificador;}
 if(accion==='volver')elems['volver-acceso-cuenta'].click();
 else if(accion==='cerrar'){estado=false;await refrescar();await Promise.resolve();await Promise.resolve();}
 else if(accion==='enviar')await elems['form-matricula-local'].submit({preventDefault(){}});
 return {elems,calls,nav,inicial};
}
test('matrícula válida: solo se envía el identificador y se abre el portal original',async()=>{const x=await acceso(true,' 26990001 ',200);assert.equal(x.elems['acceso-matricula-local'].hidden,false);assert.equal(x.elems['acceso-con-cuenta'].hidden,true);assert.deepEqual(JSON.parse(x.calls.find(c=>c[0].endsWith('/entrar'))[1].body),{identificador:'26990001'});assert.deepEqual(x.nav,['/alumno.html']);});
test('matrícula inexistente: mensaje y permite reintentar',async()=>{const x=await acceso(true,'26990002',404);assert.equal(x.elems['matricula-local-aviso'].textContent,'No hay expediente');assert.equal(x.elems['matricula-local-entrar'].disabled,false);assert.equal(x.nav.length,0);});
test('modo desactivado y caracteres inválidos no envían solicitudes de acceso',async()=>{for(const [h,i] of [[false,'26990001'],[true,"' OR 1=1"]]){const x=await acceso(h,i,200);assert.equal(x.calls.filter(c=>c[0].endsWith('/entrar')).length,0);assert.equal(x.nav.length,0);}});
test('inicio normal y botón en esquina solo si servidor habilita',async()=>{for(const h of [true,false]){const x=await acceso(h,'',200,'inicio');assert.deepEqual(x.inicial,{cuenta:false,panel:true,esquina:!h});}});
test('volver restaura cuenta, limpia matrícula y contraseña y no autentica',async()=>{const x=await acceso(true,'26399008',200,'volver');assert.equal(x.elems['acceso-con-cuenta'].hidden,false);assert.equal(x.elems['acceso-matricula-local'].hidden,true);assert.equal(x.elems['matricula-local'].value,'');assert.equal(x.elems['login-password'].value,'');assert.equal(x.nav.length,0);});
test('cierre durante pantalla de nuevo ingreso devuelve a cuenta y oculta botón',async()=>{const x=await acceso(true,'26399008',200,'cerrar');assert.equal(x.elems['acceso-con-cuenta'].hidden,false);assert.equal(x.elems['acceso-matricula-local'].hidden,true);assert.equal(x.elems['abrir-matricula-local'].hidden,true);});
test('servidor exige local, padrón, periodo abierto y no otorga roles',()=>{const x=r(j+'modulos/autenticacion/AccesoMatriculaLocalController.java'),n=r(j+'modulos/autenticacion/NuevoIngresoLocalService.java');assert.match(x,/habilitado && "127\.0\.0\.1"\.equals\(direccion\)/);assert.match(x,/filas\.size\(\)!=1/);assert.match(x,/WHERE e\.numero_aspirante=\?/);assert.match(x,/nuevo\.elegible\(c\.id\(\)\)/);assert.doesNotMatch(x,/setAttribute\("(?:role|userId)"/);assert.match(n,/a\.semestre_actual=1 AND e\.semestre_actual=1/);assert.match(n,/p\.periodo_actual=1 AND p\.periodo_activo=1/);assert.match(n,/w\.habilitado=1 AND \? BETWEEN w\.fecha_inicio AND w\.fecha_fin/);assert.match(n,/e\.id_usuario IS NULL/);});
test('portal provisional solo usa rutas autorizadas y puede inscribir',()=>{const x=r(s+'alumno/js/alumno.js');const bloque=x.slice(x.indexOf('async function iniciarConsultaMatriculaLocal'),x.indexOf('/* SGCC V20.22 | LOCALIZADOR DE FUNCIÓN cargarDatos()'));assert.match(bloque,/api\('\/acceso-matricula\/inscripciones'\)/);assert.doesNotMatch(bloque,/api\('\/(mis-inscripciones|alumno\/expediente|alumnos\/notificaciones)/);assert.match(r(s+'alumno/js/secciones/02-render-oferta.js'),/consultaMatriculaLocal\?'\/acceso-matricula\/inscripciones':'\/mis-inscripciones'/);});
