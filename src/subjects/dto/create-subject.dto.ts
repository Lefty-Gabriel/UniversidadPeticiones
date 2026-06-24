import { IsString, IsInt, IsOptional } from 'class-validator';

export class CreateSubjectDto {
  @IsString()
  name: string;

  @IsString()
  code: string;

  @IsInt()
  degreeId: number;

  @IsOptional()
  @IsInt()
  classroomId?: number;
}
