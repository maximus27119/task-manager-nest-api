export type CreateTaskDto = {
  description: string;
  completed?: boolean;
  ownerId: string;
};
