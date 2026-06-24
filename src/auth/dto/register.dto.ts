import { IsEmail, IsString, MinLength, IsOptional, IsEnum } from 'class-validator';

export enum RegisterRole {
  STUDENT = 'STUDENT',
  PROFESSOR = 'PROFESSOR',
}

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsEnum(RegisterRole)
  role?: RegisterRole;
}
