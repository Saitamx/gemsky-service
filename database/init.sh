#!/bin/bash
# Script Bash para inicializar la base de datos PostgreSQL
# Requiere: PostgreSQL instalado

DB_NAME="gemsky_db"
DB_USER="postgres"
DB_PASSWORD="Ecq2024."
DB_HOST="localhost"
DB_PORT="5432"

echo "🚀 Inicializando base de datos Gemsky..."

# Verificar si PostgreSQL está disponible
if ! command -v psql &> /dev/null; then
    echo "❌ Error: PostgreSQL no está instalado o no está en el PATH"
    exit 1
fi

echo "✅ PostgreSQL encontrado: $(psql --version)"

# Variable de entorno para la contraseña
export PGPASSWORD=$DB_PASSWORD

# Crear la base de datos
echo "📦 Creando base de datos '$DB_NAME'..."

psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d postgres -tc "SELECT 1 FROM pg_database WHERE datname = '$DB_NAME'" | grep -q 1 || \
psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d postgres -c "CREATE DATABASE $DB_NAME;"

if [ $? -eq 0 ]; then
    echo "✅ Base de datos '$DB_NAME' creada exitosamente"
else
    echo "❌ Error al crear la base de datos"
    exit 1
fi

# Crear extensión UUID
echo "🔧 Configurando extensiones..."
psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -c "CREATE EXTENSION IF NOT EXISTS \"uuid-ossp\";"

if [ $? -eq 0 ]; then
    echo "✅ Extensión uuid-ossp creada"
fi

echo ""
echo "✨ Base de datos inicializada correctamente!"
echo ""
echo "📋 Próximos pasos:"
echo "   1. Configura las variables de entorno en .env"
echo "   2. Ejecuta: npm run start:dev"
echo "   3. Las tablas se crearán automáticamente (synchronize: true)"
echo ""

# Limpiar variable de entorno
unset PGPASSWORD
