import { Controller, Post, Body, Get, Param, Delete, Patch } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ResponseTaskDto } from './dto/response-task.dto';

@Controller('task')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Post()
  createTask(@Body() data: CreateTaskDto): Promise<ResponseTaskDto> {
    return this.taskService.createTask(data);
  }

  @Get()
  findAllTasks(): Promise<ResponseTaskDto[] | null> {
    return this.taskService.findAllTasks();
  }

  @Get(':id')
  findTaskById(@Param('id') id: string): Promise<ResponseTaskDto | null> {
    return this.taskService.findTaskById(id);
  }

  @Patch(':id')
  updateTask(@Param('id') id: string, @Body() data: UpdateTaskDto): Promise<ResponseTaskDto> {
    return this.taskService.updateTask(id, data);
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string): Promise<ResponseTaskDto> {
    return this.taskService.deleteTask(id);
  }
}
