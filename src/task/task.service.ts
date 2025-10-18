import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
// import { Prisma } from '@prisma/client';
import { ResponseTaskDto } from './dto/response-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TaskService {
  constructor(private prisma: PrismaService) {}

  private readonly tasks: ResponseTaskDto[] = [
    {
      id: 1,
      description: 'First task',
      ownerId: 1,
      completed: false,
    },
    {
      id: 2,
      description: 'Second task',
      ownerId: 1,
      completed: true,
    },
    {
      id: 3,
      description: 'Third task',
      ownerId: 2,
      completed: false,
    },
  ];

  createTask(data: CreateTaskDto) {
    // return this.prisma.task.create({ data });
    return this.tasks.push(data);
  }

  // async findAllTasks() {
  findAllTasks() {
    // return this.prisma.task.findMany();
    return this.tasks;
  }

  // async findTaskById(id: string) {
  findTaskByOwnerId(id: string): ResponseTaskDto[] {
    // return this.prisma.task.findUnique({ where: { id } });
    return this.tasks.filter((task) => task.ownerId === Number(id));
  }

  // async updateTask(id: string, data: Prisma.TaskUpdateInput) {
  updateTask(id: string, data: UpdateTaskDto) {
    // return this.prisma.task.update({ where: { id }, data });
    const taskIndex = this.tasks.findIndex((task) => task.id === Number(id));
    const task = this.tasks[taskIndex];
    Object.assign(this.tasks[taskIndex], data);
    return task;
  }

  // async deleteTask(id: string) {
  deleteTask(id: string) {
    // return this.prisma.task.delete({ where: { id } });
    const taskIndex = this.tasks.findIndex((task) => task.id === Number(id));
    const task = this.tasks[taskIndex];
    this.tasks.splice(taskIndex, 1);
    return task;
  }
}
