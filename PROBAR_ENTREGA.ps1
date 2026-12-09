# SGCC V20.30.13-UI13 | Prueba de humo de solo lectura. Servidor debe estar iniciado.
# No prueba credenciales ni guarda datos; revisa rutas y control de acceso sin sesion.
param([string]$Url='http://localhost:8082',[string]$BaseEsperada='SGCC_BD')
$ErrorActionPreference='Stop'
$Url=$Url.TrimEnd('/')
function Estado([string]$Ruta) {
    try { $r=Invoke-WebRequest -Uri ($Url+$Ruta) -UseBasicParsing -TimeoutSec 20 -ErrorAction Stop; return [int]$r.StatusCode }
    catch { if($_.Exception.Response){return [int]$_.Exception.Response.StatusCode}; throw }
}
$health=Invoke-RestMethod -Uri "$Url/api/health" -TimeoutSec 20
if($health.status -ne 'ok' -or $health.database -ne $BaseEsperada -or $health.version -ne '20.30.13-UI13') {throw "Servidor/base/version incorrectos. Esperado: SGCC V20.30.13-UI13 / $BaseEsperada."}
Write-Host "OK: SGCC V$($health.version) en $($health.database)" -ForegroundColor Green
foreach($ruta in @('/','/admin.html','/jefe.html','/secretaria.html','/maestro.html','/alumno.html','/vistas/alumno/js/creditos.js','/compartido/js/creditos-gestion.js')){
    $codigo=Estado $ruta
    if($codigo -ne 200){throw "Ruta $ruta : HTTP $codigo (se esperaba 200)"}
    Write-Host "OK: $ruta" -ForegroundColor Green
}
foreach($ruta in @('/api/auth/me','/api/alumno/creditos','/api/secretaria/creditos','/api/mis-inscripciones','/api/alumno/expediente')){
    $codigo=Estado $ruta
    if($codigo -notin @(401,403)){throw "Proteccion $ruta : HTTP $codigo (se esperaba 401 o 403)"}
    Write-Host "OK: $ruta protegido sin sesion ($codigo)" -ForegroundColor Green
}
Write-Host 'Prueba de humo terminada. Todavia faltan pruebas autenticadas por rol y SQL/concurrencia.'
