import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from '../src/app.module';

let app: any;

async function bootstrap() {
  if (!app) {
    app = await NestFactory.create(AppModule);

    // Enable CORS
    app.enableCors({
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      credentials: true,
    });

    // Global validation pipe
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));

    // Swagger documentation
    const config = new DocumentBuilder()
      .setTitle('Rifa API')
      .setDescription('API para plataforma de rifas online da Banda do Caximba')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);

    // Global prefix
    app.setGlobalPrefix('api');

    await app.init();
  }
  return app;
}

export default async function handler(req: any, res: any) {
  const app = await bootstrap();
  
  // Create a mock request context for Vercel
  const expressReq = {
    ...req,
    url: req.url || '/',
    method: req.method || 'GET',
    headers: req.headers || {},
    body: req.body || {},
    query: req.query || {},
    params: req.params || {},
  };

  const expressRes = {
    ...res,
    status: (code: number) => ({
      json: (data: any) => {
        res.status(code).json(data);
      },
      send: (data: any) => {
        res.status(code).send(data);
      }
    }),
    json: (data: any) => res.json(data),
    send: (data: any) => res.send(data),
    setHeader: (name: string, value: string) => res.setHeader(name, value),
    end: (data: any) => res.end(data),
  };

  // Handle the request through NestJS
  try {
    await app.getHttpAdapter().getInstance()._router.handle(expressReq, expressRes, () => {});
  } catch (error) {
    console.error('Error handling request:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
