import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsUUID,
  IsString,
  IsOptional,
  IsEnum,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';
import { TaskStatus } from '../task-status.enum';

export class CreateTaskDto {
  @ApiPropertyOptional({ description: 'İsteğe bağlı; UUID formatında' })
  @IsOptional()
  @IsUUID()
  id?: string;

  @ApiProperty({ description: 'Görevin başlığı' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title: string;

  @ApiPropertyOptional({ description: 'Açıklaması' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiPropertyOptional({ description: 'Görevin durumu' })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}
