/*
 * SGAE | UI13.42 — HTML y mantenimiento, revisión 1
 * PARA QUÉ SIRVE: Acciones de administracion: 07 estado servicios. Los nombres, llamadas y controles se obtuvieron del archivo.
 * ARCHIVO DE DISEÑO: src/main/resources/static/vistas/administracion/pestanas/plantillas/secciones/07-estado-servicios.html
 * Para cambiar textos, botones o estructura, abra ese HTML; aquí se preparan datos y acciones.
 * En el HTML busque el nombre que ve en pantalla (Ctrl+F). No cambie id, name, data-* ni eventos.
 * La función render de SGAEVistaHTML busca un bloque HTML y completa sus espacios numerados.
 * El primer dato llena {{sgae_0}}, el segundo {{sgae_1}}, etc. No altere su orden ni quite espacios.
 * Mantenga las funciones de escape, validaciones y permisos. Si falla una acción, contacte al administrador.
 * Guarde un cambio por vez; pruebe en una copia y no use datos reales. Alt+Z activa el ajuste de línea.
 * Para localizar funciones, use Ctrl+F o Ctrl+Shift+O. La referencia técnica vigente está en docs/mantenimiento/vigente/.
 * Funciones del módulo (buscar por nombre):
 *   renderServicios
 */

'use strict';
/* V20.28.6 | Administración > Estado de servicios.
 * Para cambiar textos o botones, editar aquí; para renombrar el menú, editar navegacion/menu.js.
 * El servidor comprueba el rol y devuelve estados, no credenciales ni datos personales.
 * GET revisa configuración; POST prueba conexiones sin enviar correo ni SMS. */
// GUÍA: Prepara la presentación de servicios. Los cambios visuales deben respetar identificadores y datos recibidos.
// Es async: puede esperar operaciones mediante await. Actualiza el marcado del navegador.
// Entradas: probar=false.
async function renderServicios(probar=false){
    const body=$('page-body');
    body.innerHTML=head('Servidor','Estado de servicios','Diagnóstico del registro ordinario y excepcional. No se envían mensajes durante esta comprobación.',
        SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-1", []))+
        SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-2", []);
    const resultado=$('servicios-resultado'),actualizar=$('servicios-actualizar'),prueba=$('servicios-probar');
    actualizar.disabled=prueba.disabled=true;
    try{
        const data=await api(probar?'/admin/servicios/comprobar':'/admin/servicios',probar?{method:'POST'}:{});
        if(S.section!=='servicios'||!resultado.isConnected)return;
        resultado.innerHTML=SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-3", [])+
            (data.configuracionLista?'Configuración básica del registro presente. La entrega de códigos aún debe probarse.':'El registro ordinario requiere revisar los servicios indicados.')+
            SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-4", [])+
            (data.servicios||[]).map(f=>SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#html-local-1", [`${esc(f.servicio)}`, `${esc(f.estado)}`, `${esc(f.detalle)}`])).join('')+
            SGAEVistaHTML.render("vistas/administracion/secciones/07-estado-servicios#renderServicios-5", []);
    }catch(error){if(resultado.isConnected)resultado.textContent=error.message;}
    finally{actualizar.disabled=prueba.disabled=false;}
    actualizar.onclick=()=>renderServicios(false);prueba.onclick=()=>renderServicios(true);
}
