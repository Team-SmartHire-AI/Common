import { AppError } from '../errors/app.error.js';
import type { Example } from '../models/example.model.js';
import type { IExampleRepository } from '../repositories/interfaces/example.repository.interface.js';

export class ExampleService {
  constructor(private readonly exampleRepository: IExampleRepository) {}

  public async getAllExamples(): Promise<Example[]> {
    return this.exampleRepository.findAll();
  }

  public async getExampleById(id: string): Promise<Example> {
    const example = await this.exampleRepository.findById(id);

    if (!example) {
      throw AppError.notFound(`Example with ID '${id}' was not found`, 'NOT_FOUND');
    }

    return example;
  }
}
