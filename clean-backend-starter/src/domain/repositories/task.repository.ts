import { Task } from "../entities/task.entity";
import { IBaseRepository } from "./base.repository";

export interface ITaskRepository
  extends IBaseRepository<Task> {}