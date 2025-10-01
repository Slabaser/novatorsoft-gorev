import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { TaskStatus } from '../task-status.enum';

export class GetTasksFilterDto {
  @ApiPropertyOptional({
    enum: TaskStatus,
    description: 'Duruma göre filtrele',
  })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @ApiPropertyOptional({ description: 'Başlık/açıklamada arama' })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  search?: string;
}
