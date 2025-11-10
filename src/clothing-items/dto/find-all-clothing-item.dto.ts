import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';
import { Type } from 'class-transformer';

export class Details {
  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Size must be a string' })
  @IsOptional()
  size?: string;

  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Brand must be a string' })
  @IsOptional()
  brand?: string;
}

export class ClothingItemSearchQueryDto {
  @ApiProperty({ required: false, type: 'string' })
  @IsString({ message: 'Name must be a string' })
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false, type: Details })
  @IsOptional()
  @Type(() => Details)
  details?: Details;
}

export class FindAllClothingItemDto {
  @ApiProperty({ required: false, type: ClothingItemSearchQueryDto })
  @IsOptional()
  search?: ClothingItemSearchQueryDto;

  @ApiProperty({ required: false, type: 'boolean' })
  @IsOptional()
  @IsBoolean({ message: 'isFavourite must be a boolean' })
  @ParseBoolean()
  isFavourite?: boolean;
}
