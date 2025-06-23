import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';

export class Details {
  @ApiProperty({ required: false, type: 'string' })
  @IsString()
  size?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString()
  brand?: string;
}

export class ClothingItemSearchQueryDto {
  @ApiProperty({ required: false, type: 'string' })
  @IsString()
  name?: string;

  @ApiProperty({ required: false, type: Details })
  details?: Details;
}

export class FindAllClothingItemDto {
  @ApiProperty({ required: false, type: ClothingItemSearchQueryDto })
  search?: ClothingItemSearchQueryDto;

  @ApiProperty({ required: false, type: 'boolean' })
  @IsBoolean()
  @ParseBoolean()
  isFavorite?: boolean;
}
