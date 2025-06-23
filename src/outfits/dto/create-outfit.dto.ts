import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray } from 'class-validator';

export class CreateOutfitDto {
  @ApiProperty({ required: true, type: 'array' })
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one clothing item is required.' })
  clothingItemIds: number[];
}
