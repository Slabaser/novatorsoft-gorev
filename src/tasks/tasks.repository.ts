import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeleteResult, Repository, ILike } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskStatus } from './task-status.enum';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import type { JwtUser } from '../auth/jwt-user.interface';

@Injectable()
export class TasksRepository {
  constructor(
    @InjectRepository(Task)
    private readonly repo: Repository<Task>,
  ) {}

  async createTask(createTaskDto: CreateTaskDto, user: JwtUser): Promise<Task> {
    const { title, description } = createTaskDto;

    const task = this.repo.create({
      title,
      description,
      status: TaskStatus.OPEN,
      userId: user.userId,
    });

    return this.repo.save(task);
  }

  async getTasks(
    filterDto: GetTasksFilterDto,
    userId: string,
  ): Promise<Task[]> {
    const { status, search } = filterDto ?? {};

    // Arama YOK → sadece status ve userId
    if (!search || !search.trim()) {
      if (status) {
        return this.repo.find({ where: { userId, status } });
      }
      return this.repo.find({ where: { userId } });
    }

    // Arama VAR → title/description ILIKE
    const q = `%${search.trim()}%`;

    if (status) {
      // status + (title OR description) + userId
      return this.repo.find({
        where: [
          { userId, status, title: ILike(q) },
          { userId, status, description: ILike(q) },
        ],
      });
    }

    // sadece arama + userId
    return this.repo.find({
      where: [
        { userId, title: ILike(q) },
        { userId, description: ILike(q) },
      ],
    });
  }

  async deleteTask(id: string, userId: string): Promise<DeleteResult> {
    return this.repo.delete({ id, userId }); // sadece kendi task'ini silebilsin
  }

  async findOneBy(criteria: Partial<Task>): Promise<Task | null> {
    return this.repo.findOneBy(criteria as any);
  }

  async save(task: Task): Promise<Task> {
    return this.repo.save(task);
  }

  async findOneByUser(id: string, userId: string): Promise<Task | null> {
    return this.repo.findOneBy({ id, userId });
  }
}
