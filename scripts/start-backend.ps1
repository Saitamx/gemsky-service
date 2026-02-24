# Script para iniciar el backend Gemsky
# Verifica que la base de datos exista y luego inicia el servidor

Write-Host "🚀 Iniciando backend Gemsky..." -ForegroundColor Cyan

# Verificar si existe archivo .env
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  No se encontró archivo .env" -ForegroundColor Yellow
    Write-Host "   Creando archivo .env con valores por defecto..." -ForegroundColor Yellow
    
    @"
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=Ecq2024.
DB_DATABASE=gemsky_db
JWT_SECRET=your-secret-key-change-in-production
PORT=3004
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
"@ | Out-File -FilePath ".env" -Encoding utf8
    
    Write-Host "✅ Archivo .env creado" -ForegroundColor Green
}

# Verificar conexión a la base de datos
Write-Host "🔍 Verificando conexión a la base de datos..." -ForegroundColor Cyan

$env:PGPASSWORD = "Ecq2024."
$dbCheck = psql -h localhost -p 5432 -U postgres -d gemsky_db -tAc "SELECT 1" 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Base de datos conectada correctamente" -ForegroundColor Green
} else {
    Write-Host "❌ Error al conectar a la base de datos" -ForegroundColor Red
    Write-Host "   Ejecuta primero: .\database\init.ps1" -ForegroundColor Yellow
    Remove-Item Env:\PGPASSWORD
    exit 1
}

Remove-Item Env:\PGPASSWORD

# Verificar si node_modules existe
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Instalando dependencias..." -ForegroundColor Cyan
    npm install
}

# Iniciar el servidor
Write-Host ""
Write-Host "🚀 Iniciando servidor en modo desarrollo..." -ForegroundColor Cyan
Write-Host ""

npm run start:dev
