import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';

export class UpdateUserSettingDto {
  @ApiProperty({ required: false, type: 'boolean' })
  @IsBoolean()
  @ParseBoolean()
  allowNotification: boolean;
}
