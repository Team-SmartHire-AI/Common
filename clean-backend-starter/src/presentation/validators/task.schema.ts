import { z } from "zod";
import { TASK_RULES } from "../../domain/constants/task.constants";

export const createTaskSchema = z
  .object({
    title: z.string().trim().min(TASK_RULES.MIN_TITLE_LENGTH),
    description: z.string().default("")
  })
  .strict();

export const getTaskSchema = z.object({
  id: z.string().uuid()
});
