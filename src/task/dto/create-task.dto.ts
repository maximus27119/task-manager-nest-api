export type CreateTaskDto = {
  id: number;
  description: string;
  completed: boolean;
  ownerId: number;
};
