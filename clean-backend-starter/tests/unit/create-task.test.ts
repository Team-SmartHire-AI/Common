import { describe, it, expect, beforeEach } from "vitest";

import { FakeTaskRepository } from "../fakes/fake-task.repository";
import { CreateTaskUseCase } from "../../src/application/use-cases/create-task.use-case";
import { TaskInputMapper, TaskOutputMapper } from "../../src/application/mappers/task.mapper";

describe("CreateTaskUseCase", () => {
  let repository: FakeTaskRepository;
  let useCase: CreateTaskUseCase;

  beforeEach(() => {
    repository = new FakeTaskRepository();

    useCase = new CreateTaskUseCase(
      repository,
      new TaskInputMapper(),
      new TaskOutputMapper(),
      () => "test-task-001"
    );
  });

  it("creates a task successfully", async () => {
    const result = await useCase.execute({
      title: "Learn TypeScript",
      description: "Practice generics"
    });

    expect(result.id).toBe("test-task-001");

    expect(result.title).toBe("Learn TypeScript");

    expect(result.status).toBe("PENDING");

    expect(repository.tasks).toHaveLength(1);
  });

  it("creates the task from the mapped input", async () => {
    const mapped = { title: "Mapped title", description: "Mapped description" };
    const useCaseWithMapper = new CreateTaskUseCase(
      repository,
      { map: () => mapped },
      new TaskOutputMapper(),
      () => "test-task-001"
    );

    await useCaseWithMapper.execute({ title: "Original", description: "" });

    expect(repository.tasks[0]).toMatchObject(mapped);
  });

  it("rejects an invalid title", async () => {
    await expect(
      useCase.execute({
        title: "A",
        description: ""
      })
    ).rejects.toThrow(
      "Task title must have at least 3 characters"
    );

    expect(repository.tasks).toHaveLength(0);
  });
});
