import { IsInt, IsOptional } from 'class-validator';

export class CreateProfessorDto {
  @IsInt()
  userId: number;
}
