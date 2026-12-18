import type { Request, Response } from 'express';
import { HTTP_STATUS, RESPONSE_MESSAGES } from '../constants/index.js';
import type { IExampleService } from '../services/interfaces/example.service.interface.js';
import { sendSuccess } from '../utils/api-response.js';
import type { ExampleIdParams } from '../validators/example.validator.js';

export class ExampleController {
  constructor(private readonly exampleService: IExampleService) {}

  public readonly getAllExamples = async (_req: Request, res: Response): Promise<void> => {
    const examples = await this.exampleService.getAllExamples();
    sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.EXAMPLES_RETRIEVED, examples);
  };

  public readonly getExampleById = async (
    req: Request<ExampleIdParams>,
    res: Response,
  ): Promise<void> => {
    const { id } = req.params;
    const example = await this.exampleService.getExampleById(id);
    sendSuccess(res, HTTP_STATUS.OK, RESPONSE_MESSAGES.EXAMPLE_RETRIEVED, example);
  };
}
