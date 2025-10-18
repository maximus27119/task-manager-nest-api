import { Controller, Post, Body, Get, Param, Put, Delete } from '@nestjs/common';
import { UserService } from './user.service';
// import { Prisma } from '@prisma/client';
import { CreateUserDto } from './dto/create-user.dto';
import { ResponseUserDto } from './dto/response-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Post()
  // createUser(@Body() data: Prisma.UserCreateInput) {
  createUser(@Body() data: CreateUserDto) {
    return this.userService.createUser(data);
  }

  @Get()
  // async findAllUsers() {
  findAllUsers(): ResponseUserDto[] {
    return this.userService.findAllUsers();
  }

  @Get(':id')
  // async findUserById(@Param('id') id: string) {
  findUserById(@Param('id') id: string): ResponseUserDto | undefined {
    return this.userService.findUserById(id);
  }

  @Put(':id')
  // async updateUser(@Param('id') id: string, @Body() data: Prisma.UserUpdateInput) {
  updateUser(@Param('id') id: string, @Body() data: UpdateUserDto) {
    return this.userService.updateUser(id, data);
  }

  @Delete(':id')
  // async deleteUser(@Param('id') id: string) {
  deleteUser(@Param('id') id: string): ResponseUserDto {
    return this.userService.deleteUser(id);
  }
}
