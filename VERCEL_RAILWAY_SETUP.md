# 🚀 Configuración de Deployment - Gemsky

Guía para desplegar Gemsky en Vercel (frontends) y Railway (backend).

## 📋 Resumen de Deployment

- **gemsky-front-web**: Vercel
- **gemsky-front-backoffice**: Vercel  
- **gemsky-service**: Railway
- **Base de datos**: Supabase

---

## 🔧 1. Backend en Railway (gemsky-service)

### Variables de Entorno en Railway

1. Ve a tu proyecto en Railway
2. Settings → Variables
3. Agrega las siguientes variables:

```env
# Database - Supabase
DB_HOST=aws-0-us-west-2.pooler.supabase.com
DB_PORT=6543
DB_USERNAME=postgres.wsvibpcgyfasabrvlwtc
DB_PASSWORD=tu-password-de-supabase
DB_DATABASE=postgres

# JWT Secret (genera uno seguro)
JWT_SECRET=genera-un-secret-muy-seguro-aqui-minimo-32-caracteres

# Server
PORT=3004
NODE_ENV=production

# CORS - URLs de tus frontends en Vercel
# Reemplaza con tus URLs reales de Vercel
CORS_ORIGIN=https://gemsky-web.vercel.app,https://gemsky-backoffice.vercel.app
```

### Generar JWT Secret seguro

```bash
# En PowerShell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | ForEach-Object {[char]$_})

# O usa un generador online: https://randomkeygen.com/
```

### Configuración de Build en Railway

- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm run start:prod`
- **Root Directory**: `/` (raíz del proyecto)

### Obtener URL del Backend

Después del deploy, Railway te dará una URL como:
```
https://gemsky-service-production.up.railway.app
```

**Guarda esta URL** - la necesitarás para los frontends.

---

## 🌐 2. Frontend Web en Vercel (gemsky-front-web)

### Variables de Entorno en Vercel

1. Ve a tu proyecto en Vercel
2. Settings → Environment Variables
3. Agrega:

```env
NEXT_PUBLIC_API_URL=https://gemsky-service-production.up.railway.app
```

**Reemplaza** `https://gemsky-service-production.up.railway.app` con la URL real de tu backend en Railway.

### Configuración de Build

- **Framework Preset**: Next.js
- **Build Command**: `npm run build` (automático)
- **Output Directory**: `.next` (automático)
- **Install Command**: `npm install` (automático)

### Dominio

Vercel te asignará un dominio como:
```
https://gemsky-web.vercel.app
```

O puedes usar un dominio personalizado.

---

## 🎛️ 3. Backoffice en Vercel (gemsky-front-backoffice)

### Variables de Entorno en Vercel

1. Ve a tu proyecto en Vercel
2. Settings → Environment Variables
3. Agrega:

```env
NEXT_PUBLIC_API_URL=https://gemsky-service-production.up.railway.app
```

**Reemplaza** con la URL real de tu backend en Railway.

### Configuración de Build

- **Framework Preset**: Next.js
- **Build Command**: `npm run build` (automático)
- **Output Directory**: `.next` (automático)
- **Install Command**: `npm install` (automático)

### Dominio

Vercel te asignará un dominio como:
```
https://gemsky-backoffice.vercel.app
```

---

## 🔄 4. Actualizar CORS en Railway

Después de obtener las URLs de Vercel, actualiza la variable `CORS_ORIGIN` en Railway:

```env
CORS_ORIGIN=https://gemsky-web.vercel.app,https://gemsky-backoffice.vercel.app
```

**Importante**: Incluye ambas URLs separadas por coma, sin espacios.

---

## 📝 5. Checklist de Deployment

### Backend (Railway)
- [ ] Variables de entorno configuradas
- [ ] JWT_SECRET generado y configurado
- [ ] DB_PASSWORD de Supabase configurado
- [ ] CORS_ORIGIN con URLs de Vercel
- [ ] Deploy exitoso
- [ ] URL del backend obtenida

### Frontend Web (Vercel)
- [ ] NEXT_PUBLIC_API_URL configurado con URL de Railway
- [ ] Deploy exitoso
- [ ] URL de Vercel obtenida

### Backoffice (Vercel)
- [ ] NEXT_PUBLIC_API_URL configurado con URL de Railway
- [ ] Deploy exitoso
- [ ] URL de Vercel obtenida

### Post-Deploy
- [ ] CORS_ORIGIN actualizado en Railway con URLs de Vercel
- [ ] Crear usuario admin: `npm run create-admin` (en Railway o localmente)
- [ ] Insertar productos: `npm run seed-products` (en Railway o localmente)
- [ ] Probar login en backoffice
- [ ] Probar catálogo en frontend web

---

## 🐛 Troubleshooting

### Error CORS en producción
- Verifica que `CORS_ORIGIN` en Railway incluya las URLs exactas de Vercel
- Asegúrate de que no haya espacios en las URLs
- Verifica que las URLs sean HTTPS

### Error de conexión a la base de datos
- Verifica que `DB_PASSWORD` sea correcto
- Verifica que `DB_HOST` y `DB_PORT` sean correctos
- Asegúrate de que Supabase permita conexiones desde Railway

### Frontend no puede conectar al backend
- Verifica que `NEXT_PUBLIC_API_URL` sea la URL correcta de Railway
- Verifica que el backend esté corriendo en Railway
- Revisa los logs de Railway para errores

---

## 🔐 Seguridad

- **Nunca** commitees archivos `.env` al repositorio
- Usa variables de entorno en las plataformas de deployment
- Genera un `JWT_SECRET` fuerte y único
- Mantén la contraseña de Supabase segura
- En producción, usa `NODE_ENV=production`
