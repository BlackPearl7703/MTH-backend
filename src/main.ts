import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Add this middleware to enable CORS
  app.enableCors({
    // how to add multiple origins
    origin: ['http://localhost:5173', 'https://mth-ten.vercel.app/'], // allow these origins
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );
  await app.listen(process.env.PORT ?? 10000, '0.0.0.0');
}
bootstrap();
