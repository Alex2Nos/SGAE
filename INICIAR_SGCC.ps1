# GUIA FACIL SGCC V20.25 | INSTRUCCIONES PARA ALGUIEN QUE EMPIEZA
# ESTE ARCHIVO INICIA LA APLICACIÓN EN WINDOWS; no dibuja pantallas ni menús.
# Para cambiar un título o botón NO lo edites.
# El servidor/base usados para pruebas deben ser los autorizados por tu equipo.
# Si no sabes qué hace un parámetro, no lo cambies sin consultar.
# SGCC V20.18 | Inicio desde PowerShell; la ruta SGCC_DB_URL se pasa a Spring Boot.
# Edita -Servidor/-NombreBD sin cambiar la URL JDBC a SQL Server; usar SGCC_QA para pruebas.
# SGCC | Inicio Windows. Depende de PowerShell, Java 21, Maven Wrapper, SQL Server/SGCC_DB.
# Configura SGCC_DB_URL sin guardar contraseñas en este archivo.
param(
    [string]$Servidor = "JESS,1433",
    [string]$NombreBD = "SGCC_DB",
    [int]$Puerto = 8082,
    [switch]$Produccion,
    [switch]$AccesoMatriculaLocal
)
$ErrorActionPreference = 'Stop'
# V20.30.12: no combinar la consulta sin contraseña con publicación ni túneles.
if ($Produccion -and $AccesoMatriculaLocal) { throw "La consulta por matrícula no se permite en producción." }
$env:SGCC_ACCESO_MATRICULA_LOCAL = "false"
$env:SGCC_BIND_ADDRESS = "0.0.0.0"
if ($AccesoMatriculaLocal) {
    $env:SGCC_ACCESO_MATRICULA_LOCAL = "true"
    $env:SGCC_BIND_ADDRESS = "127.0.0.1"
    $env:SGCC_FORWARD_HEADERS_STRATEGY = "none"
    Write-Warning "Inscripción de nuevo ingreso sin contraseña. Usa el navegador de esta PC supervisada; no publiques ni conectes túneles/proxies."
}

Set-Location $PSScriptRoot
# El JDBC SQL Server usa dos puntos para el puerto. SSMS acepta coma.
$ServidorJDBC = $Servidor.Replace(",", ":")
# SGCC V20.27: pruebas locales conservan el comportamiento anterior.
# Producción exige verificar certificados y obliga cookies Secure con URL HTTPS.
$ConfiarCertificado = "true"
if ($Produccion) {
    if (-not $env:SGCC_PUBLIC_URL -or -not $env:SGCC_PUBLIC_URL.StartsWith("https://")) {
        throw "Para -Produccion configura SGCC_PUBLIC_URL con una URL https:// válida."
    }
    $ConfiarCertificado = "false"
    $env:SGCC_COOKIE_SECURE = "true"
    Write-Host "Modo producción: cookies Secure y validación de certificado SQL activadas."
} else {
    # V20.29.1: evitar arrastrar cookie Secure de una sesion previa al arranque HTTP local.
    $env:SGCC_COOKIE_SECURE = "false"
    Write-Warning "MODO LOCAL/PRUEBAS. Para publicar utiliza -Produccion y HTTPS real."
}
$env:SGCC_DB_URL = "jdbc:sqlserver://$ServidorJDBC;databaseName=$NombreBD;encrypt=true;trustServerCertificate=$ConfiarCertificado;integratedSecurity=true"
$env:SGCC_PORT = "$Puerto"
Write-Host "SGCC conectado a $Servidor / $NombreBD (puerto $Puerto)"
.\mvnw.cmd spring-boot:run
if ($LASTEXITCODE -ne 0) { throw "SGCC no pudo iniciar (Maven: $LASTEXITCODE). Revisa la causa anterior." }
