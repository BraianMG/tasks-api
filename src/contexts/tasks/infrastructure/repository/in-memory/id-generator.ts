import { randomUUID } from 'crypto';
import { IdGenerator as IdGeneratorPort } from '../../../domain/ports/out/id-generator.port';

export class IdGenerator implements IdGeneratorPort {
  generate(): string {
    return randomUUID();
  }
}
