import { Controller, Post, Body, Get, Param, Put, Delete } from '@nestjs/common';
import { TaskService } from './task.service';
// import { Prisma } from '@prisma/client';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ResponseTaskDto } from './dto/response-task.dto';

@Controller('task')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Post()
  // async createTask(@Body() data: Prisma.TaskCreateInput) {
  createTask(@Body() data: CreateTaskDto) {
    return this.taskService.createTask(data);
  }

  @Get()
  findAllTasks(): ResponseTaskDto[] | undefined {
    return this.taskService.findAllTasks();
  }

  @Get(':id')
  // async findTaskById(@Param('id') id: string): ResponseTaskDto {
  findTasksByOwnerId(@Param('id') id: string): ResponseTaskDto[] | undefined {
    return this.taskService.findTaskByOwnerId(id);
  }

  @Put(':id')
  // async updateTask(@Param('id') id: string, @Body() data: Prisma.TaskUpdateInput) {
  updateTask(@Param('id') id: string, @Body() data: UpdateTaskDto) {
    return this.taskService.updateTask(id, data);
  }

  @Delete(':id')
  // async deleteTask(@Param('id') id: string) {
  deleteTask(@Param('id') id: string): ResponseTaskDto {
    return this.taskService.deleteTask(id);
  }
}
