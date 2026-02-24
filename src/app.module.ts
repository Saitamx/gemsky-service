import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { ProductsModule } from './modules/products/products.module';
import { ReservationsModule } from './modules/reservations/reservations.module';
import { User } from './entities/user.entity';
import { Product } from './entities/product.entity';
import { Reservation } from './entities/reservation.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const dbHost = configService.get('DB_HOST', 'localhost');
        const isSupabase = dbHost.includes('supabase.co') || dbHost.includes('pooler.supabase.com') || dbHost.includes('supabase.com');
        
        return {
          type: 'postgres',
          host: dbHost,
          port: configService.get('DB_PORT', 5432),
          username: configService.get('DB_USERNAME', 'postgres'),
          password: configService.get('DB_PASSWORD', 'Ecq2024.'),
          database: configService.get('DB_DATABASE', 'gemsky_db'),
          entities: [User, Product, Reservation],
          synchronize: configService.get('NODE_ENV') === 'development',
          logging: configService.get('NODE_ENV') === 'development',
          ssl: isSupabase ? {
            rejectUnauthorized: false,
          } : false,
          extra: isSupabase ? {
            max: 20, // Máximo de conexiones en el pool
            connectionTimeoutMillis: 2000,
          } : {},
        };
      },
      inject: [ConfigService],
    }),
    AuthModule,
    ProductsModule,
    ReservationsModule,
  ],
})
export class AppModule {}
