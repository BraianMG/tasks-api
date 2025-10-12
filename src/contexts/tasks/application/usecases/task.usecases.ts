import { Task } from '../../domain/entities';
import { TaskUseCases as TaskUseCasesPort } from '../../domain/ports/in';
import { IdGenerator, TaskRepository } from '../../domain/ports/out';

export class TaskUseCases implements TaskUseCasesPort {
  constructor(
    private idGenerator: IdGenerator,
    private taskRepository: TaskRepository,
  ) {}

  async create(title: string): Promise<Task> {
    const task = new Task(this.idGenerator.generate(), title);
    return this.taskRepository.create(task);
  }

  async getOneById(id: string): Promise<Task | null> {
    return this.taskRepository.findById(id);
  }

  async getAll(): Promise<Task[]> {
    return this.taskRepository.getAll();
  }

  async update(task: Partial<Task>): Promise<Task> {
    return this.taskRepository.update(task);
  }

  async delete(id: string): Promise<boolean> {
    return this.taskRepository.delete(id);
  }
}
