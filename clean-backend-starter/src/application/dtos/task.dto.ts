export interface CreateTaskInput {
  title: string;
  description: string;
}

export interface GetTaskInput {
  id: string;
}

export interface TaskOutput {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
}
