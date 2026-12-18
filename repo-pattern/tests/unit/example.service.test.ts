import { describe, expect, it, vi } from 'vitest';
import { ERROR_CODES, HTTP_STATUS } from '../../src/constants/index.js';
import type { ExampleResponseDto } from '../../src/dtos/example.dto.js';
import { AppError } from '../../src/errors/app.error.js';
import type { Example } from '../../src/models/example.model.js';
import type { IExampleRepository } from '../../src/repositories/interfaces/example.repository.interface.js';
import { ExampleService } from '../../src/services/example.service.js';

const mockExamples: Example[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Mock Example One',
    description: 'First mock example record',
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Mock Example Two',
    description: 'Second mock example record',
    createdAt: new Date('2026-01-02T00:00:00.000Z'),
  },
];

const expectedDtos: ExampleResponseDto[] = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Mock Example One',
    description: 'First mock example record',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Mock Example Two',
    description: 'Second mock example record',
    createdAt: '2026-01-02T00:00:00.000Z',
  },
];

function createMockRepository(overrides: Partial<IExampleRepository> = {}): IExampleRepository {
  return {
    findAll: vi.fn<() => Promise<Example[]>>().mockResolvedValue(mockExamples),
    findById: vi
      .fn<(id: string) => Promise<Example | null>>()
      .mockImplementation(
        async (id: string) => mockExamples.find((item) => item.id === id) ?? null,
      ),
    create: vi.fn<(item: Example) => Promise<Example>>().mockImplementation(async (item) => item),
    update: vi
      .fn<(id: string, data: Partial<Example>) => Promise<Example | null>>()
      .mockResolvedValue(null),
    delete: vi.fn<(id: string) => Promise<boolean>>().mockResolvedValue(false),
    ...overrides,
  };
}

describe('ExampleService', () => {
  it('returns mapped DTOs for all examples from the injected repository', async () => {
    const repository = createMockRepository();
    const service = new ExampleService(repository);

    const result = await service.getAllExamples();

    expect(repository.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(expectedDtos);
    expect(typeof result[0]?.createdAt).toBe('string');
  });

  it('returns a mapped DTO when the ID exists in the injected repository', async () => {
    const repository = createMockRepository();
    const service = new ExampleService(repository);
    const targetId = '11111111-1111-4111-8111-111111111111';

    const result = await service.getExampleById(targetId);

    expect(repository.findById).toHaveBeenCalledTimes(1);
    expect(repository.findById).toHaveBeenCalledWith(targetId);
    expect(result).toEqual(expectedDtos[0]);
  });

  it('throws a 404 AppError when the example does not exist', async () => {
    const repository = createMockRepository({
      findById: vi.fn<(id: string) => Promise<Example | null>>().mockResolvedValue(null),
    });
    const service = new ExampleService(repository);
    const missingId = '99999999-9999-4999-8999-999999999999';

    await expect(service.getExampleById(missingId)).rejects.toMatchObject({
      statusCode: HTTP_STATUS.NOT_FOUND,
      code: ERROR_CODES.NOT_FOUND,
    });

    await expect(service.getExampleById(missingId)).rejects.toBeInstanceOf(AppError);
  });
});
