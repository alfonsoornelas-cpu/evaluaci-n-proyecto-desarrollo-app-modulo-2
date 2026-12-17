# ============================================================
# COCESNA-Vehiculos
# Entorno de desarrollo NativeScript / Angular / Android
# ============================================================

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "       COCESNA-Vehiculos - Entorno de Desarrollo" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# ------------------------------------------------------------
# Rutas principales
# ------------------------------------------------------------

$env:PROJECT_HOME = "C:\Users\ulises.palma\COCESNA-Vehiculos"

$env:NVM_HOME = "C:\Users\ulises.palma\AppData\Local\nvm"
$env:NVM_SYMLINK = "C:\nvm4w\nodejs"

$env:ANDROID_HOME = "C:\Users\ulises.palma\AppData\Local\Android\Sdk"
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME

$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-21.0.12.101-hotspot"

# ------------------------------------------------------------
# PATH
# ------------------------------------------------------------

$env:Path = @(
    $env:NVM_HOME
    $env:NVM_SYMLINK
    "$env:JAVA_HOME\bin"
    "$env:ANDROID_HOME\platform-tools"
    "$env:ANDROID_HOME\emulator"
    "$env:ANDROID_HOME\cmdline-tools\latest\bin"
    $env:Path
) -join ";"

# ------------------------------------------------------------
# Ir al proyecto
# ------------------------------------------------------------

Set-Location $env:PROJECT_HOME

# ------------------------------------------------------------
# Mostrar entorno
# ------------------------------------------------------------

Write-Host "Proyecto :" -NoNewline
Write-Host " $env:PROJECT_HOME" -ForegroundColor Green

Write-Host "Node     :" -NoNewline
node --version

Write-Host "NPM      :" -NoNewline
npm --version

Write-Host "Java     :" -NoNewline
$javaVersion = & java -version 2>&1 | Select-Object -First 1
Write-Host " $javaVersion"
Write-Host "Android  :" -NoNewline
Write-Host " $env:ANDROID_HOME" -ForegroundColor Green

Write-Host "NVM      :" -NoNewline
Write-Host " $env:NVM_HOME" -ForegroundColor Green

Write-Host ""

# ------------------------------------------------------------
# Verificaciones
# ------------------------------------------------------------

Write-Host "Verificando herramientas..." -ForegroundColor Yellow
Write-Host ""

$herramientas = @(
    "node",
    "npm",
    "java",
    "adb",
    "emulator",
    "tns"
)

foreach ($herramienta in $herramientas) {

    if (Get-Command $herramienta -ErrorAction SilentlyContinue) {
        Write-Host "  [OK] $herramienta" -ForegroundColor Green
    }
    else {
        Write-Host "  [--] $herramienta NO encontrada" -ForegroundColor Red
    }
}

# ------------------------------------------------------------
# Información NativeScript
# ------------------------------------------------------------

Write-Host ""
Write-Host "NativeScript:" -ForegroundColor Yellow
tns --version

Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host "              ENTORNO LISTO PARA TRABAJAR" -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""

Write-Host "Proyecto actual:" -ForegroundColor Cyan
Write-Host "  $env:PROJECT_HOME"

Write-Host ""
Write-Host "Comandos habituales:" -ForegroundColor Cyan
Write-Host "  tns doctor android"
Write-Host "  tns run android"
Write-Host "  tns build android"
Write-Host ""
$env:BACKEND_HOME = "$env:PROJECT_HOME\backend"
$env:API_PORT = "3000"
$env:NGROK_PORT = $env:API_PORT