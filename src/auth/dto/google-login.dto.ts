import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GoogleLoginDto {
  @ApiProperty({ required: true, type: 'string' })
  @IsNotEmpty({ message: 'Google ID token cannot be empty' })
  @IsString({ message: 'Google ID token must be a string' })
  googleIdToken: string;
}
