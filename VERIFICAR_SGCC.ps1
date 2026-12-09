# SGCC V20.27 | Herramienta para usuarios sin experiencia: NO modifica SQL Server.
# Ejecuta desde PowerShell: powershell -ExecutionPolicy Bypass -File .\VERIFICAR_SGCC.ps1
param([switch]$SinTests)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
Write-Host "=======================================\nSGCC UI13.38 | VERIFICACION LOCAL\n======================================="
if (-not (Get-Command java -ErrorAction SilentlyContinue)) { throw "Instala JDK 21 y vuelve a ejecutar." }
java -version
if (-not (Test-Path '.\mvnw.cmd')) { throw "Falta mvnw.cmd; el ZIP esta incompleto." }
if (-not (Test-Path '.\pom.xml')) { throw "Abre PowerShell dentro de la carpeta del proyecto SGCC." }
Write-Host "Proyecto Maven localizado."
if (Get-Command node -ErrorAction SilentlyContinue) {
  $errores = 0
  Get-ChildItem '.\src\main\resources\static' -Recurse -Filter *.js | ForEach-Object {
    & node --check $_.FullName 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) { Write-Warning "Error JavaScript: $($_.FullName)"; $errores++ }
  }
  if ($errores -gt 0) { throw "Hay errores de sintaxis JavaScript: $errores" }
  Write-Host "JavaScript: sintaxis OK."
  $pruebas = @(Get-ChildItem '.\tests' -Filter '*.cjs' | ForEach-Object { $_.FullName })
  if ($pruebas.Count -eq 0) { throw "Faltan pruebas Node." }
  & node --test @pruebas
  if ($LASTEXITCODE -ne 0) { throw "Fallo una prueba Node." }
} else { Write-Warning "Node.js no instalado; la comprobacion opcional de JS se omitio." }
if (-not (Get-Command javac -ErrorAction SilentlyContinue)) { throw "Falta javac; instala JDK 21 completo." }
& java '.\tools\verificacion\VerificarSintaxisJava.java' '.\src\main\java'
if ($LASTEXITCODE -ne 0) { throw "Error de sintaxis Java en fuentes." }
& java '.\tools\verificacion\VerificarSintaxisJava.java' '.\src\test\java'
if ($LASTEXITCODE -ne 0) { throw "Error de sintaxis Java en pruebas." }
$temporal=Join-Path ([System.IO.Path]::GetTempPath()) ('sgcc-check-'+[guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $temporal | Out-Null
try {
  $clases=@('VerificarCreditosV2029','VerificarNombresGrupo','VerificarReglasV20288','VerificarTelefonoUnico','VerificarV20291','VerificarV20304')
  $fuentes=@($clases | ForEach-Object { Join-Path $PSScriptRoot ('tools\verificacion\'+$_+'.java') })
  & javac --release 21 -encoding UTF-8 -d $temporal -sourcepath '.\src\main\java' @fuentes
  if ($LASTEXITCODE -ne 0) { throw "No compilaron las pruebas Java aisladas." }
  foreach($clase in $clases){
    & java -cp $temporal $clase
    if ($LASTEXITCODE -ne 0) { throw "Fallo $clase" }
  }
} finally { Remove-Item -LiteralPath $temporal -Recurse -Force }
if (-not $SinTests) {
  Write-Host "Ejecutando pruebas Maven (requiere dependencias descargadas)..."
  & .\mvnw.cmd clean verify
  if ($LASTEXITCODE -ne 0) { throw "Maven devolvio un error. Revisa el mensaje anterior." }
}
Write-Host "FIN. Esto NO demuestra conexión a SQL Server ni pruebas funcionales por rol."
