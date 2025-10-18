export type CreateUserDto = {
  name: string;
  email: string;
  password: string;
  age?: number;
  avatar?: Uint8Array<ArrayBufferLike> | null;
};
