# SGCC UI13.20 — Conexión a SQL Server

La base existente de esta rama es **SGCC_BD**. No reinstalar para actualizar documentación ni ejecutar migraciones históricas. El instalador incluido `database/SGCC_BD_UI11_INSTALACION_COMPLETA.sql` se reserva para instalaciones nuevas; no es el instalador ADMIN externo citado en conversaciones anteriores. Revisar el archivo antes de ejecutar.

La configuración efectiva está en `src/main/resources/application.properties`: JESS:1433, SGCC_BD, puerto HTTP 8082 y conexión integrada por defecto; `SGCC_DB_URL` sobrescribe la conexión. El nombre de esa variable no implica usar SGCC_DB. `HealthService` reconoce también bases históricas SGCC_DB y SGCC_QA.

Para las actividades capturadas con 0 créditos, existe `database/41_SGCC_BD_UI13_14_CREDITOS_CATALOGO.sql`. Ejecutar sólo si procede, previa copia de seguridad y revisión de los nombres. No es necesario para UI13.20.

Los scripts históricos conservan su base original y pueden modificar datos; no ejecutarlos por encontrar una nota vieja. Algunos mensajes de error aún nombran SGCC_DB o scripts históricos no incluidos. Son textos ejecutables, no instrucciones vigentes; consultar al responsable antes de actuar.
