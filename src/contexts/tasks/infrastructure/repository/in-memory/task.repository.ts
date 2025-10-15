import { Task as TaskDomain } from '../../../domain/entities';
import { TaskRepository as TaskRepositoryPort } from '../../../domain/ports/out';
import { TaskEntity } from './task.entity';

export class TaskRepository implements TaskRepositoryPort {
  private tasks: TaskEntity[] = [];

  constructor() {}

  async create(task: TaskDomain): Promise<TaskDomain> {
    return new Promise((resolve) => {
      const newTask: TaskEntity = {
        id: task.getId(),
        title: task.getTitle(),
        status: task.getStatus(),
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
      };

      this.tasks.push(newTask);
      resolve(new TaskDomain(newTask.id, newTask.title, newTask.status));
    });
  }

  async findById(id: string): Promise<TaskDomain | null> {
    return new Promise((resolve) => {
      const taskFound = this.tasks.find((task) => task.id === id);
      if (taskFound) {
        resolve(
          new TaskDomain(taskFound.id, taskFound.title, taskFound.status),
        );
      } else {
        resolve(null);
      }
    });
  }

  async getAll(): Promise<TaskDomain[]> {
    return new Promise((resolve) => {
      resolve(
        this.tasks.map<TaskDomain>((task) => {
          return new TaskDomain(task.id, task.title, task.status);
        }),
      );
    });
  }

  async update(task: TaskDomain): Promise<TaskDomain> {
    const taskFound = await this.findById(task.getId());

    return new Promise((resolve, reject) => {
      if (taskFound) {
        taskFound?.updateTitle(task.getTitle());
        taskFound?.changeStatus(task.getStatus());
        resolve(taskFound);
      } else {
        reject(new Error('Task not found'));
      }
    });
  }

  delete(id: string): Promise<boolean> {
    return new Promise((resolve) => {
      this.tasks = this.tasks.filter((task) => task.id !== id);
      resolve(true);
    });
  }
}
