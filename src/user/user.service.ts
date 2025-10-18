import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
// import { Prisma } from '@prisma/client';
import { ResponseUserDto } from './dto/response-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  private readonly users: ResponseUserDto[] = [
    {
      userId: 1,
      username: 'john',
      password: 'changeme',
    },
    {
      userId: 2,
      username: 'maria',
      password: 'guess',
    },
  ];

  findOne(username: string): ResponseUserDto | undefined {
    return this.users.find((user) => user.username === username);
  }
  // async createUser(data: Prisma.UserCreateInput) {
  createUser(data: CreateUserDto) {
    // return this.prisma.user.create({ data });
    this.users.push(data);
    return this.users[this.users.length - 1];
  }

  findAllUsers(): ResponseUserDto[] {
    // return this.prisma.user.findMany();
    return this.users;
  }

  findUserById(id: string): ResponseUserDto | undefined {
    // return this.prisma.user.findUnique({ where: { id } });
    return this.users.find((user) => user.userId === Number(id));
  }

  // async updateUser(id: string, data: Prisma.UserUpdateInput) {
  updateUser(id: string, data: UpdateUserDto) {
    // return this.prisma.user.update({ where: { id }, data });
    const userIndex = this.users.findIndex((user) => user.userId === Number(id));
    // this.users[userIndex] = { ...this.users[userIndex], ...data };
    Object.assign(this.users[userIndex], data);
    return this.users[userIndex];
  }

  deleteUser(id: string): ResponseUserDto {
    // return this.prisma.user.delete({ where: { id } });
    const userIndex = this.users.findIndex((user) => user.userId === Number(id));
    const user = this.users[userIndex];
    this.users.splice(userIndex, 1);
    return user;
  }
}
