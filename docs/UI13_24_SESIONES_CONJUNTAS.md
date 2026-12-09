# UI13.24 — Sesiones deportivas conjuntas

Base: UI13.23. Se conserva SGCC_BD, sus grupos, horarios, cupos, inscripciones y estados. La actualización no unifica ni crea lugares, ni activa grupos.

## Instalar sobre la base existente
1. Detener SGCC y respaldar SGCC_BD.
2. Ejecutar íntegramente `database/42_SGCC_BD_UI13_24_SESIONES_CONJUNTAS.sql` en SSMS. Agrega `grupo.sesion_conjunta` (bit, default 0) y un trigger de protección de activaciones/ediciones de reservas vigentes. Es repetible. No ejecutar el instalador completo sobre datos existentes.
3. Reemplazar el proyecto con el ZIP completo; conservar configuración local de conexión y correo. Arrancar mediante el script habitual. Ctrl+F5.
4. Jefatura > Oferta > Grupos y cupos > Editar Vóleibol femenil B1. Marcar «Autorizar sesión deportiva conjunta» y guardar en Planeación. Repetir con Vóleibol varonil B1. Al guardar el primero puede seguir apareciendo advertencia hasta autorizar el segundo; volver a comprobar el primero. No activar hasta confirmar con el departamento.

## Reglas
- Mismo docente: máximo dos grupos simultáneos, ambos autorizados, categoría deportiva, misma disciplina (se reconoce el sufijo femenil/varonil/femenino/masculino), mismo lugar y bloque exacto. Nunca se fusionan expedientes.
- Domo ITCH – Cancha: dos canchas por disciplina (básquetbol o vóleibol). El valor del catálogo se interpreta como capacidad por cancha; la exportación anterior mostraba 30 por lugar. Verificar físicamente esa interpretación antes de publicar. Dos grupos de 20 son admisibles con capacidad 30 por cancha. No se aumenta la capacidad guardada ni se permite un tercer grupo simultáneo. No se habilita mezcla simultánea de deportes distintos sin confirmar la configuración física.
- Otros lugares: se mantiene la reserva exclusiva, salvo sesión conjunta autorizada con suma de cupos dentro de la capacidad del lugar. No se autoriza por coincidencia del nombre en una categoría cultural.
- Las propuestas en Planeación conservan advertencias; las activaciones se validan en Java. El nuevo trigger valida reservas de grupos activos del periodo vigente en SQL, incluso ante actualización directa del grupo. Para SQL directo, los horarios relacionados deben tener formato semanal canónico; se bloquean los horarios legados ambiguos en lugar de asumir sus días.
- Los ajustes temporales de Horarios y lugares conservan las restricciones anteriores: no se habilita todavía la reprogramación conjunta automática de dos grupos. No editar directamente las tablas de sesiones para evitar controles. Los cambios de catálogos por SQL directo quedan fuera de este trigger; no alterar las capacidades/disciplinas sin revisar las reservas.

## Localizador para mantenimiento
- `HorarioSemanal.java`: regla de colisión semanal, capacidad y disciplina. La sobrecarga de cuatro parámetros conserva pruebas legadas; ambos editores reales llaman a la de cinco parámetros.
- `JefeDepartamentoService.java`: revalidación al cambiar autorización, actividad, capacidad, lugar, docente u horario; protección histórica.
- `OfertaGestionService.java`: mismo criterio en el editor legado.
- `JefeDepartamentoCatalogo.java`: definición del campo persistente.
- `vistas/jefatura/pestanas/grupos/formulario.html`, `js/catalogos-comunes/08-open-form.js`, `js/formularios-comunes/10-render-inscripcion-form.js` y `css/grupos.css`: etiqueta, casilla, envío de true/false y estilos.
- `database/42_...sql`: migración. El instalador completo incluye la columna y trigger para una base nueva.

## Verificación realizada y pendiente
- 214/214 pruebas Node de regresión existentes (se actualizó la expectativa de los campos de la plantilla).
- 16/16 casos Java ejecutables del nuevo validador (`tools/VerificarSesionesConjuntas.java`).
- 106 archivos Java: análisis sintáctico correcto. Dos JS modificados: `node --check` correcto.
- Pendiente: compilación Maven con Spring, ejecución de migración y pruebas de integración SQL Server reales, prueba del formulario con sesión autenticada. No se dispone de la instancia del usuario ni Maven/dependencias en este entorno. No se afirma que estas pruebas se hayan realizado.
