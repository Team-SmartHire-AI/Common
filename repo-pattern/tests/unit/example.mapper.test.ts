import { describe, expect, it } from 'vitest';
import { ExampleMapper } from '../../src/mappers/example.mapper.js';
import type { Example } from '../../src/models/example.model.js';

describe('ExampleMapper', () => {
  it('maps an Example domain entity to ExampleResponseDto', () => {
    const entity: Example = {
      id: '11111111-1111-4111-8111-111111111111',
      name: 'Domain Example',
      description: 'Domain entity with Date instance',
      createdAt: new Date('2026-02-01T12:30:00.000Z'),
    };

    const dto = ExampleMapper.toResponseDto(entity);

    expect(dto).toEqual({
      id: '11111111-1111-4111-8111-111111111111',
      name: 'Domain Example',
      description: 'Domain entity with Date instance',
      createdAt: '2026-02-01T12:30:00.000Z',
    });
  });

  it('maps a list of Example domain entities to ExampleResponseDto[]', () => {
    const entities: Example[] = [
      {
        id: '11111111-1111-4111-8111-111111111111',
        name: 'One',
        description: 'First',
        createdAt: new Date('2026-02-01T00:00:00.000Z'),
      },
      {
        id: '22222222-2222-4222-8222-222222222222',
        name: 'Two',
        description: 'Second',
        createdAt: new Date('2026-02-02T00:00:00.000Z'),
      },
    ];

    const dtos = ExampleMapper.toResponseDtoList(entities);

    expect(dtos).toHaveLength(2);
    expect(dtos[0]?.createdAt).toBe('2026-02-01T00:00:00.000Z');
    expect(dtos[1]?.createdAt).toBe('2026-02-02T00:00:00.000Z');
  });
});
