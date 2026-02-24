-- Script de inicialización de la base de datos Gemsky
-- Ejecutar como usuario postgres o superusuario

-- Crear la base de datos si no existe
SELECT 'CREATE DATABASE gemsky_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'gemsky_db')\gexec

-- Conectar a la base de datos gemsky_db
\c gemsky_db

-- Crear extensión para UUID si no existe
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Nota: Las tablas se crearán automáticamente mediante TypeORM con synchronize: true
-- o mediante migraciones en producción

-- Verificar que la base de datos se creó correctamente
SELECT 'Base de datos gemsky_db creada exitosamente' AS status;
