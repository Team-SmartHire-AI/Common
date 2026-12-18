import { z } from 'zod';
import { VALIDATION_MESSAGES } from '../constants/index.js';

export const exampleIdParamSchema = z.object({
  id: z.string().uuid(VALIDATION_MESSAGES.EXAMPLE_ID_UUID),
});

export type ExampleIdParams = z.infer<typeof exampleIdParamSchema>;
