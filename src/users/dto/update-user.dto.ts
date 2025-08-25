import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class Details {
  @ApiProperty({ required: false, type: 'number' })
  @IsNumber({}, { message: 'Height must be a number' })
  @IsOptional()
  height?: number;

  @ApiProperty({ required: false, type: 'number' })
  @IsNumber({}, { message: 'Weight must be a number' })
  @IsOptional()
  weight?: number;

  @ApiProperty({ required: false, type: 'number' })
  @IsNumber({}, { message: 'Age must be a number' })
  @IsOptional()
  age?: number;
}
export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Name must be a string' })
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false, type: Details })
  @IsOptional()
  @Type(() => Details)
  details?: Details;

  @ApiProperty({ required: false, type: 'string' })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  @IsOptional()
  email?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Old Password must be a string' })
  @IsOptional()
  oldPassword?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Password must be a string' })
  @IsOptional()
  password?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Refresh token must be a string' })
  @IsOptional()
  refreshToken?: string;
}
