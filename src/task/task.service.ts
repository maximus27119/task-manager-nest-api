import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ResponseTaskDto } from './dto/response-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TaskService {
  constructor(private prisma: PrismaService) {}

  createTask(data: CreateTaskDto): Promise<ResponseTaskDto> {
    return this.prisma.task.create({ data });
  }

  findAllTasks(): Promise<ResponseTaskDto[]> {
    return this.prisma.task.findMany();
  }

  findTaskById(id: string): Promise<ResponseTaskDto | null> {
    return this.prisma.task.findUnique({ where: { id } });
  }

  updateTask(id: string, data: UpdateTaskDto): Promise<ResponseTaskDto> {
    return this.prisma.task.update({ where: { id }, data });
  }

  deleteTask(id: string): Promise<ResponseTaskDto> {
    return this.prisma.task.delete({ where: { id } });
  }
}
