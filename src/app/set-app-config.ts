import { INestApplication } from '@nestjs/common';

export function setAppConfig(app: INestApplication) {
  app.enableCors();

  app.setGlobalPrefix('api');
}
