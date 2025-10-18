export type ResponseUserDto = {
  id: string;
  name: string;
  email: string;
  password: string;
  age: number;
  avatar?: Uint8Array<ArrayBufferLike> | null;
  tasks?: [];
  createdAt: Date;
  updatedAt: Date;
};
