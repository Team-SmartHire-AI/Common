import type { Example } from '../../models/example.model.js';

export interface IExampleRepository {
  findAll(): Promise<Example[]>;
  findById(id: string): Promise<Example | null>;
}
