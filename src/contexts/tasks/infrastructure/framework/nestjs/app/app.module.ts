import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from '../modules/health/health.module';
import { TaskModule } from '../modules/task/task.module';

@Module({
  imports: [ConfigModule.forRoot(), HealthModule, TaskModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
