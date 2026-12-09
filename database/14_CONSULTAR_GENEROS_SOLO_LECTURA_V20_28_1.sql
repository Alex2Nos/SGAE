/* SGCC V20.28.1 — DIAGNÓSTICO DE GÉNEROS (SOLO LECTURA)
   USAR: SSMS sobre el servidor correcto. NO inserta, borra ni altera datos.
   POR QUÉ: el SQL de V20.28 terminaba mostrando solamente F, M, NB y OTRO;
   el formulario consulta todas las opciones activas de dbo.genero_catalogo.
*/
USE [SGCC_DB];
GO
SELECT DB_NAME() AS base_actual,
       COUNT(*) AS opciones_totales,
       SUM(CASE WHEN activo=1 THEN 1 ELSE 0 END) AS opciones_activas
FROM dbo.genero_catalogo;

SELECT codigo, nombre, activo
FROM dbo.genero_catalogo
ORDER BY activo DESC,
  CASE UPPER(LTRIM(RTRIM(codigo)))
    WHEN N'F' THEN 0 WHEN N'M' THEN 1
    WHEN N'NB' THEN 2 WHEN N'OTRO' THEN 3 ELSE 4 END,
  CASE WHEN nombre LIKE N'Prefiero no%' OR nombre LIKE N'No especificado%'
    THEN 1 ELSE 0 END,
  nombre ASC, codigo ASC;
GO
