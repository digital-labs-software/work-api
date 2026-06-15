import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // ✅ VALIDACIÓN + TRANSFORMACIÓN
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true, // 🔥 convierte string → number
      forbidNonWhitelisted: true,
    }),
  );
    // ✅ HABILITAR CORS (ESTO ES LO QUE FALTABA)
  app.enableCors({
    origin: '*', // permitir cualquier frontend (pruebas)
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  // 🧾 Configuración Swagger
  const config = new DocumentBuilder()
    .setTitle('API Geolocalización')
    .setDescription('Documentación de la API para autenticación, usuarios, etc.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 App corriendo en puerto ${port}`);
  console.log(`📘 Swagger en /api`);
}
bootstrap();
