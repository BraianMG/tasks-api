import { TaskStatus } from '../../../domain/enums';

export class TaskEntity {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}
