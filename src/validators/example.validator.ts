import { z } from 'zod';

export const exampleIdParamSchema = z.object({
  id: z.string().uuid('Example ID must be a valid UUID'),
});

export type ExampleIdParams = z.infer<typeof exampleIdParamSchema>;
