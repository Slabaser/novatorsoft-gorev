import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { TasksRepository } from './tasks.repository';
import { TaskStatus } from './task-status.enum';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import type { JwtUser } from '../auth/jwt-user.interface';
import { GetUser } from '../auth/get-user.decorator';

@Injectable()
export class TasksService {
  constructor(private readonly tasksRepository: TasksRepository) {}

  async getTasks(
    filterDto: GetTasksFilterDto,
    @GetUser() user: JwtUser,
  ): Promise<Task[]> {
    return this.tasksRepository.getTasks(filterDto, user.userId);
  }

  async getTaskById(id: string, user: JwtUser): Promise<Task> {
    const found = await this.tasksRepository.findOneByUser(id, user.userId);
    if (!found) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
    return found;
  }

  createTask(createTaskDto: CreateTaskDto, user: JwtUser): Promise<Task> {
    return this.tasksRepository.createTask(createTaskDto, user);
  }

  async deleteTask(id: string, user: JwtUser): Promise<void> {
    const result = await this.tasksRepository.deleteTask(id, user.userId);
    if (!result.affected) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
  }

  async updateTaskStatus(id: string, status: TaskStatus, user: JwtUser) {
    const task = await this.getTaskById(id, user);

    task.status = status;
    await this.tasksRepository.save(task);

    return task;
  }
}
