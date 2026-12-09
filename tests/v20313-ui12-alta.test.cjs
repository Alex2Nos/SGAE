/*
 * GUÍA SGCC UI13.39 | Script Node de prueba y regresión: v20313 ui12 alta.test. No forma parte del arranque normal del sistema.
 * Ubicación: tests/v20313-ui12-alta.test.cjs
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Script auxiliar. No ejecutar sobre la base institucional sin revisar su alcance.
 * Puntos de entrada: read, entorno, $, addEventListener, roleOptions, openForm, api.
 */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('./soporte/vm-vistas.cjs');
const read=p=>fs.readFileSync(p,'utf8');
const j='src/main/java/sgcc/modulos/';
const form=read('src/main/resources/static/vistas/administracion/js/secciones/03-open-user-form.js');
function entorno(diferir){
  const nodos=new Map(), peticiones=[];let guardar,html;
  const $=id=>{if(!nodos.has(id))nodos.set(id,{value:'',style:{},dataset:{},addEventListener(){}});return nodos.get(id)};
  const c=vm.createContext({$,S:{roles:[{id:2,nombre:'Jefe de Departamento'}]},window:{},roleOptions:()=>'',openForm:(t,h,g)=>{html=h;guardar=g},api:async(p,o)=>{peticiones.push(JSON.parse(o.body));return {correoDiferido:diferir,mensaje:'Cuenta creada. Correo pendiente de verificación.'}}});
  vm.runInContext(form,c);vm.runInContext('openUserForm()',c);
  for(const [k,v] of Object.entries({'f-usuario':'jefe.prueba','f-rol':'2','f-correo':'prueba@example.invalid','f-clave':'Prueba123456','f-clave2':'Prueba123456','f-metodo':'CODIGO','f-cambio':'true','f-envio-correo':diferir?'despues':'ahora'}))$(k).value=v;
  return {guardar,peticiones,html};
}
test('UI12: UI13: envío inmediato sigue disponible; titular verifica por defecto',async()=>{const e=entorno(false);assert.match(e.html,/value="despues" selected/);assert.match(await e.guardar(),/Se envió/);assert.equal(e.peticiones[0].diferirCorreo,false)});
test('UI12: alta diferida no afirma que se envió el código',async()=>{const e=entorno(true);assert.match(await e.guardar(),/pendiente de verificación/);assert.equal(e.peticiones[0].diferirCorreo,true)});
test('UI12: alta diferida es explícita y limitada a cuentas nuevas, sin verificar ni enviar',()=>{const a=read(j+'administracion/AdministracionService.java'),r=read(j+'recuperacion/RecuperacionService.java');assert.match(a,/!Boolean.FALSE.equals\(body.get\("diferirCorreo"\)\)/);assert.match(a,/else recuperacion.configurar\(id,correo,metodo\)/);assert.match(r,/guardarConfiguracion\(id,normalizarCorreo\(correo\),"CODIGO",false\)/);assert.match(r,/if\(!enviarAhora && !prev.isEmpty\(\)\)/);assert.match(r,/VALUES\(\?,\?,\?,0\)/);assert.match(r,/if\(enviarAhora&&!yaVerificado\)enviarVerificacion/);assert.match(r,/AND rec.verificado=1/);});
test('UI12: errores tipados no publican respuesta SMTP ni secretos',()=>{const r=read(j+'recuperacion/RecuperacionService.java');assert.match(r,/catch\(MailAuthenticationException ex\)/);assert.match(r,/new ServicioVerificacionException\(REC_SMTP_AUTH\)/);assert.match(r,/new ServicioVerificacionException\(REC_SMTP_ENVIO\)/);assert.match(r,/new ServicioVerificacionException\(REC_URL\)/);});
