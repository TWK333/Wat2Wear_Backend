import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class FacebookLoginDto {
  @ApiProperty({ required: true, type: 'string' })
  @IsNotEmpty({ message: 'Facebook token is required' })
  @IsString({ message: 'Facebook token must be a string' })
  facebookToken: string;
}
