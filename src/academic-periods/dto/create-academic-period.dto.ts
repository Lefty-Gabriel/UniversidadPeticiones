import { IsString, IsDateString, IsOptional, IsBoolean } from 'class-validator';

export class CreateAcademicPeriodDto {
  @IsString()
  name: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
