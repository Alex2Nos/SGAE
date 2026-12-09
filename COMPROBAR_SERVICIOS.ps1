# SGCC V20.30: solo revisa variables de esta sesión; nunca imprime credenciales.
# No envía mensajes, no cambia SQL, no genera ni reemplaza secretos.
$ErrorActionPreference = 'Stop'
$variables = @('SGCC_SMTP_HOST','SGCC_EMAIL_FROM','SGCC_SMTP_USER','SGCC_SMTP_PASSWORD','SGCC_AUTOREGISTRO_SECRET','SGCC_OTP_SECRET','SGCC_RECOVERY_SECRET','SGCC_SMS_ACCOUNT_SID','SGCC_SMS_AUTH_TOKEN','SGCC_SMS_FROM')
foreach ($nombre in $variables) {
    $valor = [Environment]::GetEnvironmentVariable($nombre)
    $ok = -not [string]::IsNullOrWhiteSpace($valor)
    if ($nombre -in @('SGCC_SMTP_USER','SGCC_SMTP_PASSWORD') -and $env:SGCC_SMTP_AUTH -eq 'false') {
        Write-Host "$nombre : NO REQUERIDO (SMTP_AUTH=false)"; continue
    }
    if ($ok -and $nombre -in @('SGCC_AUTOREGISTRO_SECRET','SGCC_OTP_SECRET','SGCC_RECOVERY_SECRET')) { $ok = $valor.Length -ge 32 }
    if ($ok -and $nombre -eq 'SGCC_SMS_ACCOUNT_SID') { $ok = $valor -cmatch '^AC[0-9a-fA-F]{32}$' }
    if ($ok -and $nombre -eq 'SGCC_SMS_FROM') { $ok = $valor -match '^\+[1-9][0-9]{6,14}$' }
    if ($ok) { Write-Host "$nombre : CONFIGURADO" -ForegroundColor Green }
    else {
        if ($nombre -like 'SGCC_SMS_*' -or $nombre -eq 'SGCC_OTP_SECRET') {
            Write-Host "$nombre : FALTA (solo procesos que requieren SMS/OTP)" -ForegroundColor Yellow
        } else { Write-Host "$nombre : FALTA O FORMATO INCORRECTO" -ForegroundColor Yellow }
    }
}
Write-Host 'Padron ordinario: SMTP y SGCC_AUTOREGISTRO_SECRET. No requiere Twilio.'
Write-Host 'Solo revisa configuracion. En Administracion > Estado de servicios usa Comprobar conexiones.'
