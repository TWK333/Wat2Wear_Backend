import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class LoginUserDto {
  @ApiProperty({ required: true, type: 'string' })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  email: string;

  @ApiProperty({ required: true, type: 'string' })
  @IsString({ message: 'Password must be a string' })
  password: string;
}
