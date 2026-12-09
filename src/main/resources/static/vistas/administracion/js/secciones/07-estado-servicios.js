/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Administración: estado servicios. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/administracion/js/secciones/07-estado-servicios.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: renderServicios.
 */

'use strict';
/* V20.28.6 | Administración > Estado de servicios.
 * Para cambiar textos o botones, editar aquí; para renombrar el menú, editar navegacion/menu.js.
 * El servidor comprueba el rol y devuelve estados, no credenciales ni datos personales.
 * GET revisa configuración; POST prueba conexiones sin enviar correo ni SMS. */
/*
 * SGCC UI13.18 | LOCALIZADOR DE EDICIÓN (solo documentación).
 * Administración > Servidor > Estado de servicios [servicios] | renderServicios
 * Para cambiar texto/recuadro: consulta la ficha por clave en docs/mantenimiento/00_EMPEZAR.html.
 * No cambies id, name, data-*, rutas API, expresiones de plantilla ni validaciones.
 */
// GUÍA: Prepara la presentación de servicios. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: probar=false.
async function renderServicios(probar=false){
    const body=$('page-body');
    body.innerHTML=head('Servidor','Estado de servicios','Diagnóstico del registro ordinario y excepcional. No se envían mensajes durante esta comprobación.',
        SGCCVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-1", []))+
        SGCCVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-2", []);
    const resultado=$('servicios-resultado'),actualizar=$('servicios-actualizar'),prueba=$('servicios-probar');
    actualizar.disabled=prueba.disabled=true;
    try{
        const data=await api(probar?'/admin/servicios/comprobar':'/admin/servicios',probar?{method:'POST'}:{});
        if(S.section!=='servicios'||!resultado.isConnected)return;
        resultado.innerHTML=SGCCVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-3", [])+
            (data.configuracionLista?'Configuración básica del registro presente. La entrega de códigos aún debe probarse.':'El registro ordinario requiere revisar los servicios indicados.')+
            SGCCVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-4", [])+
            (data.servicios||[]).map(f=>`<tr><td>${esc(f.servicio)}</td><td>${esc(f.estado)}</td><td>${esc(f.detalle)}</td></tr>`).join('')+
            SGCCVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-5", []);
    }catch(error){if(resultado.isConnected)resultado.textContent=error.message;}
    finally{actualizar.disabled=prueba.disabled=false;}
    actualizar.onclick=()=>renderServicios(false);prueba.onclick=()=>renderServicios(true);
}
