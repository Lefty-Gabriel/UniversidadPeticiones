import { IsInt } from 'class-validator';

export class CreateStudentDto {
  @IsInt()
  userId: number;

  @IsInt()
  degreeId: number;
}
