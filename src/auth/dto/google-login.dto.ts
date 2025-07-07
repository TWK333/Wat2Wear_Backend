import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GoogleLoginDto {
  @ApiProperty({ required: true, type: 'string' })
  @IsNotEmpty({ message: 'Google ID cannot be empty' })
  @IsString({ message: 'Google ID must be a string' })
  googleId: string;
}
