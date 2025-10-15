import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import {
  IdGenerator as InMemoryIdGenerator,
  TaskRepository as InMemoryTaskRepository,
} from '../../../../../../tasks/infrastructure/repository/in-memory';
import { TaskUseCases } from '../../../../../../tasks/application/usecases/task.usecases';

@Module({
  controllers: [TaskController],
  providers: [
    {
      provide: 'IdGenerator',
      useClass: InMemoryIdGenerator,
    },
    {
      provide: 'TaskRepository',
      useClass: InMemoryTaskRepository,
    },
    {
      provide: 'TaskUseCases',
      useFactory(
        idGenerator: InMemoryIdGenerator,
        taskRepository: InMemoryTaskRepository,
      ) {
        return new TaskUseCases(idGenerator, taskRepository);
      },
      inject: ['IdGenerator', 'TaskRepository'],
    },
  ],
})
export class TaskModule {}
