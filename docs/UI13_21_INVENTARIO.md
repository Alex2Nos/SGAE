# UI13.21 — Inventario suspendido temporalmente

Requisito del cliente: no utilizar el módulo en la entrega actual; conservarlo para una etapa posterior.

## Comportamiento
- Por defecto `sgcc.modulos.inventario.habilitado=false` en `src/main/resources/application.properties`.
- `/api/auth/me` y `/api/auth/login` comunican `inventarioHabilitado`; las vistas no deciden el permiso por sí solas.
- Menús de Jefatura y Docentes filtran la opción `inventario` y el encabezado vacío. El acceso antiguo también filtra su menú.
- Jefatura no muestra el indicador Artículos activos; su API de metadatos no ofrece inventario ni movimientos para exportación. El docente no consulta inventario al seleccionar grupo.
- El interceptor de permisos devuelve HTTP 403 para rutas operativas de inventario, incluso al invocarlas directamente. Se revisan rutas MVC y claves de los catálogos genéricos. Los permisos individuales siguen vigentes cuando el módulo se reactiva.
- Las tablas, datos, CSS, JS, servicios y scripts SQL se conservan. Los diagnósticos, respaldos y mantenimiento de estructura por administración siguen disponibles; no equivalen a habilitar la operación. El alcance de este bloqueo es la aplicación web, no el acceso administrativo directo a SQL Server.

## Reactivación futura
Con autorización del cliente, detener Spring Boot, abrir PowerShell dentro del proyecto y ejecutar:

```powershell
$env:SGCC_INVENTARIO_HABILITADO = 'true'
powershell -ExecutionPolicy Bypass -File .\INICIAR_SGCC_CORREO.ps1
```

Para suspenderlo nuevamente, detener el servidor, asignar `'false'` a la variable y arrancar. Alternativamente, cambiar el valor por defecto en `application.properties` (la variable de entorno, cuando existe, prevalece). Volver a iniciar sesión. No se necesita migración propia de UI13.21. Comprobar previamente que la estructura de inventario esté completa y que los permisos por rol sean adecuados.

## Localizadores de mantenimiento
- Configuración: `src/main/resources/application.properties`.
- Seguridad: `src/main/java/sgcc/comun/seguridad/PermisosInterceptor.java`, `InventarioModulo.java`.
- Sesión: `src/main/java/sgcc/modulos/autenticacion/AuthService.java`.
- Metadatos y resumen: `src/main/java/sgcc/modulos/jefatura/JefeDepartamentoService.java`.
- Jefatura: `static/vistas/jefatura/js/navegacion/menu.js`, `jefe.js`, `inicio-y-navegacion/02-render-home.js` (rutas relativas a recursos o a la carpeta js según corresponda).
- Docentes: `static/vistas/docente/js/navegacion/menu.js`, `maestro.js`.
- Menú legado: `static/vistas/acceso/js/app.js`, `secciones/04-render-topbar.js`, `secciones/02-show-screen.js`.
- Los renderizadores de Inventario se mantienen en sus carpetas originales.

## Pruebas
`node --test tests/*.test.cjs`; `src/test/java/sgcc/InventarioModuloTests.java` para Maven. Pruebas reales pendientes: compilación Maven, autenticación y bloqueo de peticiones HTTP contra Spring Boot y SQL Server, en ambos estados. No confundir el bloqueo global con denegaciones individuales.

## Entrega
En manuales y video indicar «Inventario: módulo implementado, temporalmente deshabilitado por solicitud del cliente». No presentarlo como una función operativa de esta entrega.
