# 🚀 Deploy en Railway - Gemsky Service

## Variables de Entorno

En Railway, ve a tu proyecto → **Settings → Variables** y agrega:

```env
# Database - Supabase
DB_HOST=aws-0-us-west-2.pooler.supabase.com
DB_PORT=6543
DB_USERNAME=postgres.wsvibpcgyfasabrvlwtc
DB_PASSWORD=tu-password-de-supabase
DB_DATABASE=postgres

# JWT Secret (genera uno seguro de al menos 32 caracteres)
JWT_SECRET=genera-un-secret-muy-seguro-aqui

# Server
PORT=3004
NODE_ENV=production

# CORS - URLs de tus frontends en Vercel
# Actualiza después de obtener las URLs de Vercel
CORS_ORIGIN=https://gemsky-web.vercel.app,https://gemsky-backoffice.vercel.app
```

## Generar JWT Secret

```bash
# PowerShell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | ForEach-Object {[char]$_})
```

O usa: https://randomkeygen.com/

## Configuración de Build

- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm run start:prod`
- **Root Directory**: `/` (raíz del proyecto)

## Deploy

1. Conecta tu repositorio a Railway
2. Selecciona el directorio `gemsky-service`
3. Agrega todas las variables de entorno
4. Railway detectará automáticamente Node.js
5. Deploy

## Obtener URL

Después del deploy, Railway te dará una URL como:
```
https://gemsky-service-production.up.railway.app
```

**Guarda esta URL** - la necesitarás para configurar los frontends en Vercel.

## Post-Deploy

Después del primer deploy, ejecuta estos comandos (puedes hacerlo desde Railway CLI o localmente con las variables de producción):

```bash
# Crear usuario admin
npm run create-admin

# Insertar productos de ejemplo
npm run seed-products
```

## Actualizar CORS

Después de obtener las URLs de Vercel, actualiza `CORS_ORIGIN` en Railway con las URLs reales de tus frontends.
