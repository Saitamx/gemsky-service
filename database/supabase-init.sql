-- Script de inicialización para Supabase
-- Ejecutar en el SQL Editor de Supabase

-- Crear extensión UUID si no existe
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLA: users
-- ============================================
CREATE TYPE user_role AS ENUM ('admin');

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role user_role DEFAULT 'admin',
    "fullName" VARCHAR(100),
    "isActive" BOOLEAN DEFAULT true,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLA: products
-- ============================================
CREATE TYPE product_category AS ENUM ('pulsera', 'anillo', 'pendiente', 'collar', 'broche', 'reloj', 'otro');
CREATE TYPE product_status AS ENUM ('disponible', 'reservado', 'vendido', 'inactivo');

CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category product_category DEFAULT 'otro',
    status product_status DEFAULT 'disponible',
    "imageUrl" VARCHAR(500),
    "isActive" BOOLEAN DEFAULT true,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLA: reservations
-- ============================================
CREATE TABLE IF NOT EXISTS reservations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "customerName" VARCHAR(255) NOT NULL,
    "customerEmail" VARCHAR(255) NOT NULL,
    "customerPhone" VARCHAR(50) NOT NULL,
    notes TEXT,
    "productId" UUID NOT NULL,
    contacted BOOLEAN DEFAULT false,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_product FOREIGN KEY ("productId") REFERENCES products(id) ON DELETE CASCADE
);

-- ============================================
-- ÍNDICES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products("isActive");
CREATE INDEX IF NOT EXISTS idx_reservations_product_id ON reservations("productId");
CREATE INDEX IF NOT EXISTS idx_reservations_created_at ON reservations("createdAt");

-- ============================================
-- USUARIO ADMIN
-- ============================================
-- Password: admin123 (hasheado con bcrypt)
INSERT INTO users (username, email, password, role, "fullName", "isActive")
VALUES (
    'admin',
    'admin@gemsky.com',
    '$2b$10$v2UH8pzf4PoRyi8Q5FN8HeFtg0WCGRChlZwyG.UYaQEHo4ytVxK2q',
    'admin',
    'Administrador',
    true
)
ON CONFLICT (email) DO NOTHING;

-- ============================================
-- PRODUCTOS DE EJEMPLO
-- ============================================
INSERT INTO products (name, description, price, category, status, "imageUrl", "isActive")
VALUES
    (
        'Pulsera de Plata 925',
        'Hermosa pulsera de plata 925 con diseño elegante y moderno. Perfecta para ocasiones especiales.',
        45000,
        'pulsera',
        'disponible',
        'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500',
        true
    ),
    (
        'Anillo de Oro 18k',
        'Anillo de oro 18 quilates con diseño clásico. Ideal como regalo o para uso diario.',
        120000,
        'anillo',
        'disponible',
        'https://images.unsplash.com/photo-1603561596112-7a0b0c5c2c1a?w=500',
        true
    ),
    (
        'Pendientes de Perlas',
        'Elegantes pendientes de perlas naturales con montura de plata. Timeless y sofisticados.',
        35000,
        'pendiente',
        'disponible',
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
        true
    ),
    (
        'Collar de Diamantes',
        'Deslumbrante collar con diamantes engastados en oro blanco. Pieza exclusiva y única.',
        250000,
        'collar',
        'disponible',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
        true
    ),
    (
        'Broche Vintage',
        'Broche vintage de plata con diseño art déco. Perfecto para complementar cualquier outfit.',
        28000,
        'broche',
        'disponible',
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
        true
    ),
    (
        'Reloj de Lujo',
        'Reloj de pulsera de lujo con esfera de cuero italiano y mecanismo suizo. Elegancia y precisión.',
        180000,
        'reloj',
        'disponible',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        true
    ),
    (
        'Pulsera de Cuero con Charms',
        'Pulsera de cuero genuino con charms personalizables. Estilo bohemio y versátil.',
        22000,
        'pulsera',
        'disponible',
        'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500',
        true
    ),
    (
        'Anillo de Compromiso',
        'Anillo de compromiso con diamante central y banda de platino. Símbolo de amor eterno.',
        350000,
        'anillo',
        'disponible',
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=500&fit=crop',
        true
    ),
    (
        'Pendientes de Aro Dorados',
        'Pendientes de aro en oro amarillo de 14k. Clásicos y versátiles para cualquier ocasión.',
        55000,
        'pendiente',
        'disponible',
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
        true
    ),
    (
        'Collar de Perlas Cultivadas',
        'Collar de perlas cultivadas de alta calidad con cierre de oro. Elegancia atemporal.',
        95000,
        'collar',
        'disponible',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
        true
    );

-- ============================================
-- VERIFICACIÓN
-- ============================================
SELECT 'Tablas creadas exitosamente' AS status;
SELECT COUNT(*) AS total_users FROM users;
SELECT COUNT(*) AS total_products FROM products;
