# 🚀 Inicio Rápido - Gemsky Backend

## 1. Crear la Base de Datos

### Opción A: pgAdmin (Más fácil)
1. Abre pgAdmin 4
2. Conecta al servidor (usuario: `postgres`, password: `Ecq2024.`)
3. Click derecho en "Databases" → "Create" → "Database"
4. Nombre: `gemsky_db`
5. Click en "Save"
6. Abre Query Tool y ejecuta:
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

### Opción B: SQL Shell
```sql
CREATE DATABASE gemsky_db;
\c gemsky_db
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

## 2. Configurar Variables de Entorno

Crea archivo `.env` en `gemsky-service/`:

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

## 3. Instalar Dependencias (si no lo has hecho)

```bash
npm install
```

## 4. Iniciar el Backend

```bash
npm run start:dev
```

El servidor estará disponible en: `http://localhost:3004`
Swagger: `http://localhost:3004/api`

## 5. Crear Usuario Administrador

En otra terminal:

```bash
npm run create-admin
```

Credenciales por defecto:
- Email: `admin@gemsky.com`
- Password: `admin123`

## ✅ Verificar que Todo Funciona

1. Backend corriendo: `http://localhost:3004`
2. Swagger disponible: `http://localhost:3004/api`
3. Login funciona en backoffice: `http://localhost:3001/login`

## 🐛 Troubleshooting

### Error: "la autentificación password falló"
- Verifica que el password en `.env` sea `Ecq2024.`
- Verifica que PostgreSQL esté corriendo

### Error: "database does not exist"
- Crea la base de datos siguiendo el paso 1

### Error: "address already in use :::3004"
- Otro proceso está usando el puerto 3004
- Detén el proceso o cambia el puerto en `.env`
