import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateMailDto {
  @ApiProperty({
    required: true,
    type: 'string',
  })
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  @ApiProperty({
    required: true,
    type: 'string',
  })
  @IsNotEmpty({ message: 'Reset link is required' })
  @IsString({ message: 'Reset link must be a string' })
  resetLink: string;
}
