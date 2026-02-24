# Script PowerShell para inicializar la base de datos PostgreSQL
# Requiere: PostgreSQL instalado y en el PATH

$DB_NAME = "gemsky_db"
$DB_USER = "postgres"
$DB_PASSWORD = "Ecq2024."
$DB_HOST = "localhost"
$DB_PORT = "5432"

Write-Host "Inicializando base de datos Gemsky..." -ForegroundColor Cyan

# Verificar si PostgreSQL esta disponible
try {
    $psqlVersion = psql --version
    Write-Host "PostgreSQL encontrado: $psqlVersion" -ForegroundColor Green
} catch {
    Write-Host "Error: PostgreSQL no esta en el PATH" -ForegroundColor Red
    Write-Host "Asegurate de que PostgreSQL este instalado y en el PATH" -ForegroundColor Yellow
    exit 1
}

# Variable de entorno para la contraseña
$env:PGPASSWORD = $DB_PASSWORD

# Crear la base de datos
Write-Host "Creando base de datos $DB_NAME..." -ForegroundColor Cyan

try {
    # Verificar si la base de datos ya existe
    $dbExists = psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d postgres -tAc "SELECT 1 FROM pg_database WHERE datname='$DB_NAME'" 2>&1
    
    if ($dbExists -eq "1") {
        Write-Host "La base de datos $DB_NAME ya existe" -ForegroundColor Yellow
    } else {
        # Crear la base de datos
        psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d postgres -c "CREATE DATABASE $DB_NAME;" 2>&1 | Out-Null
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "Base de datos $DB_NAME creada exitosamente" -ForegroundColor Green
        } else {
            Write-Host "Error al crear la base de datos" -ForegroundColor Red
            Remove-Item Env:\PGPASSWORD
            exit 1
        }
    }
} catch {
    Write-Host "Error al crear la base de datos: $_" -ForegroundColor Red
    Remove-Item Env:\PGPASSWORD
    exit 1
}

# Crear extension UUID
Write-Host "Configurando extensiones..." -ForegroundColor Cyan
try {
    psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -c "CREATE EXTENSION IF NOT EXISTS uuid-ossp;" 2>&1 | Out-Null
    Write-Host "Extension uuid-ossp creada" -ForegroundColor Green
} catch {
    Write-Host "Advertencia al crear extension: $_" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Base de datos inicializada correctamente!" -ForegroundColor Green
Write-Host ""
Write-Host "Proximos pasos:" -ForegroundColor Cyan
Write-Host "  1. Configura las variables de entorno en .env" -ForegroundColor White
Write-Host "  2. Ejecuta: npm run start:dev" -ForegroundColor White
Write-Host "  3. Las tablas se crearan automaticamente" -ForegroundColor White
Write-Host ""

# Limpiar variable de entorno
Remove-Item Env:\PGPASSWORD
