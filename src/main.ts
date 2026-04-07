import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { appConfig } from './config/app-config';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const port = appConfig.port;
  await app.listen(port);

  const appUrl = await app.getUrl();
  logger.log(`Application is running on ${appUrl}`);
}

void bootstrap();
