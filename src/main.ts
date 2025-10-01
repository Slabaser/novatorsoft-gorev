import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global prefix
  const prefix = (process.env.GLOBAL_PREFIX ?? 'api').replace(/^\/+/, '');
  app.setGlobalPrefix(prefix);

  // Global pipes & interceptors
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // CORS
  app.enableCors({
    origin: ['http://localhost:3001', 'http://127.0.0.1:3001'],
  });

  // Swagger
  const swaggerPath = (process.env.SWAGGER_PATH ?? 'docs').replace(/^\/+/, '');
  const config = new DocumentBuilder()
    .setTitle('Tasks API')
    .setDescription('Task management API (NestJS + JWT + Swagger + PostgreSQL)')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // IMPORTANT: useGlobalPrefix=true ⇒ UI /<prefix>/<swaggerPath> (örn. /api/docs)
  SwaggerModule.setup(swaggerPath, app, document, {
    useGlobalPrefix: true,
    swaggerOptions: { persistAuthorization: true },
  });

  await app.listen(Number(process.env.PORT ?? 3000));
}
void bootstrap();
