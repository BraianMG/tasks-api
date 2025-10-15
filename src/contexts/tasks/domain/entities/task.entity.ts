import { TaskStatus } from '../enums';
import { ShortTaskTitleException } from '../exceptions';

export class Task {
  // ¿Cómo tratar el id? Existen varios tipos (UUID, ObjectId, etc). ¿Cómo no depender de la infraestrucutra?
  // ¿Tiene sentido crear un value-object por cada atributo?
  private id: string;
  private title: string;
  private status: TaskStatus;

  constructor(id: string, title: string, status?: TaskStatus) {
    this.id = id;
    this.title = title;
    this.status = status ?? TaskStatus.PENDING;
    this.ensureIsValid();
  }

  private ensureIsValid() {
    this.validateTitle();
  }

  private validateTitle() {
    if (this.title.length < 3) {
      throw new ShortTaskTitleException(
        'The title must have at least 3 characters',
      );
    }
  }

  public updateTitle(newTitle: string) {
    this.title = newTitle;
    this.validateTitle();
  }

  public changeStatus(newStatus: TaskStatus) {
    this.status = newStatus;
  }

  public getId(): string {
    return this.id;
  }

  public getTitle(): string {
    return this.title;
  }

  public getStatus(): TaskStatus {
    return this.status;
  }
}
