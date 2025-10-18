import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
// import { Prisma } from '@prisma/client';
import { ResponseUserDto } from './dto/response-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  createUser(data: CreateUserDto): Promise<ResponseUserDto> {
    return this.prisma.user.create({ data });
  }

  findAllUsers(): Promise<ResponseUserDto[]> {
    return this.prisma.user.findMany();
  }

  findByEmail(email: string): Promise<ResponseUserDto | null> {
    return this.prisma.user.findUnique({ where: { email } });
  }

  findUserById(id: string): Promise<ResponseUserDto | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  updateUser(id: string, data: UpdateUserDto): Promise<ResponseUserDto> {
    return this.prisma.user.update({ where: { id }, data });
  }

  deleteUser(id: string): Promise<ResponseUserDto> {
    return this.prisma.user.delete({ where: { id } });
  }
}
