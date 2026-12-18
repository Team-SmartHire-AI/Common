import { ERROR_CODES, RESPONSE_MESSAGES } from '../constants/index.js';
import type { ExampleResponseDto } from '../dtos/example.dto.js';
import { AppError } from '../errors/app.error.js';
import { ExampleMapper } from '../mappers/example.mapper.js';
import type { IExampleRepository } from '../repositories/interfaces/example.repository.interface.js';
import type { IExampleService } from './interfaces/example.service.interface.js';

export class ExampleService implements IExampleService {
  constructor(private readonly exampleRepository: IExampleRepository) {}

  public async getAllExamples(): Promise<ExampleResponseDto[]> {
    const examples = await this.exampleRepository.findAll();
    return ExampleMapper.toResponseDtoList(examples);
  }

  public async getExampleById(id: string): Promise<ExampleResponseDto> {
    const example = await this.exampleRepository.findById(id);

    if (!example) {
      throw AppError.notFound(RESPONSE_MESSAGES.exampleNotFound(id), ERROR_CODES.NOT_FOUND);
    }

    return ExampleMapper.toResponseDto(example);
  }
}
