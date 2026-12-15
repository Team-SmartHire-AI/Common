import type { Request, Response } from 'express';
import type { ExampleService } from '../services/example.service.js';
import { sendSuccess } from '../utils/api-response.js';
import type { ExampleIdParams } from '../validators/example.validator.js';

export class ExampleController {
  constructor(private readonly exampleService: ExampleService) {}

  public readonly getAllExamples = async (_req: Request, res: Response): Promise<void> => {
    const examples = await this.exampleService.getAllExamples();
    sendSuccess(res, 200, 'Examples retrieved successfully', examples);
  };

  public readonly getExampleById = async (
    req: Request<ExampleIdParams>,
    res: Response,
  ): Promise<void> => {
    const { id } = req.params;
    const example = await this.exampleService.getExampleById(id);
    sendSuccess(res, 200, 'Example retrieved successfully', example);
  };
}
