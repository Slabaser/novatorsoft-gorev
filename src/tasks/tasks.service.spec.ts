import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { TasksRepository } from './tasks.repository';
import { TaskStatus } from './task-status.enum';
import type { JwtUser } from '../auth/jwt-user.interface';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { CreateTaskDto } from './dto/create-task.dto';

// Service'in KULLANDIĞI metot adlarıyla birebir eşleşen mock
const mockTasksRepository = () => ({
  getTasks: jest.fn(), // (filterDto: GetTasksFilterDto, userId: string)
  findOneByUser: jest.fn(), // (id: string, userId: string)
  createTask: jest.fn(), // (dto: CreateTaskDto, user: JwtUser)
  deleteTask: jest.fn(), // (id: string, userId: string) -> { affected: number }
  save: jest.fn(), // (entity: any) -> Promise<void | any>
});

const mockUser: JwtUser = { userId: 'u-1', username: 'sila' };

describe('TasksService', () => {
  let service: TasksService;
  let repo: ReturnType<typeof mockTasksRepository>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: TasksRepository, useFactory: mockTasksRepository },
      ],
    }).compile();

    service = moduleRef.get(TasksService);
    repo = moduleRef.get(TasksRepository);
  });

  afterEach(() => jest.clearAllMocks());

  describe('getTasks', () => {
    it('filterDto + userId ile repository.getTasks çağrılır ve sonucu döner', async () => {
      const filterDto: GetTasksFilterDto = {
        status: TaskStatus.OPEN,
        search: 'foo',
      };
      repo.getTasks.mockResolvedValue(['t1', 't2']);

      const result = await service.getTasks(filterDto, mockUser);

      expect(repo.getTasks).toHaveBeenCalledWith(filterDto, mockUser.userId);
      expect(result).toEqual(['t1', 't2']);
    });
  });

  describe('getTaskById', () => {
    it('kullanıcının taskını bulur ve döner', async () => {
      const task = { id: 'tid', title: 'A', status: TaskStatus.OPEN };
      repo.findOneByUser.mockResolvedValue(task);

      const result = await service.getTaskById('tid', mockUser);

      expect(repo.findOneByUser).toHaveBeenCalledWith('tid', mockUser.userId);
      expect(result).toBe(task);
    });

    it('task bulunamazsa 404 fırlatır', async () => {
      repo.findOneByUser.mockResolvedValue(null);

      await expect(
        service.getTaskById('missing', mockUser),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  describe('createTask', () => {
    it('repository.createTask(dto, user) çağrılır ve döner', async () => {
      const dto: CreateTaskDto = { title: 'New', description: 'desc' };
      const saved = { id: 'tid', ...dto, status: TaskStatus.OPEN };
      repo.createTask.mockResolvedValue(saved);

      const result = await service.createTask(dto, mockUser);

      expect(repo.createTask).toHaveBeenCalledWith(dto, mockUser);
      expect(result).toBe(saved);
    });
  });

  describe('deleteTask', () => {
    it('affected>0 ise hata fırlatmaz', async () => {
      repo.deleteTask.mockResolvedValue({ affected: 1 });

      await service.deleteTask('tid', mockUser);

      expect(repo.deleteTask).toHaveBeenCalledWith('tid', mockUser.userId);
    });

    it('affected=0 ise 404 fırlatır', async () => {
      repo.deleteTask.mockResolvedValue({ affected: 0 });

      await expect(service.deleteTask('tid', mockUser)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('updateTaskStatus', () => {
    it('mevcut taskı bulur, status günceller ve kaydeder', async () => {
      const existing = { id: 'tid', title: 'A', status: TaskStatus.OPEN };
      repo.findOneByUser.mockResolvedValue(existing);
      repo.save.mockResolvedValue(undefined);

      const updated = await service.updateTaskStatus(
        'tid',
        TaskStatus.DONE,
        mockUser,
      );

      expect(repo.findOneByUser).toHaveBeenCalledWith('tid', mockUser.userId);
      expect(repo.save).toHaveBeenCalledWith({
        ...existing,
        status: TaskStatus.DONE,
      });
      expect(updated.status).toBe(TaskStatus.DONE);
    });

    it('task yoksa 404 fırlatır', async () => {
      repo.findOneByUser.mockResolvedValue(null);

      await expect(
        service.updateTaskStatus('tid', TaskStatus.DONE, mockUser),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });
});
