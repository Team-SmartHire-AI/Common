import type { Example } from '../../models/example.model.js';
import type { IBaseRepository } from './base.repository.interface.js';

export type IExampleRepository = IBaseRepository<Example, string>;
