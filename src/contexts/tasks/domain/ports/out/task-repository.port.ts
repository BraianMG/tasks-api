import { Task } from '../../entities';

export interface TaskRepository {
  // "Lo que cause una mutación no debe devolver nada" ¿Por qué?
  create(task: Task): Promise<Task>;
  findById(id: string): Promise<Task | null>;
  getAll(): Promise<Task[]>;
  update(task: Partial<Task>): Promise<Task>;
  delete(id: string): Promise<boolean>;
}
