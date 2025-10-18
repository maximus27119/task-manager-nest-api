import { Controller, Post, Body, Get, Param, Delete, Patch } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ResponseUserDto } from './dto/response-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Post()
  createUser(@Body() data: CreateUserDto): Promise<ResponseUserDto> {
    return this.userService.createUser(data);
  }

  @Get()
  findAllUsers(): Promise<ResponseUserDto[]> {
    return this.userService.findAllUsers();
  }

  @Get(':id')
  findUserById(@Param('id') id: string): Promise<ResponseUserDto | null> {
    return this.userService.findUserById(id);
  }

  @Patch(':id')
  updateUser(@Param('id') id: string, @Body() data: UpdateUserDto): Promise<ResponseUserDto> {
    return this.userService.updateUser(id, data);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string): Promise<ResponseUserDto> {
    return this.userService.deleteUser(id);
  }
}
