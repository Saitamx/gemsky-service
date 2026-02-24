# Scripts de Inicialización de Base de Datos

Scripts para crear y configurar la base de datos PostgreSQL para Gemsky.

## 📋 Requisitos

- PostgreSQL instalado y corriendo
- Usuario `postgres` con permisos para crear bases de datos
- Password por defecto: `Ecq2024.` (configurable en los scripts)

## 🚀 Uso

### Opción 1: PowerShell (Windows)

```powershell
cd gemsky-service/database
.\init.ps1
```

### Opción 2: Bash (Linux/Mac)

```bash
cd gemsky-service/database
chmod +x init.sh
./init.sh
```

### Opción 3: SQL Directo

```bash
psql -U postgres -f init.sql
```

O manualmente:

```sql
-- Conectar a PostgreSQL
psql -U postgres

-- Crear la base de datos
CREATE DATABASE gemsky_db;

-- Conectar a la nueva base de datos
\c gemsky_db

-- Crear extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

## ⚙️ Configuración

Si necesitas cambiar las credenciales, edita los scripts y modifica:

- `DB_NAME`: Nombre de la base de datos (default: `gemsky_db`)
- `DB_USER`: Usuario de PostgreSQL (default: `postgres`)
- `DB_PASSWORD`: Contraseña (default: `Ecq2024.`)
- `DB_HOST`: Host (default: `localhost`)
- `DB_PORT`: Puerto (default: `5432`)

## 📝 Notas

- Las tablas se crearán automáticamente cuando inicies el backend con `npm run start:dev` (synchronize: true en desarrollo)
- En producción, usa migraciones de TypeORM en lugar de synchronize

## 🔍 Verificar

Para verificar que la base de datos se creó correctamente:

```sql
psql -U postgres -c "\l" | grep gemsky_db
```

O conectarte directamente:

```bash
psql -U postgres -d gemsky_db
```
