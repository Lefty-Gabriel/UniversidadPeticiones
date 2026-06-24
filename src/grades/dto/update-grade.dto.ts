import { IsNumber, IsOptional, Min, Max } from 'class-validator';

export class UpdateGradeDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  partial1?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  partial2?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  finalExam?: number;
}
