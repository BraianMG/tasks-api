import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './contexts/tasks/infrastructure/framework/nestjs/app/app.module';
import { setAppConfig } from './contexts/tasks/infrastructure/framework/nestjs/app/set-app-config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = new Logger('Main');

  setAppConfig(app);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 4000;

  await app.listen(port);
  logger.log(`🚀 Running on port ${port}`);
}

bootstrap();
