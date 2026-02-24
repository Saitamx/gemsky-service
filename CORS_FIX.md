# 🔧 Solución de Error CORS

## Problema

Error: `Access to XMLHttpRequest has been blocked by CORS policy`

## Solución Aplicada

Se actualizó `src/main.ts` para incluir las URLs de producción de Vercel en los orígenes permitidos:

- ✅ `https://gemsky-front-web.vercel.app`
- ✅ `https://gemsky-front-backoffice.vercel.app`

## Variables de Entorno en Railway

Asegúrate de tener en Railway:

```env
CORS_ORIGIN=https://gemsky-front-web.vercel.app,https://gemsky-front-backoffice.vercel.app
```

## Después de Actualizar

1. **Haz commit y push** de los cambios al repositorio
2. **Railway detectará los cambios** y hará redeploy automáticamente
3. **Espera a que el deploy termine** (1-2 minutos)
4. **Prueba nuevamente** el login en el backoffice

## Verificar que Funciona

1. Abre: https://gemsky-front-backoffice.vercel.app/login
2. Intenta iniciar sesión con:
   - Email: `admin@gemsky.com`
   - Password: `admin123`

Si el error persiste después del redeploy, verifica:
- Que las URLs en `CORS_ORIGIN` sean exactas (sin espacios, con https)
- Que el backend esté corriendo en Railway
- Los logs de Railway para ver si hay errores
