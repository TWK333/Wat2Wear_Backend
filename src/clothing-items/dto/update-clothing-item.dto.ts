import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';
import { Type } from 'class-transformer/types/decorators/type.decorator';

export class Details {
  @ApiProperty({ required: false })
  @IsString({ message: 'Size must be a string' })
  @IsOptional()
  size?: string;

  @ApiProperty({ required: false })
  @IsString({ message: 'Brand must be a string' })
  @IsOptional()
  brand?: string;
}

export class UpdateClothingItemDto {
  @ApiProperty({ required: false })
  @IsString({ message: 'Name must be a string' })
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false })
  @IsEnum(Details, { message: 'Details must be a valid Details object' })
  @IsOptional()
  @Type(() => Details)
  details?: Details;

  @ApiProperty({ required: false })
  @IsBoolean({ message: 'isFavorite must be a boolean' })
  @IsOptional()
  @ParseBoolean()
  isFavorite?: boolean;
}
