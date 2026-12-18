import { randomUUID } from "node:crypto";

import { ITaskRepository } from "../domain/repositories/task.repository";
import { InMemoryTaskRepository } from "../infrastructure/repositories/in-memory-task.repository";

import { TaskInputMapper, TaskOutputMapper } from "../application/mappers/task.mapper";

import { CreateTaskUseCase } from "../application/use-cases/create-task.use-case";
import { GetTaskUseCase } from "../application/use-cases/get-task.use-case";

import { TaskController } from "../presentation/controllers/task.controller";

/**
 * Wires the task controller to the create and lookup use cases.
 *
 * @param repository - Store shared by both use cases. Each call gets a fresh
 * in-memory store unless the caller supplies one.
 * @returns The task controller ready for route registration.
 */
export function createContainer(
  repository: ITaskRepository =
    new InMemoryTaskRepository()
) {
  const inputMapper = new TaskInputMapper();
  const outputMapper = new TaskOutputMapper();

  const createTaskUseCase = new CreateTaskUseCase(
    repository,
    inputMapper,
    outputMapper,
    randomUUID
  );

  const getTaskUseCase = new GetTaskUseCase(
    repository,
    outputMapper
  );

  const taskController = new TaskController(
    createTaskUseCase,
    getTaskUseCase
  );

  return {
    taskController
  };
}
