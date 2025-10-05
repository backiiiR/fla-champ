import { Position } from '@common/index';
import compression from '@fastify/compress';
import helmet from '@fastify/helmet';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import handelbars from 'handlebars';
import { join } from 'path';
import AppModule from './app.module.js';
import { LoggingInterceptor } from './middleware/logging.interceptor.js';
import DbInitService from './service/db-init.service.js';

async function bootstrap() {
  const console = new Logger('main.ts');

  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter(), {
    logger:
      process.env.NODE_ENV === 'production'
        ? ['fatal', 'error', 'warn', 'log']
        : ['fatal', 'error', 'warn', 'log', 'debug', 'verbose'],
  });

  const config = app.get(ConfigService);
  const dbService = app.get(DbInitService);

  console.debug(`>> Used Config: ${JSON.stringify(config['internalConfig'])}`);
  console.debug(`>> Import from common: ${Position.GKDT}`);

  app.enableShutdownHooks();
  app.enableCors();

  await app.register(helmet, {});
  await app.register(compression, { encodings: ['gzip', 'deflate'] });

  app.useStaticAssets({
    root: join(__dirname, '../../public'),
    prefix: '/public/assets/',
  });

  app.setViewEngine({
    engine: {
      handlebars: handelbars,
    },
    templates: join(__dirname, '../../public/views'),
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle(process.env.npm_package_name || 'API')
    .setDescription(process.env.npm_package_description || 'API description')
    .setVersion(process.env.npm_package_version || 'Unknown')
    .addBearerAuth()
    .build();

  const swaggerDoc = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('swagger', app, swaggerDoc);

  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalInterceptors(new LoggingInterceptor());

  await dbService.createCollections();

  await app.listen(config.get('app.options.port'), config.get('app.options.host'));
  console.log(`>> Listening on: ${await app.getUrl()}`);
  console.log(`>> Swagger Docs: ${await app.getUrl()}/swagger`);
}
bootstrap();
