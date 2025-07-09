import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ required: true, type: 'string' })
  @IsString({ message: 'Name must be a string' })
  name: string;

  @ApiProperty({ required: true, type: 'string' })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  email: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Password must be a string' })
  password?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Confirm Password must be a string' })
  confirmPassword?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Image URL must be a string' })
  imageUrl?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Image File ID must be a string' })
  imageFileId?: string;
}
