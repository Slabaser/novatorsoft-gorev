import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
  //   Param,
  //   Post,
  //   Delete,
  //   Patch,
  //   ParseUUIDPipe,
  //   Query,
} from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
  //   ApiOperation,
  //   ApiResponse,
  //   ApiParam,
  //   ApiQuery,
} from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { TaskStatus } from './task-status.enum';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from '../auth/get-user.decorator';
import type { JwtUser } from '../auth/jwt-user.interface';

@ApiTags('tasks')
@Controller('tasks')
@UseGuards(AuthGuard())
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get()
  @ApiOperation({ summary: 'Tüm görevleri getir' })
  @ApiResponse({ status: 200, description: 'Görev listesi döner.' })
  @ApiQuery({ name: 'status', enum: TaskStatus, required: false })
  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Başlık/açıklamada arama',
  })
  getTasks(
    @Query() filterDto: GetTasksFilterDto,
    @GetUser() user: JwtUser,
  ): Promise<Task[]> {
    return this.tasksService.getTasks(filterDto, user);
  }

  @Get(':id')
  @ApiOperation({ summary: 'ID ile görev getir' })
  @ApiParam({ name: 'id', description: 'Görev UUID değeri' })
  @ApiOkResponse({ description: 'Görev bulundu.' })
  @ApiNotFoundResponse({ description: 'Görev bulunamadı.' })
  getTaskById(
    @Param('id', new ParseUUIDPipe()) id: string,
    @GetUser() user: JwtUser,
  ): Promise<Task> {
    return this.tasksService.getTaskById(id, user);
  }

  @Post()
  @ApiOperation({ summary: 'Yeni görev oluştur' })
  @ApiResponse({ status: 201, description: 'Görev oluşturuldu.' })
  createTask(
    @Body() createTaskDto: CreateTaskDto,
    @GetUser() user: JwtUser, // -> validate’den dönen shape
  ): Promise<Task> {
    return this.tasksService.createTask(createTaskDto, user);
  }
  @Delete('/:id')
  @ApiOperation({ summary: 'Görev sil' })
  @ApiParam({ name: 'id' })
  @ApiResponse({ status: 200, description: 'Silinen görev döner.' })
  deleteTask(
    @Param('id', new ParseUUIDPipe()) id: string,
    @GetUser() user: JwtUser,
  ): Promise<void> {
    return this.tasksService.deleteTask(id, user);
  }

  @Patch('/:id/status')
  @ApiOperation({ summary: 'Görev durumunu güncelle' })
  @ApiParam({ name: 'id', description: 'Görev UUID değeri' })
  @ApiResponse({ status: 200, description: 'Güncellenen görev döner.' })
  updateTaskStatus(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateTaskStatusDto: UpdateTaskStatusDto,
    @GetUser() user: JwtUser,
  ): Promise<Task> {
    return this.tasksService.updateTaskStatus(
      id,
      updateTaskStatusDto.status,
      user,
    );
  }
}
