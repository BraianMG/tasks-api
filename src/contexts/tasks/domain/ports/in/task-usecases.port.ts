import { Task } from '../../entities';

export interface TaskUseCases {
  // "Lo que cause una mutación no debe devolver nada" ¿Por qué?
  create(title: string): Promise<Task>;
  getOneById(id: string): Promise<Task | null>;
  getAll(): Promise<Task[]>;
  update(task: Partial<Task>): Promise<Task>;
  delete(id: string): Promise<boolean>;
}
