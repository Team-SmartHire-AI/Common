import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { HTTP_STATUS, RESPONSE_MESSAGES } from '../../src/constants/index.js';
import { ExampleController } from '../../src/controllers/example.controller.js';
import type { ExampleResponseDto } from '../../src/dtos/example.dto.js';
import type { IExampleService } from '../../src/services/interfaces/example.service.interface.js';
import type { ExampleIdParams } from '../../src/validators/example.validator.js';

function createMockResponse(): Response {
  const res = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
  return res as unknown as Response;
}

describe('ExampleController (DIP with IExampleService)', () => {
  it('delegates to injected IExampleService abstraction rather than concrete class', async () => {
    const dto: ExampleResponseDto = {
      id: '11111111-1111-4111-8111-111111111111',
      name: 'Mocked Service DTO',
      description: 'Injected via IExampleService',
      createdAt: '2026-01-01T00:00:00.000Z',
    };

    const mockService: IExampleService = {
      getAllExamples: vi.fn<() => Promise<ExampleResponseDto[]>>().mockResolvedValue([dto]),
      getExampleById: vi.fn<(id: string) => Promise<ExampleResponseDto>>().mockResolvedValue(dto),
    };

    const controller = new ExampleController(mockService);
    const resAll = createMockResponse();
    await controller.getAllExamples({} as Request, resAll);

    expect(mockService.getAllExamples).toHaveBeenCalledTimes(1);
    expect(resAll.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
    expect(resAll.json).toHaveBeenCalledWith({
      success: true,
      message: RESPONSE_MESSAGES.EXAMPLES_RETRIEVED,
      data: [dto],
    });

    const resById = createMockResponse();
    await controller.getExampleById(
      { params: { id: dto.id } } as Request<ExampleIdParams>,
      resById,
    );

    expect(mockService.getExampleById).toHaveBeenCalledWith(dto.id);
    expect(resById.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
    expect(resById.json).toHaveBeenCalledWith({
      success: true,
      message: RESPONSE_MESSAGES.EXAMPLE_RETRIEVED,
      data: dto,
    });
  });
});
