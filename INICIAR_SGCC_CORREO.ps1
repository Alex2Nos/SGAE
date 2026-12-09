# SGCC UI13 - SMTP local para Windows PowerShell 5.1 / PowerShell 7.
# Guarda exclusivamente la credencial SMTP mediante DPAPI (usuario/equipo actual).
# No escribe contrasenas en el proyecto ni cambia SQL Server.
[CmdletBinding()]
param([switch]$Configurar, [switch]$EditarFrontend)
$ErrorActionPreference = 'Stop'
$proyecto = $PSScriptRoot
if (-not (Test-Path -LiteralPath (Join-Path $proyecto 'mvnw.cmd'))) {
    throw 'Coloca este archivo junto a mvnw.cmd, en la carpeta sgcc.'
}
if ($env:OS -ne 'Windows_NT') { throw 'Este script usa la proteccion de credenciales de Windows.' }
$carpeta = Join-Path $env:LOCALAPPDATA 'SGCC\Configuracion'
$archivo = Join-Path $carpeta 'smtp.credential.xml'
if ($Configurar -or -not (Test-Path -LiteralPath $archivo)) {
    Write-Host 'Configuracion local de Gmail para SGCC.'
    $correo = (Read-Host 'Correo Gmail remitente').Trim()
    if ($correo -notmatch '^[^\s@]+@gmail\.com$') { throw 'Introduce un correo Gmail valido.' }
    $segura = Read-Host 'Contrasena de aplicacion de Google (16 caracteres)' -AsSecureString
    $plana = [System.Net.NetworkCredential]::new('', $segura).Password -replace '\s',''
    if ($plana -notmatch '^[a-zA-Z0-9]{16}$') { throw 'Introduce la contrasena de aplicacion de 16 caracteres de Google, no tu contrasena habitual.' }
    $credencial = [pscredential]::new($correo, (ConvertTo-SecureString $plana -AsPlainText -Force))
    $null = New-Item -ItemType Directory -Force -Path $carpeta
    $credencial | Export-Clixml -LiteralPath $archivo
    Remove-Variable plana,segura,credencial -ErrorAction SilentlyContinue
    Write-Host 'Credencial guardada cifrada para este usuario de Windows.' -ForegroundColor Green
}
$credencial = Import-Clixml -LiteralPath $archivo
if ($credencial -isnot [pscredential]) { throw 'La credencial guardada no es valida. Ejecuta el script con -Configurar.' }
$clave = $credencial.GetNetworkCredential().Password
if ([string]::IsNullOrWhiteSpace($clave)) { throw 'No se pudo cargar la credencial. Ejecuta -Configurar.' }
# Las variables SGCC corresponden exactamente a application.properties de UI13.
$variables = @{
    SGCC_SMTP_HOST = 'smtp.gmail.com'; SGCC_SMTP_PORT = '587';
    SGCC_SMTP_AUTH = 'true'; SGCC_SMTP_STARTTLS = 'true';
    SGCC_SMTP_USER = $credencial.UserName; SGCC_EMAIL_FROM = $credencial.UserName;
    SGCC_SMTP_PASSWORD = $clave;
    # Las propiedades canonicas de Spring evitan que un valor antiguo en el entorno
    # prevalezca sobre los placeholders de application.properties.
    SPRING_MAIL_HOST = 'smtp.gmail.com'; SPRING_MAIL_PORT = '587';
    SPRING_MAIL_USERNAME = $credencial.UserName; SPRING_MAIL_PASSWORD = $clave;
    SGCC_MAIL_FROM = $credencial.UserName
}
# No sustituir secretos de HMAC ni generar otros: pueden existir codigos pendientes.
foreach ($nombre in @('SGCC_AUTOREGISTRO_SECRET','SGCC_OTP_SECRET','SGCC_RECOVERY_SECRET')) {
    $valor = [Environment]::GetEnvironmentVariable($nombre, 'Process')
    if ([string]::IsNullOrWhiteSpace($valor) -or $valor.Length -lt 32) {
        Write-Warning "$nombre no esta configurado correctamente. Conserva y carga su valor existente antes de verificar codigos."
    }
}
# No arranca otra instancia si ya existe un proceso escuchando el puerto de SGCC.
$puerto = 8082
if ($env:SGCC_PORT) { $puerto = [int]$env:SGCC_PORT }
$ocupado = Get-NetTCPConnection -LocalPort $puerto -State Listen -ErrorAction SilentlyContinue
if ($ocupado) { throw "El puerto $puerto ya esta ocupado. Deten la instancia anterior con Ctrl+C y vuelve a ejecutar este archivo." }
if ($env:SGCC_DB_URL -and $env:SGCC_DB_URL -notmatch '(?i)(?:^|;)databaseName\s*=\s*SGCC_BD(?:;|$)') {
    throw 'SGCC_DB_URL apunta a otra base. Corrige la variable o retirala para usar SGCC_BD por defecto.'
}
$anterior = @{}
foreach ($nombre in $variables.Keys) {
    $anterior[$nombre] = [Environment]::GetEnvironmentVariable($nombre,'Process')
}
Push-Location -LiteralPath $proyecto
try {
    foreach ($nombre in $variables.Keys) { [Environment]::SetEnvironmentVariable($nombre, [string]$variables[$nombre], 'Process') }
    Write-Host 'SMTP cargado para este arranque. No se imprimen contrasenas.' -ForegroundColor Green
    if (Test-Path -LiteralPath '.\COMPROBAR_SERVICIOS.ps1') { & '.\COMPROBAR_SERVICIOS.ps1' }
    Write-Host 'Iniciando SGCC. Comprueba SMTP desde Administracion > Estado de servicios.'
    # UI13.16: solo modo local. Maven usa los recursos de src/main/resources
    # directamente para editar HTML, CSS y JS sin reiniciar por cada cambio visual.
    if ($EditarFrontend) {
        if ($env:SGCC_BIND_ADDRESS -and $env:SGCC_BIND_ADDRESS -ne '127.0.0.1') {
            throw 'EditarFrontend solo se permite con SGCC_BIND_ADDRESS=127.0.0.1.'
        }
        Write-Host 'Modo de edicion visual local. Guarda los archivos y recarga con Ctrl+F5.' -ForegroundColor Cyan
        & '.\mvnw.cmd' 'spring-boot:run' '-Dspring-boot.run.addResources=true'
    } else {
        & '.\mvnw.cmd' 'spring-boot:run'
    }
    if ($LASTEXITCODE -ne 0) { throw "Maven termino con codigo $LASTEXITCODE." }
} finally {
    foreach ($nombre in $anterior.Keys) { [Environment]::SetEnvironmentVariable($nombre, $anterior[$nombre], 'Process') }
    Pop-Location
    Remove-Variable clave,credencial,variables,anterior -ErrorAction SilentlyContinue
}
