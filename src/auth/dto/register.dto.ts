import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ required: true, type: 'string' })
  @IsString({ message: 'Name must be a string' })
  name: string;

  @ApiProperty({ required: true, type: 'string' })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  email: string;

  @ApiProperty({ required: true, type: 'string' })
  @IsString({ message: 'Password must be a string' })
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  @ApiProperty({ required: true, type: 'string' })
  @IsString({ message: 'Confirm Password must be a string' })
  @MinLength(8, {
    message: 'Confirm Password must be at least 8s characters long',
  })
  confirmPassword: string;
}
