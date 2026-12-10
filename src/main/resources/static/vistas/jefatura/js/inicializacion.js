/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/jefatura/js/inicializacion.js
 * PARA QUÉ SIRVE: Acciones de jefatura: inicializacion. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 */



/* SGAE V20.18 | INICIALIZACIÓN DE JEFATURA
 * Entrada: vistas/jefatura/index.html; controles: jefe.js y js/{modulo}/{bloque}.js.
 * Debe cargarse DESPUÉS de los scripts de pestañas, navegación y compartidos.
 * startup() requiere que los formularios (IDs HTML), módulos y el menú estén cargados.
 * Si se cambia el nombre startup, actualizar este archivo y su controlador de vista.
 */
'use strict';
startup();
