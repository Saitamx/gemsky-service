# Instrucciones para Crear la Base de Datos

## Opción 1: Usando pgAdmin (Recomendado para Windows)

1. Abre **pgAdmin 4**
2. Conecta al servidor PostgreSQL (usuario: `postgres`, password: `Ecq2024.`)
3. Click derecho en "Databases" → "Create" → "Database"
4. Nombre: `gemsky_db`
5. Click en "Save"

Luego ejecuta este SQL en la base de datos creada:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

## Opción 2: Usando línea de comandos SQL

1. Abre **SQL Shell (psql)** o **pgAdmin Query Tool**
2. Ejecuta:

```sql
-- Crear la base de datos
CREATE DATABASE gemsky_db;

-- Conectar a la nueva base de datos
\c gemsky_db

-- Crear extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

## Opción 3: Agregar PostgreSQL al PATH

Si prefieres usar el script PowerShell:

1. Encuentra la ubicación de PostgreSQL (normalmente: `C:\Program Files\PostgreSQL\15\bin`)
2. Agrega esa ruta al PATH del sistema:
   - Windows + R → `sysdm.cpl` → Pestaña "Avanzado" → "Variables de entorno"
   - Edita "Path" en "Variables del sistema"
   - Agrega: `C:\Program Files\PostgreSQL\15\bin` (ajusta la versión)
3. Reinicia PowerShell
4. Ejecuta: `.\database\init.ps1`

## Verificar que la base de datos existe

```sql
-- En psql o pgAdmin
\l
-- Deberías ver gemsky_db en la lista
```

## Próximos Pasos

Una vez creada la base de datos:

1. **Configurar variables de entorno** (crear archivo `.env` en `gemsky-service/`):
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=Ecq2024.
DB_DATABASE=gemsky_db
JWT_SECRET=your-secret-key-change-in-production
PORT=3004
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

2. **Iniciar el backend**:
```bash
cd gemsky-service
npm run start:dev
```

Las tablas se crearán automáticamente cuando el backend se inicie (synchronize: true en desarrollo).

3. **Crear usuario admin**:
```bash
npm run create-admin
```
