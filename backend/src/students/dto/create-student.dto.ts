import { Type } from 'class-transformer';
import { IsDateString, IsEmail, IsInt, IsIn, IsNotEmpty, IsString, Min } from 'class-validator';

const studentStatuses = ['active', 'inactive', 'graduated', 'suspended'] as const;

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty({ message: 'First name is required.' })
  firstName!: string;

  @IsString()
  @IsNotEmpty({ message: 'Last name is required.' })
  lastName!: string;

  @IsEmail({}, { message: 'Email must be a valid email address.' })
  @IsNotEmpty({ message: 'Email is required.' })
  email!: string;

  @IsString()
  @IsNotEmpty({ message: 'Student ID is required.' })
  studentId!: string;

  @IsDateString({}, { message: 'Date of birth must be a valid date.' })
  @IsNotEmpty({ message: 'Date of birth is required.' })
  dateOfBirth!: string;

  @IsString()
  @IsNotEmpty({ message: 'Department is required.' })
  department!: string;

  @Type(() => Number)
  @IsInt({ message: 'Year must be a whole number.' })
  @Min(1, { message: 'Year must be at least 1.' })
  year!: number;

  @IsIn(studentStatuses, { message: 'Status must be one of: active, inactive, graduated, suspended.' })
  @IsNotEmpty({ message: 'Status is required.' })
  status!: (typeof studentStatuses)[number];
}
