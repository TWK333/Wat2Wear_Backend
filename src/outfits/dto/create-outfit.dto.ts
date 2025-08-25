import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { ArrayMinSize, IsArray } from 'class-validator';

export class CreateOutfitDto {
  @ApiProperty({ required: true, type: 'array' })
  @Transform(({ value }) => {
    return Array.isArray(value) ? value.map(Number) : [Number(value)];
  })
  @IsArray({ message: 'clothingItemIds must be an array of numbers.' })
  @ArrayMinSize(1, { message: 'At least one clothing item is required.' })
  clothingItemIds: number[];
}
