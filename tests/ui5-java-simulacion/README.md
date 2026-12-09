Pruebas independientes con dependencias simuladas, no incluir en src/main/java ni en src/test/java.
Desde raíz sgcc en PowerShell (requiere JDK 21):
```
$salida = Join-Path $env:TEMP 'sgcc-ui5-qa'
New-Item -ItemType Directory -Force $salida | Out-Null
$mock = Get-ChildItem tests/ui5-java-simulacion -Recurse -Filter *.java | ForEach-Object FullName
javac -encoding UTF-8 -d $salida $mock src/main/java/sgcc/modulos/jefatura/ProgramacionService.java src/main/java/sgcc/modulos/jefatura/HorarioSemanal.java src/main/java/sgcc/modulos/jefatura/BloqueoHorario.java
java -cp $salida TestHorarioUI5
java -cp $salida sgcc.modulos.jefatura.PruebaProgramacion
```
El repositorio simulado no valida sintaxis T-SQL, integridad referencial, permisos SQL reales ni transacciones Spring reales. No sustituye `mvnw.cmd clean test` ni la aceptación con SQL Server.
