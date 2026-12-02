import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js'; // Removido .js
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Habilita validação automática dos DTOs em todas as rotas
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove propriedades que não estão no DTO
      forbidNonWhitelisted: true, // Lança erro se enviarem campos extras
      transform: true, // Converte os tipos dos DTOs automaticamente
    }),
  );

  // 2. Permite a comunicação com o Frontend
  app.enableCors();

  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('API FitFriends')
    .setDescription('Documentação da API do projeto integrador.')
    .setVersion('1.0')
    .addTag('usuarios', 'Endpoints de gerenciamento de usuários')
    .addTag('treinos', 'Endpoints de gerenciamento e registros de treinos')
    .addTag('timeline', 'Endpoints da timeline (feed de postagens)')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document); // Swagger acessível em /docs

  // 5. Inicialização do Servidor
  const port = process.env.PORT || 3000;
  await app.listen(port);

  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);

  console.log(`Servidor rodando em: http://localhost:3000/api`);
  console.log(`Swagger disponível em: http://localhost:3000/docs`);
}

await bootstrap();