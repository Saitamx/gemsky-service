# Configuración de Supabase para Gemsky Service

## 🔧 Pasos para conectar a Supabase

### 1. Crear archivo `.env`

Crea un archivo `.env` en la raíz de `gemsky-service/` con el siguiente contenido:

```env
# Database - Supabase
DB_HOST=aws-0-us-west-2.pooler.supabase.com
DB_PORT=6543
DB_USERNAME=postgres.wsvibpcgyfasabrvlwtc
DB_PASSWORD=tu-password-de-supabase-aqui
DB_DATABASE=postgres

# JWT
JWT_SECRET=your-secret-key-change-in-production

# Server
PORT=3004
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:3001
```

### 2. Obtener tu contraseña de Supabase

1. Ve a tu proyecto en Supabase
2. Settings → Database
3. Busca "Database password" o "Reset database password"
4. Copia la contraseña y reemplaza `tu-password-de-supabase-aqui` en el `.env`

### 3. Verificar la conexión

Una vez configurado el `.env`, puedes probar la conexión:

```bash
cd gemsky-service
npm run start:dev
```

Si la conexión es exitosa, verás:
```
✅ Conectado a la base de datos
🚀 Application is running on: http://localhost:3004
```

### 4. Crear las tablas

Las tablas se crearán automáticamente cuando inicies el servidor (synchronize: true en desarrollo).

O puedes ejecutar el script de creación de admin que también crea las tablas:

```bash
npm run create-admin
```

### 5. Crear usuario administrador

```bash
npm run create-admin
```

### 6. Insertar productos de ejemplo

```bash
npm run seed-products
```

## 📝 Notas Importantes

- **SSL**: La conexión a Supabase requiere SSL, que ya está configurado automáticamente
- **Pooler**: Estamos usando el Transaction Pooler de Supabase (puerto 6543)
- **Base de datos**: Usa `postgres` como nombre de base de datos (no `gemsky_db`)
- **Synchronize**: En desarrollo está habilitado, en producción deberías usar migraciones

## 🔄 Cambiar entre Supabase y Local

Para cambiar entre Supabase y PostgreSQL local, solo necesitas modificar las variables en `.env`:

**Supabase:**
```env
DB_HOST=aws-0-us-west-2.pooler.supabase.com
DB_PORT=6543
DB_USERNAME=postgres.wsvibpcgyfasabrvlwtc
DB_PASSWORD=tu-password
DB_DATABASE=postgres
```

**Local:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=Ecq2024.
DB_DATABASE=gemsky_db
```

## 🐛 Troubleshooting

### Error: "SSL connection required"
- Verifica que `DB_HOST` contenga `supabase.com` o `pooler.supabase.com`
- El SSL se habilita automáticamente cuando detecta Supabase

### Error: "password authentication failed"
- Verifica que la contraseña en `.env` sea correcta
- Asegúrate de que el usuario sea `postgres.wsvibpcgyfasabrvlwtc`

### Error: "database does not exist"
- Para Supabase, usa `postgres` como nombre de base de datos
- Las tablas se crearán automáticamente con `synchronize: true`
