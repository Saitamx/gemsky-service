import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Product } from '../entities/product.entity';
import { Reservation } from '../entities/reservation.entity';
import * as dotenv from 'dotenv';

dotenv.config();

async function updateProductImage() {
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

    // Buscar el Anillo de Compromiso
    const product = await productRepository.findOne({
      where: { name: 'Anillo de Compromiso' },
    });

    if (!product) {
      console.log('❌ Producto "Anillo de Compromiso" no encontrado');
      await dataSource.destroy();
      process.exit(1);
    }

    // Actualizar la URL de la imagen
    const newImageUrl = 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=500&fit=crop';
    product.imageUrl = newImageUrl;
    await productRepository.save(product);

    console.log('✅ Imagen del Anillo de Compromiso actualizada exitosamente');
    console.log(`   Nueva URL: ${newImageUrl}`);

    await dataSource.destroy();
  } catch (error) {
    console.error('❌ Error al actualizar la imagen:', error);
    await dataSource.destroy();
    process.exit(1);
  }
}

updateProductImage();
