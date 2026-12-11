// [BÁSICO] Código de administracion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/administracion/js/secciones/07-estado-servicios.js.md

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
'use strict';
// [BÁSICO] Función/método renderServicios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
async function renderServicios(probar=false){
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const body=$('page-body');
    // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
    body.innerHTML=head('Servidor','Estado de servicios','Diagnóstico del registro ordinario y excepcional. No se envían mensajes durante esta comprobación.',
        SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-1", []))+
        SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-2", []);
    // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
    const resultado=$('servicios-resultado'),actualizar=$('servicios-actualizar'),prueba=$('servicios-probar');
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    actualizar.disabled=prueba.disabled=true;
    // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
    try{
        // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const data=await api(probar?'/admin/servicios/comprobar':'/admin/servicios',probar?{method:'POST'}:{});
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        if(S.section!=='servicios'||!resultado.isConnected)return;
        // [TABLA/ESTRUCTURA] Construye o rellena la pantalla con HTML. Las plantillas reciben valores en el orden o las claves originales. Mantén la protección de textos y los espacios de plantilla.
        resultado.innerHTML=SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-3", [])+
            (data.configuracionLista?'Configuración básica del registro presente. La entrega de códigos aún debe probarse.':'El registro ordinario requiere revisar los servicios indicados.')+
            SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-4", [])+
            (data.servicios||[]).map(f=>`<tr><td>${esc(f.servicio)}</td><td>${esc(f.estado)}</td><td>${esc(f.detalle)}</td></tr>`).join('')+
            SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-5", []);
    }catch(error){if(resultado.isConnected)resultado.textContent=error.message;}
    finally{actualizar.disabled=prueba.disabled=false;}
    // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
    actualizar.onclick=()=>renderServicios(false);prueba.onclick=()=>renderServicios(true);
}
