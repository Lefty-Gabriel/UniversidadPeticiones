import { IsString, IsArray, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';

class CreateSubjectItemDto {
  @IsString()
  name: string;

  @IsString()
  code: string;
}

export class CreateDegreeDto {
  @IsString()
  name: string;

  @IsString()
  code: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateSubjectItemDto)
  subjects: CreateSubjectItemDto[];
}
