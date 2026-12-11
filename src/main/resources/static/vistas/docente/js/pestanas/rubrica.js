// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/pestanas/rubrica.js.md




// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
import {estado,api,aviso,esc,dibujar,grupoId,titulo,entero} from '../comun.js?v=ui13.38';
// [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
let borrador=null, grupoBorrador=null;  

// [BÁSICO] Función/método desdeDB: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
function desdeDB(){borrador=estado.rubrica.map(c=>({id:c.id_rubrica,nombre_criterio:c.nombre_criterio,ponderacion:Number(c.ponderacion),tipo_criterio:c.tipo_criterio||'actividades',descripcion:c.descripcion||''}));}

// [BÁSICO] Función/método capturar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
function capturar(){
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const fields=[...document.querySelectorAll('.criterion-row')];
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 borrador=fields.map(el=>({id:Number(el.dataset.id)||null,nombre_criterio:el.querySelector('.crit-nombre').value.trim(),ponderacion:el.querySelector('.crit-peso').value.trim(),tipo_criterio:el.querySelector('.crit-tipo').value,descripcion:el.querySelector('.crit-desc').value.trim()}));
}


// [PRO] Importación o paquete: ubica código que este archivo necesita. No cambies la ruta o el nombre sin revisar dependencias.
export function renderRubrica(reset=false){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
 if(!borrador||reset||grupoBorrador!==grupoId()){desdeDB();grupoBorrador=grupoId();}
 // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const suma=borrador.reduce((a,c)=>a+(Number(c.ponderacion)||0),0);const correcta=suma===100;
 // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta repre…
 dibujar(SGAEVistaHTML.render("vistas/docente/pestanas/rubrica#renderRubrica-1", [`${titulo('Mi rúbrica','Define criterios y pesos enteros; la suma debe ser 100 %.')}`, `${borrador.map((c,i)=>SGAEVistaHTML.render("vistas/docente/pestanas/rubrica#fragmento-1", [`${Number(c.id)||0}`, `${i}`, `${esc(c.nombre_criterio)}`, `${i+1}`, `${esc(c.descripcion)}`, `${i+1}`, `${i+1}`, `${c.tipo_criterio==='actividades'?'selected':''}`, `${c.tipo_criterio==='asistencia'?'selected':''}`, `${esc(c.ponderacion)}`, `${i+1}`, `${window.SGAEIconos.boton('eliminar','Eliminar criterio',`data-remove="${i}"`,'peligro')}`])).join('')||'<tr><td colspan="5">Añade al menos un criterio.</td></tr>'}`, `${correcta?'good':'bad'}`, `${suma}`]));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 document.querySelectorAll('.crit-peso').forEach(input=>input.addEventListener('input',()=>{
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const pesos=[...document.querySelectorAll('.crit-peso')];
  // [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const total=pesos.reduce((a,p)=>a+(Number(p.value)||0),0);
  // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const valido=total===100&&pesos.every(p=>p.value!==''&&entero(p.value));
  // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
  const resumen=document.querySelector('.rubric-summary');
  // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
  resumen.textContent=`Total: ${total}% de 100%`;
  // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
  resumen.classList.toggle('good',valido);resumen.classList.toggle('bad',!valido);
 }));
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('agregar-criterio').onclick=()=>{capturar();borrador.push({nombre_criterio:'',tipo_criterio:'actividades',ponderacion:0,descripcion:''});renderRubrica();};
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{capturar();borrador.splice(Number(b.dataset.remove),1);renderRubrica();});
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('descartar-rubrica').onclick=()=>renderRubrica(true);
 // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
 document.getElementById('guardar-rubrica').onclick=guardar;
}

// [BÁSICO] Función/método guardar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function guardar(){
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 capturar();if(!borrador.length)return aviso('Añade al menos un criterio.',true);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(borrador.some(c=>!c.nombre_criterio||!entero(c.ponderacion)||c.nombre_criterio.length>150))return aviso('Nombre y porcentaje entero entre 0 y 100 son obligatorios.',true);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(borrador.filter(c=>c.tipo_criterio==='asistencia').length>1)return aviso('Solo se admite un criterio de asistencia.',true);
 // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
 if(borrador.reduce((a,c)=>a+Number(c.ponderacion),0)!==100)return aviso('La suma de ponderaciones debe ser exactamente 100 %.',true);
 // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const idGrupo=grupoId();
 // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
 try{
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Recorre, transforma o filtra una colección de registros. Cada vuelta representa un elemento.
 await api(`/maestro/grupos/${idGrupo}/rubrica`,{method:'POST',body:JSON.stringify(borrador.map(c=>({...c,ponderacion:Number(c.ponderacion)})))});
 // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
 const datos=await api(`/maestro/grupos/${idGrupo}/rubrica`);if(grupoId()===idGrupo){estado.rubrica=datos;if(estado.seccion==='rubrica')renderRubrica(true);else if(grupoBorrador===idGrupo)borrador=null;}if(grupoId()===idGrupo&&estado.seccion==='rubrica')aviso('Rúbrica guardada correctamente.');
 }catch(e){if(grupoId()===idGrupo&&estado.seccion==='rubrica')aviso(e.message,true);}
}
