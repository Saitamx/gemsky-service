import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Gemsky API')
    .setDescription('API para el sistema de gestión de joyas y accesorios Gemsky')
    .setVersion('1.0')
    .addTag('products', 'Gestión de productos')
    .addTag('reservations', 'Gestión de reservas')
    .addTag('auth', 'Autenticación')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Permitir múltiples orígenes para desarrollo y producción
  const allowedOrigins = [
    'http://localhost:3000', // Frontend web (desarrollo)
    'http://localhost:3001', // Backoffice (desarrollo)
    'http://192.168.0.2:3000',
    'http://192.168.0.2:3001',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:3001',
    // URLs de producción Vercel
    'https://gemsky-front-web.vercel.app',
    'https://gemsky-front-backoffice.vercel.app',
  ];
  
  // Agregar orígenes adicionales desde variables de entorno
  const corsOrigin = process.env.CORS_ORIGIN;
  if (corsOrigin) {
    const origins = corsOrigin.split(',').map(o => o.trim()).filter(o => o);
    allowedOrigins.push(...origins);
  }
  
  console.log('🌐 CORS allowed origins:', allowedOrigins);
  
  app.enableCors({
    origin: (origin, callback) => {
      // En desarrollo, permitir requests sin origin
      if (!origin) {
        if (process.env.NODE_ENV === 'development') {
          console.log('⚠️ Request without origin - allowing in development');
          callback(null, true);
        } else {
          callback(new Error('Origin required in production'));
        }
        return;
      }
      
      // Normalizar el origen (remover barra final)
      const normalizedOrigin = origin.replace(/\/$/, '');
      
      // Verificar si el origen está permitido
      const isAllowed = allowedOrigins.some(allowed => {
        const normalizedAllowed = allowed.replace(/\/$/, '');
        return origin === allowed || 
               origin === normalizedAllowed || 
               normalizedOrigin === allowed || 
               normalizedOrigin === normalizedAllowed;
      });
      
      if (isAllowed) {
        callback(null, true);
      } else {
        console.warn(`🚫 CORS blocked origin: ${origin}`);
        console.log('Allowed origins:', allowedOrigins);
        callback(new Error(`Not allowed by CORS: ${origin}`));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
    exposedHeaders: ['Set-Cookie'],
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });

  const port = process.env.PORT || 3004;
  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api`);
}

bootstrap();
