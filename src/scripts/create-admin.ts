import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User, UserRole } from '../entities/user.entity';
import { Product } from '../entities/product.entity';
import { Reservation } from '../entities/reservation.entity';
import * as bcrypt from 'bcryptjs';
import * as dotenv from 'dotenv';

dotenv.config();

async function createAdmin() {
  const dbHost = process.env.DB_HOST || 'localhost';
  const isSupabase = dbHost.includes('supabase.co') || dbHost.includes('pooler.supabase.com') || dbHost.includes('supabase.com');
  
  const dataSource = new DataSource({
    type: 'postgres',
    host: dbHost,
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'Ecq2024.',
    database: process.env.DB_DATABASE || 'gemsky_db',
    entities: [User, Product, Reservation],
    synchronize: true, // Crear tablas si no existen
    ssl: isSupabase ? {
      rejectUnauthorized: false,
    } : false,
  });

  try {
    await dataSource.initialize();
    console.log('✅ Conectado a la base de datos');
    
    // Sincronizar esquema (crear tablas si no existen)
    await dataSource.synchronize();
    console.log('✅ Tablas sincronizadas');

    const userRepository = dataSource.getRepository(User);

    const email = process.env.ADMIN_EMAIL || 'admin@gemsky.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const username = process.env.ADMIN_USERNAME || 'admin';

    // Verificar si el usuario ya existe
    const existingUser = await userRepository.findOne({
      where: [{ username }, { email }],
    });

    if (existingUser) {
      console.log('❌ El usuario o email ya existe');
      await dataSource.destroy();
      process.exit(1);
    }

    // Crear usuario admin
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = userRepository.create({
      email,
      username,
      password: hashedPassword,
      role: UserRole.ADMIN,
      fullName: 'Administrador',
      isActive: true,
    });

    const savedUser = await userRepository.save(admin);

    console.log('\n🎉 Usuario admin creado exitosamente!');
    console.log(`📊 Detalles:`);
    console.log(`   - Username: ${savedUser.username}`);
    console.log(`   - Email: ${savedUser.email}`);
    console.log(`   - Rol: ${savedUser.role}`);
    console.log(`   - Nombre: ${savedUser.fullName}`);

    await dataSource.destroy();
  } catch (error) {
    console.error('❌ Error al crear usuario admin:', error);
    await dataSource.destroy();
    process.exit(1);
  }
}

createAdmin();
