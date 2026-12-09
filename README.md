# SGCC UI13.42 — Mantenimiento por vista para principiantes

Sistema de Gestión de Créditos Complementarios · TecNM Campus Chetumal.

## Inicio rápido (Windows)

Requisitos: JDK 21, acceso al SQL Server institucional y dependencias Maven. Desde la carpeta `sgcc`:

```powershell
powershell -ExecutionPolicy Bypass -File .\INICIAR_SGCC_CORREO.ps1
```

Abrir http://127.0.0.1:8082. Conservar las variables de entorno y la configuración de conexión de la instalación. Para editar el frontend, añadir `-EditarFrontend` al comando. Extraer en una carpeta nueva, no sobre una versión anterior.

**No reinstalar ni modificar la base de datos por esta actualización.** La base en uso es `SGCC_BD`. La instalación SQL incluida es para instalaciones nuevas; el respaldo institucional con los datos actuales se conserva por separado.

## Organización

| Carpeta | Responsabilidad |
|---|---|
| `src/main/resources/static/vistas/` | Portales por rol, páginas por apartado y subapartado, plantillas, CSS y JS |
| `src/main/resources/static/compartido/` | Componentes, estilos, navegación, mapas y utilidades comunes |
| `src/main/java/sgcc/` | Controladores, servicios, repositorios, seguridad y reglas institucionales |
| `database/` | Instalador, migraciones, diagnósticos y catálogos; no ejecutar automáticamente |
| `docs/mantenimiento/` | Guías HTML comentadas: comenzar por `00_EMPEZAR.html` |
| `docs/` | Documentación de operación y antecedentes técnicos |
| `tests/`, `src/test/` | Pruebas y evidencias de regresión |
| `tools/` | Generadores de documentos y verificadores auxiliares Java |
| `.mvn/`, `mvnw.cmd`, `pom.xml`, `native/` | Compilación y conexión integrada Windows |

## Guías

**Empieza aquí: `docs/mantenimiento/00_EMPEZAR.html`.** Abre el archivo en VS Code, no en el navegador. La guía rápida explica cambios habituales y la carpeta `referencia/` conserva las explicaciones ampliadas. Toda la documentación está fuera de los recursos públicos.

UI13.42 añade fichas por portal y apartado, sin modificar ningún archivo funcional respecto de UI13.41. Abre `docs/mantenimiento/por-vista/00_INDICE_GENERAL.html`.

- [Conexión SQL Server](docs/SGCC_BD_CONEXION.md)
- [Inventario suspendido y reactivación](docs/UI13_21_INVENTARIO.md)
- [Índice SQL y precauciones](database/README.md)

## Mantenimiento

El marco `index.html` y las definiciones de rutas son fuentes de los documentos generados. Después de editar un marco, menú o rutas, regenerar desde la raíz:

```sh
node tools/generar-paginas.cjs
node tools/generar-subpaginas.cjs
node --test tests/*.test.cjs
```

Los documentos se entregan ya generados. Node es opcional para desarrollo y pruebas, no para ejecutar Spring Boot. No se incluye Python. Para la verificación Java, usar `VERIFICAR_SGCC.ps1` y `mvnw.cmd clean test` en Windows. `PROBAR_ENTREGA.ps1` requiere servidor iniciado.

Los portales siguen utilizando JavaScript para cargar datos, algunas ventanas, formularios y filtros. Java mantiene las operaciones y validaciones del servidor. Las notas antiguas están en el ZIP histórico documental separado. No son instrucciones vigentes.
