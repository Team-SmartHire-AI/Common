import type { ExampleResponseDto } from '../dtos/example.dto.js';
import type { Example } from '../models/example.model.js';

export class ExampleMapper {
  public static toResponseDto(example: Example): ExampleResponseDto {
    return {
      id: example.id,
      name: example.name,
      description: example.description,
      createdAt: example.createdAt.toISOString(),
    };
  }

  public static toResponseDtoList(examples: readonly Example[]): ExampleResponseDto[] {
    return examples.map((example) => ExampleMapper.toResponseDto(example));
  }
}
