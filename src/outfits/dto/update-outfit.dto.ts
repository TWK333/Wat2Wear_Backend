import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';

export class UpdateOutfitDto {
  @ApiProperty({ required: false, type: 'boolean' })
  @IsOptional()
  @IsBoolean({ message: 'isFavourite must be a boolean' })
  isFavourite?: boolean;
}
