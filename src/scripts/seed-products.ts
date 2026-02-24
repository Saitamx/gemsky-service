import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Product, ProductCategory, ProductStatus } from '../entities/product.entity';
import { Reservation } from '../entities/reservation.entity';
import * as dotenv from 'dotenv';

dotenv.config();

const sampleProducts = [
  {
    name: 'Pulsera de Plata 925',
    description: 'Hermosa pulsera de plata 925 con diseño elegante y moderno. Perfecta para ocasiones especiales.',
    price: 45000,
    category: ProductCategory.BRACELET,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500',
    isActive: true,
  },
  {
    name: 'Anillo de Oro 18k',
    description: 'Anillo de oro 18 quilates con diseño clásico. Ideal como regalo o para uso diario.',
    price: 120000,
    category: ProductCategory.RING,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1603561596112-7a0b0c5c2c1a?w=500',
    isActive: true,
  },
  {
    name: 'Pendientes de Perlas',
    description: 'Elegantes pendientes de perlas naturales con montura de plata. Timeless y sofisticados.',
    price: 35000,
    category: ProductCategory.EARRING,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
    isActive: true,
  },
  {
    name: 'Collar de Diamantes',
    description: 'Deslumbrante collar con diamantes engastados en oro blanco. Pieza exclusiva y única.',
    price: 250000,
    category: ProductCategory.NECKLACE,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
    isActive: true,
  },
  {
    name: 'Broche Vintage',
    description: 'Broche vintage de plata con diseño art déco. Perfecto para complementar cualquier outfit.',
    price: 28000,
    category: ProductCategory.BROOCH,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
    isActive: true,
  },
  {
    name: 'Reloj de Lujo',
    description: 'Reloj de pulsera de lujo con esfera de cuero italiano y mecanismo suizo. Elegancia y precisión.',
    price: 180000,
    category: ProductCategory.WATCH,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    isActive: true,
  },
  {
    name: 'Pulsera de Cuero con Charms',
    description: 'Pulsera de cuero genuino con charms personalizables. Estilo bohemio y versátil.',
    price: 22000,
    category: ProductCategory.BRACELET,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500',
    isActive: true,
  },
  {
    name: 'Anillo de Compromiso',
    description: 'Anillo de compromiso con diamante central y banda de platino. Símbolo de amor eterno.',
    price: 350000,
    category: ProductCategory.RING,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=500&fit=crop',
    isActive: true,
  },
  {
    name: 'Pendientes de Aro Dorados',
    description: 'Pendientes de aro en oro amarillo de 14k. Clásicos y versátiles para cualquier ocasión.',
    price: 55000,
    category: ProductCategory.EARRING,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
    isActive: true,
  },
  {
    name: 'Collar de Perlas Cultivadas',
    description: 'Collar de perlas cultivadas de alta calidad con cierre de oro. Elegancia atemporal.',
    price: 95000,
    category: ProductCategory.NECKLACE,
    status: ProductStatus.AVAILABLE,
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
    isActive: true,
  },
];

async function seedProducts() {
  const dbHost = process.env.DB_HOST || 'localhost';
  const isSupabase = dbHost.includes('supabase.co') || dbHost.includes('pooler.supabase.com') || dbHost.includes('supabase.com');
  
  const dataSource = new DataSource({
    type: 'postgres',
    host: dbHost,
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'Ecq2024.',
    database: process.env.DB_DATABASE || 'gemsky_db',
    entities: [Product, Reservation],
    synchronize: false,
    ssl: isSupabase ? {
      rejectUnauthorized: false,
    } : false,
  });

  try {
    await dataSource.initialize();
    console.log('✅ Conectado a la base de datos');

    const productRepository = dataSource.getRepository(Product);

    // Verificar si ya hay productos
    const existingProducts = await productRepository.count();
    if (existingProducts > 0) {
      console.log(`⚠️  Ya existen ${existingProducts} productos en la base de datos`);
      console.log('   ¿Deseas continuar y agregar más productos? (S/N)');
      // Por ahora, continuamos automáticamente
    }

    console.log(`📦 Insertando ${sampleProducts.length} productos...`);

    let created = 0;
    let skipped = 0;

    for (const productData of sampleProducts) {
      // Verificar si el producto ya existe (por nombre)
      const existing = await productRepository.findOne({
        where: { name: productData.name },
      });

      if (existing) {
        console.log(`⏭️  Producto "${productData.name}" ya existe, omitiendo...`);
        skipped++;
        continue;
      }

      const product = productRepository.create(productData);
      await productRepository.save(product);
      created++;
      console.log(`✅ Creado: ${productData.name} - $${productData.price.toLocaleString()}`);
    }

    console.log('');
    console.log('✨ Productos insertados exitosamente!');
    console.log(`📊 Resumen:`);
    console.log(`   - Creados: ${created}`);
    console.log(`   - Omitidos: ${skipped}`);
    console.log(`   - Total en BD: ${await productRepository.count()}`);

    await dataSource.destroy();
  } catch (error) {
    console.error('❌ Error al insertar productos:', error);
    await dataSource.destroy();
    process.exit(1);
  }
}

seedProducts();
