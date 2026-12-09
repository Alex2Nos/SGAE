# UI13.25 — Numeración automática por tipo de grupo

## Cambio solicitado
Jefatura > Oferta > Grupos y cupos. Cada actividad y periodo tiene una secuencia independiente por tipo (Extraescolar o Selectivo): A1, B1, C1, D1, E1, F1, A2, B2, C2, D2, E2, F2. La secuencia es la primera opción libre; editar sin cambiar actividad, periodo o tipo conserva el nombre existente. Si cambia la identidad del grupo, se calcula en el destino, sujeto a las protecciones ya existentes. El máximo de 12 se conserva por tipo. No renombra grupos históricos ni modifica cupos, horarios, docentes, lugares o estados.

- `AsignacionNombreGrupo.java`: consulta por tipo y asignación bajo bloqueo del periodo. El nombre solicitado por el cliente no determina el resultado.
- `JefeDepartamentoController.java` y `JefeDepartamentoService.java`: el endpoint acepta `tipo` y devuelve `automatico`; el guardado recalcula en servidor.
- `08-open-form.js` y `pestanas/grupos/formulario.html`: Tipo antes del nombre, campo de solo lectura, actualización al cambiar cualquiera de los tres parámetros.
- `grupos-lista.js`, `pestanas/grupos/listado.html`, `categoria.html`, `css/grupos.css`: separación por tipo y después categoría, filtro opcional por tipo, ambos visibles inicialmente.
- `07-cerrar-constancias.js`: los selectores genéricos muestran el tipo junto al nombre.

## Actualización segura (SGCC_BD existente)
1. Respaldar la base; cerrar la aplicación. Si falta la migración UI13.24, aplicar el archivo 42 correspondiente primero. No ejecutar el instalador completo.
2. Ejecutar `database/43_SGCC_BD_UI13_25_NOMBRES_POR_TIPO.sql`. Añade índice único por actividad, periodo, tipo y nombre. Si detecta duplicados internos o un índice anterior personalizado, cancela y pide revisión; no elimina restricciones automáticamente.
3. Sustituir el proyecto por esta versión, preservando configuración local, variables y credenciales. Arrancar normalmente. Actualizar navegador con Ctrl+F5.
4. Si todavía no registraste los 16 selectivos, ejecutar `database/44_REGISTRAR_SELECTIVOS_UI13_25.sql` primero con `@Aplicar=0`, revisar, luego con `@Aplicar=1`. Los 16 empiezan en A1 y quedan en Planeación con cupos liberados 0. Los horarios son referencia de 2025, no oferta vigente confirmada.
5. Si ya se registraron con la versión anterior, usar en su lugar `database/45_RENUMERAR_SELECTIVOS_PREVIOS_UI13_25.sql` en diagnóstico. Solo propone renombrar selectivos conocidos del periodo actual en Planeación sin inscripciones ni otros selectivos de la misma actividad. Revisar antes de aplicar; los restantes se conservan. No volver a insertar grupos.

## Pruebas y pendientes
- 218/218 pruebas Node (214 previas, 4 nuevas; se actualizó la expectativa de orden de campos por el cambio solicitado). Incluye render con datos simulados, no navegador real.
- 106 archivos Java analizados sintácticamente sin errores; 18 comprobaciones unitarias del catálogo de nombres.
- Pendiente: compilación Maven (no disponible en el entorno de revisión), integración SQL Server y prueba de la sesión real de Jefatura. No se ha ejecutado la migración ni cambiado información en el servidor.
- Prueba manual: actividad Ajedrez, mismo periodo, Extraescolar → D1 si existen A1/B1/C1; Selectivo → A1 si no hay selectivos. Guardar, recargar, editar sin cambiar identidad y confirmar conservación del nombre. Verificar filtro y permisos. Intentar enviar nombre manual desde API y verificar asignación automática. Validar dos altas concurrentes y el límite por tipo.
- Se conserva UI13.24, incluido el manejo de sesiones conjuntas. Esta actualización no resuelve otros defectos pendientes de concurrencia ni autoriza publicación.
