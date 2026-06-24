import { IsString, IsOptional, IsInt, IsEnum } from 'class-validator';
import { ClassroomType } from '@prisma/client';

export class CreateClassroomDto {
  @IsString()
  code: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsEnum(ClassroomType)
  type?: ClassroomType;

  @IsOptional()
  @IsInt()
  capacity?: number;

  @IsOptional()
  @IsString()
  location?: string;
}
