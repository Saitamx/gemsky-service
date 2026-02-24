# Gemsky Service

Backend service para la plataforma de gestión de joyas y accesorios Gemsky.

## 🚀 Características

- **Autenticación JWT** con rol de administrador
- **Gestión de productos** (joyas y accesorios) con múltiples categorías
- **Sistema de reservas** para clientes
- **API RESTful** con documentación Swagger
- **TypeORM** con PostgreSQL
- **Validación** con class-validator

## 🛠️ Stack Tecnológico

- **Framework**: NestJS
- **Base de datos**: PostgreSQL
- **ORM**: TypeORM
- **Autenticación**: JWT (Passport)
- **Validación**: class-validator, class-transformer
- **Documentación**: Swagger

## 📋 Prerrequisitos

- Node.js 18+
- PostgreSQL 12+
- Yarn (recomendado)

## 🔧 Instalación

1. **Instalar dependencias**
```bash
yarn install
```

2. **Configurar variables de entorno**
Crear archivo `.env` basado en `.env.example`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=gemsky_db
JWT_SECRET=your-secret-key-change-in-production
PORT=3004
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

3. **Crear base de datos**
```sql
CREATE DATABASE gemsky_db;
```

4. **Ejecutar en desarrollo**
```bash
yarn start:dev
```

La aplicación estará disponible en `http://localhost:3004`
La documentación Swagger estará disponible en `http://localhost:3004/api`

## 📚 Endpoints Principales

### Autenticación
- `POST /auth/login` - Iniciar sesión

### Productos (requiere autenticación admin)
- `GET /products` - Listar productos
- `GET /products/:id` - Obtener producto
- `POST /products` - Crear producto
- `PATCH /products/:id` - Actualizar producto
- `PATCH /products/:id/status` - Actualizar estado
- `DELETE /products/:id` - Dar de baja producto

### Reservas
- `POST /reservations` - Crear reserva (público)
- `GET /reservations` - Listar reservas (admin)
- `GET /reservations/:id` - Obtener reserva (admin)
- `PATCH /reservations/:id/contacted` - Marcar como contactada (admin)
- `DELETE /reservations/:id` - Eliminar reserva (admin)

## 🔐 Crear Usuario Admin

Para crear un usuario administrador, puedes usar un script de seed o crear uno manualmente en la base de datos. El password debe estar hasheado con bcrypt.

## 📁 Estructura del Proyecto

```
gemsky-service/
├── src/
│   ├── entities/          # Entidades TypeORM
│   ├── modules/           # Módulos de la aplicación
│   │   ├── auth/         # Autenticación
│   │   ├── products/     # Productos
│   │   └── reservations/ # Reservas
│   ├── app.module.ts     # Módulo principal
│   └── main.ts           # Punto de entrada
├── package.json
└── tsconfig.json
```
