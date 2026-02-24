# 📋 Instrucciones para Ejecutar Script SQL en Supabase

## 🚀 Pasos para Ejecutar el Script

### 1. Acceder al SQL Editor de Supabase

1. Ve a tu proyecto en [Supabase Dashboard](https://app.supabase.com)
2. En el menú lateral, haz clic en **SQL Editor**
3. Haz clic en **New Query**

### 2. Ejecutar el Script

1. Abre el archivo `database/supabase-init.sql`
2. Copia **todo el contenido** del archivo
3. Pega el contenido en el SQL Editor de Supabase
4. Haz clic en **Run** o presiona `Ctrl + Enter`

### 3. Verificar la Ejecución

El script mostrará al final:
- `Tablas creadas exitosamente`
- `total_users`: Debería ser 1
- `total_products`: Debería ser 10

## ✅ Qué Crea el Script

### Tablas
- ✅ `users` - Usuarios del sistema
- ✅ `products` - Productos (joyas y accesorios)
- ✅ `reservations` - Reservas de clientes

### Tipos ENUM
- ✅ `user_role` - Roles de usuario (admin)
- ✅ `product_category` - Categorías de productos
- ✅ `product_status` - Estados de productos

### Índices
- ✅ Índices para optimizar búsquedas por categoría, estado, etc.

### Datos Iniciales
- ✅ **1 usuario admin**:
  - Email: `admin@gemsky.com`
  - Password: `admin123`
  - Username: `admin`

- ✅ **10 productos de ejemplo**:
  - Pulsera de Plata 925
  - Anillo de Oro 18k
  - Pendientes de Perlas
  - Collar de Diamantes
  - Broche Vintage
  - Reloj de Lujo
  - Pulsera de Cuero con Charms
  - Anillo de Compromiso
  - Pendientes de Aro Dorados
  - Collar de Perlas Cultivadas

## 🔐 Credenciales del Usuario Admin

Después de ejecutar el script, puedes iniciar sesión en el backoffice con:

- **Email**: `admin@gemsky.com`
- **Password**: `admin123`

## ⚠️ Notas Importantes

1. **Ejecutar solo una vez**: El script usa `IF NOT EXISTS` y `ON CONFLICT DO NOTHING` para evitar duplicados
2. **Password hasheado**: El password está hasheado con bcrypt, no puedes verlo en texto plano
3. **Extensión UUID**: El script crea automáticamente la extensión `uuid-ossp` si no existe
4. **Foreign Keys**: Las reservas tienen una relación con productos (CASCADE DELETE)

## 🐛 Si Hay Errores

### Error: "extension already exists"
- Es normal, significa que la extensión ya estaba creada
- Puedes continuar

### Error: "relation already exists"
- Las tablas ya existen
- El script no las sobrescribirá
- Los datos se insertarán solo si no existen

### Error: "duplicate key value"
- El usuario o producto ya existe
- El script usa `ON CONFLICT DO NOTHING` para evitar esto

## 🔄 Re-ejecutar el Script

Si necesitas re-ejecutar el script:
- Las tablas no se eliminarán (usa `IF NOT EXISTS`)
- Los datos duplicados no se insertarán (usa `ON CONFLICT DO NOTHING`)
- Es seguro ejecutarlo múltiples veces
