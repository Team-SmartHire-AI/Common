import type { ExampleResponseDto } from '../../dtos/example.dto.js';

export interface IExampleService {
  getAllExamples(): Promise<ExampleResponseDto[]>;
  getExampleById(id: string): Promise<ExampleResponseDto>;
}
