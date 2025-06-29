import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';

export class Details {
  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Size must be a string' })
  size?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Brand must be a string' })
  brand?: string;
}

export class ClothingItemSearchQueryDto {
  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Name must be a string' })
  name?: string;

  @ApiProperty({ required: false, type: Details })
  details?: Details;
}

export class FindAllClothingItemDto {
  @ApiProperty({ required: false, type: ClothingItemSearchQueryDto })
  search?: ClothingItemSearchQueryDto;

  @ApiProperty({ required: false, type: 'boolean' })
  @IsBoolean({ message: 'isFavorite must be a boolean' })
  @ParseBoolean()
  isFavorite?: boolean;
}
